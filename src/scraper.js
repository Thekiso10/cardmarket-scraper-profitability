const { Cluster } = require('puppeteer-cluster');
const puppeteer = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const randomUseragent = require('random-useragent');
const { createCursor } = require('ghost-cursor');

const config = require('./config');
const logger = require('./logger');
const parsers = require('./parser');
const csvWriter = require('./csvWriter');

puppeteer.use(StealthPlugin());

/**
 * Retardo aleatorio
 */
const delay = (ms) => new Promise(res => setTimeout(res, ms + Math.random() * 500));

/**
 * Función para inicializar el cluster
 */
async function setupCluster() {
    const cluster = await Cluster.launch({
        concurrency: Cluster.CONCURRENCY_CONTEXT,
        maxConcurrency: config.CONCURRENCY,
        puppeteer: puppeteer,
        puppeteerOptions: {
            headless: 'new', // Usa el nuevo modo headless o cambiar a false para debug
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-blink-features=AutomationControlled',
                '--disable-infobars',
                '--window-size=1920,1080',
            ],
            defaultViewport: null,
        },
        timeout: 120000, // 2 minutos de timeout por tarea
        retryLimit: 3,   // Reintentar hasta 3 veces si falla (ej. por Cloudflare)
        retryDelay: 5000 // Esperar 5s antes de reintentar
    });

    cluster.on('taskerror', (err, data, willRetry) => {
        if (willRetry) {
            logger.warn(`Error en tarea ${data.url || data.expansionName}. Reintentando... (${err.message})`);
        } else {
            logger.error(`Fallo definitivo en tarea ${data.url || data.expansionName}: ${err.message}`);
        }
    });

    return cluster;
}

/**
 * Configura la página para evadir detecciones y simular usuario
 */
async function setupPage(page) {
    const userAgent = randomUseragent.getRandom(ua => ua.browserName === 'Chrome' && parseFloat(ua.browserMajor) > 90);
    await page.setUserAgent(userAgent || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');
    
    // Ghost cursor
    const cursor = createCursor(page);
    
    return cursor;
}

/**
 * Tarea: Obtener lista de expansiones
 */
async function taskGetExpansions({ page, data }) {
    const cursor = await setupPage(page);
    const url = `${config.BASE_URL}/Expansions`;
    logger.info(`Navegando a expansiones: ${url}`);
    
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await delay(config.DELAYS.pageLoad);

    // Simular algo de scroll
    await cursor.moveTo({ x: 500, y: 500 });
    await page.evaluate(() => window.scrollBy(0, 500));
    await delay(config.DELAYS.scroll);

    // Extraer datos inyectando la función del parser
    const expansions = await page.evaluate(parsers.parseExpansions, config.MAX_YEAR, config.BAN_LIST);
    logger.info(`Se encontraron ${expansions ? expansions.length : 0} expansiones válidas.`);
    
    return expansions;
}

/**
 * Tarea: Extraer cartas individuales
 */
async function taskScrapeCards({ page, data }) {
    const { expansionName, url } = data;
    const cursor = await setupPage(page);
    logger.info(`Scraping cartas de: ${expansionName} (${url})`);

    // Añadir paginación si hay múltiples páginas. Cardmarket suele mostrar muchas y tener paginador
    // Para simplificar, asumimos que obtenemos la primera vista. En un caso real, habría que loopear.
    
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await delay(config.DELAYS.pageLoad);

    // Simular scroll para cargar imágenes o activar lazy loading si lo hay
    await cursor.moveTo({ x: 300, y: 400 });
    await page.evaluate(() => window.scrollBy(0, 1000));
    await delay(config.DELAYS.scroll);

    const cards = await page.evaluate(parsers.parseCards);
    logger.info(`Extraídas ${cards.length} cartas de ${expansionName}`);

    // Guardar CSVs
    if (cards.length > 0) {
        const records = await csvWriter.writeCardsCsv(expansionName, cards);
        await csvWriter.writeSummaryCsv(expansionName, records);
    }
}

/**
 * Tarea: Extraer ofertas de Booster Boxes y Collector Boxes
 */
async function taskScrapeBoxes({ page, data }) {
    const { expansionName } = data;
    const cursor = await setupPage(page);
    logger.info(`Scraping cajas de: ${expansionName}`);

    const baseBoxUrl = `${config.BASE_URL}/Products/Booster-Boxes`;
    // Formatear el nombre de la expansión para la URL (Cardmarket usa CamelCase o guiones, esto puede requerir ajuste específico)
    const formattedName = expansionName.replace(/[^a-zA-Z0-9]/g, '-').replace(/-+/g, '-');
    
    const boxTypes = [
        { type: 'Booster Box', url: `${baseBoxUrl}/${formattedName}-Booster-Box` },
        { type: 'Collector Booster Box', url: `${baseBoxUrl}/${formattedName}-Collector-Booster-Box` }
    ];

    const results = [];

    for (const box of boxTypes) {
        try {
            await page.goto(box.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
            await delay(config.DELAYS.pageLoad);
            
            // Si la página devuelve 404 (producto no existe), Cardmarket suele redirigir o mostrar un mensaje
            const is404 = await page.evaluate(() => document.title.includes('404') || document.body.innerText.includes('Product not found'));
            if (is404) {
                logger.warn(`No se encontró la caja ${box.type} para ${expansionName} en ${box.url}`);
                continue;
            }

            await cursor.moveTo({ x: 400, y: 500 });
            await page.evaluate(() => window.scrollBy(0, 800));
            await delay(config.DELAYS.scroll);

            const prices = await page.evaluate(parsers.parseBoosterBoxOffers);
            if (prices.length > 0) {
                const avgPrice = (prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(2);
                results.push({
                    expansion: expansionName,
                    boxType: box.type,
                    avgPrice: avgPrice,
                    offerCount: prices.length
                });
                logger.info(`Precio promedio ${box.type} (${expansionName}): ${avgPrice}€ (${prices.length} ofertas)`);
            } else {
                logger.info(`No hay ofertas en inglés para ${box.type} de ${expansionName}`);
            }

        } catch (e) {
            logger.error(`Error procesando caja ${box.type} para ${expansionName}: ${e.message}`);
        }
    }

    if (results.length > 0) {
        await csvWriter.writeBoxesCsv(results);
    }
}

module.exports = {
    setupCluster,
    taskGetExpansions,
    taskScrapeCards,
    taskScrapeBoxes
};
