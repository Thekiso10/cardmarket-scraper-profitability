const fs = require('fs');
const { connect } = require('puppeteer-real-browser');

const config = require('./config');
const logger = require('./logger');
const parsers = require('./parser');
const csvWriter = require('./csvWriter');

/**
 * Retardo aleatorio
 */
const delay = (ms) => new Promise(res => setTimeout(res, ms + Math.random() * 500));

/**
 * Cargar cookies desde archivo
 */
async function loadCookies(page) {
    if (fs.existsSync(config.COOKIES_PATH)) {
        try {
            const cookiesString = fs.readFileSync(config.COOKIES_PATH, 'utf8');
            const cookies = JSON.parse(cookiesString);
            await page.setCookie(...cookies);
            logger.info('Cookies cargadas exitosamente.');
        } catch (error) {
            logger.error('Error al cargar cookies (probablemente archivo corrupto o vacío):', error.message);
        }
    }
}

/**
 * Guardar cookies en archivo
 */
async function saveCookies(page) {
    try {
        const cookies = await page.cookies();
        fs.writeFileSync(config.COOKIES_PATH, JSON.stringify(cookies, null, 2));
        logger.info('Cookies guardadas.');
    } catch (error) {
        logger.error('Error al guardar cookies:', error.message);
    }
}

/**
 * Lanzar navegador con puppeteer-real-browser para evadir Cloudflare
 */
async function launchBrowser() {
    logger.info('Iniciando puppeteer-real-browser...');
    const { browser, page } = await connect({
        headless: false, // Turnstile funciona mejor en false
        turnstile: true, // Auto resolver Cloudflare
        args: ['--window-size=1920,1080'],
        customConfig: {},
        disableXvfb: false,
        ignoreAllFlags: false
    });
    
    // El tamaño de la ventana a veces hay que forzarlo en el viewport
    await page.setViewport({ width: 1920, height: 1080 });
    
    await loadCookies(page);
    return { browser, page };
}

/**
 * Tarea: Obtener lista de expansiones
 */
async function taskGetExpansions(page) {
    const url = `${config.BASE_URL}/Expansions`;
    logger.info(`Navegando a expansiones: ${url}`);
    
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await delay(config.DELAYS.pageLoad);

    // Simular algo de scroll
    await page.evaluate(() => window.scrollBy(0, 500));
    await delay(config.DELAYS.scroll);

    // Esperar a que la lista de expansiones aparezca en el DOM (puede ser asíncrono)
    await page.waitForSelector('.expansion-row', { timeout: 15000 }).catch(() => logger.warn('No se encontró .expansion-row a tiempo.'));

    // Extraer datos inyectando la función del parser
    const expansions = await page.evaluate(parsers.parseExpansions, config.MAX_YEAR, config.BAN_LIST);
    logger.info(`Se encontraron ${expansions ? expansions.length : 0} expansiones válidas.`);
    
    return expansions;
}

/**
 * Tarea: Extraer cartas individuales (con paginación)
 */
async function taskScrapeCards(page, data) {
    const { expansionName, url } = data;
    logger.info(`Scraping cartas de: ${expansionName} (${url})`);

    // Extraer el slug de la expansión de la URL
    const slug = url.split('/Expansions/').pop();
    // Construir la URL de cartas sueltas en modo lista
    const singlesBaseUrl = `${config.BASE_URL}/Products/Singles/${slug}`;
    let currentPage = 1;
    let allCards = [];

    while (true) {
        const singlesUrl = `${singlesBaseUrl}?mode=list&page=${currentPage}`;
        logger.info(`Página ${currentPage} de cartas: ${singlesUrl}`);

        let cards = [];
        let pageLoaded = false;
        const MAX_RETRIES = 3;

        for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
            await page.goto(singlesUrl, { waitUntil: 'networkidle2', timeout: 60000 });
            await delay(config.DELAYS.pageLoad);

            // Detectar si estamos en una página de desafío Cloudflare o error
            const pageStatus = await page.evaluate(() => {
                const title = document.title || '';
                const bodyText = document.body ? document.body.innerText.substring(0, 300) : '';
                const hasChallengeForm = !!document.querySelector('#challenge-form, #cf-challenge-running, .cf-browser-verification');
                const hasProductRows = document.querySelectorAll('div[id^="productRow"]').length;
                const hasResultsText = bodyText.match(/(\d+)\s*Resultados/i);
                const totalResults = hasResultsText ? parseInt(hasResultsText[1]) : -1;
                return { title, hasChallengeForm, hasProductRows, totalResults, bodySnippet: bodyText.substring(0, 150) };
            });

            if (pageStatus.hasChallengeForm) {
                logger.warn(`Intento ${attempt}/${MAX_RETRIES}: Cloudflare challenge detectado en ${singlesUrl}. Esperando...`);
                // Esperar a que Cloudflare (y p-real-browser) resuelva el challenge automáticamente
                await delay(10000 + (attempt * 5000));
                await page.waitForSelector('div[id^="productRow"]', { timeout: 30000 }).catch(() => null);
            }

            // Esperar a que los productos aparezcan en el DOM
            const hasProducts = await page.waitForSelector('div[id^="productRow"]', { timeout: 20000 }).catch(() => null);

            if (hasProducts) {
                // Simular scroll
                await page.evaluate(() => window.scrollBy(0, 1000));
                await delay(config.DELAYS.scroll);

                cards = await page.evaluate(parsers.parseCards);
                if (cards.length > 0) {
                    pageLoaded = true;
                    break;
                }
                // productRow existe pero parseCards devuelve 0 - debug
                const debugHtml = await page.evaluate(() => {
                    const firstRow = document.querySelector('div[id^="productRow"]');
                    return firstRow ? firstRow.innerHTML.substring(0, 500) : 'NO productRow found';
                });
                logger.warn(`Intento ${attempt}/${MAX_RETRIES}: productRow encontrado pero 0 cartas parseadas. HTML: ${debugHtml}`);
            } else {
                // Sin productRow - puede que la página tenga 0 resultados legítimos
                if (pageStatus.totalResults === 0) {
                    logger.info(`La expansión no tiene cartas sueltas (0 resultados).`);
                    pageLoaded = true; // Legítimamente vacía
                    break;
                }
                logger.warn(`Intento ${attempt}/${MAX_RETRIES}: No se encontraron productRow en ${singlesUrl}. Título: "${pageStatus.title}" | ${pageStatus.bodySnippet}`);
            }

            if (attempt < MAX_RETRIES) {
                const retryDelay = 5000 * attempt; // 5s, 10s, 15s
                logger.info(`Reintentando en ${retryDelay / 1000}s...`);
                await delay(retryDelay);
            }
        }

        if (!pageLoaded || cards.length === 0) {
            if (!pageLoaded) {
                logger.error(`Fallo tras ${MAX_RETRIES} intentos para página ${currentPage} de ${expansionName}`);
            }
            break;
        }

        logger.info(`Página ${currentPage}: ${cards.length} cartas extraídas`);
        allCards = allCards.concat(cards);

        // Comprobar si hay una página siguiente
        const hasNextPage = await page.evaluate(() => {
            const pagination = document.querySelector('#pagination');
            if (!pagination) return false;
            // El botón "siguiente" es un enlace con data-direction="next"
            const nextBtn = pagination.querySelector('a.pagination-control[data-direction="next"]');
            // Si el botón existe y NO tiene la clase "disabled", hay siguiente página
            return nextBtn && !nextBtn.classList.contains('disabled');
        });

        if (!hasNextPage) break;
        currentPage++;
        await delay(config.DELAYS.requestInterval);
    }

    logger.info(`Total extraídas: ${allCards.length} cartas de ${expansionName}`);

    // Guardar CSVs
    if (allCards.length > 0) {
        const records = await csvWriter.writeCardsCsv(expansionName, allCards);
        await csvWriter.writeSummaryCsv(expansionName, records);
    }
}

/**
 * Tarea: Extraer ofertas de Booster Boxes y Collector Boxes
 */
async function taskScrapeBoxes(page, data) {
    const { expansionName } = data;
    logger.info(`Scraping cajas de: ${expansionName}`);

    const baseBoxUrl = `${config.BASE_URL}/Products/Booster-Boxes`;
    // Formatear el nombre de la expansión para la URL (Cardmarket usa CamelCase o guiones)
    const formattedName = expansionName.replace(/[^a-zA-Z0-9]/g, '-').replace(/-+/g, '-');
    
    const boxTypes = [
        { type: 'Booster Box', url: `${baseBoxUrl}/${formattedName}-Booster-Box` },
        { type: 'Play Booster Box', url: `${baseBoxUrl}/${formattedName}-Play-Booster-Box` },
        { type: 'Collector Booster Box', url: `${baseBoxUrl}/${formattedName}-Collector-Booster-Box` }
    ];

    const results = [];

    for (const box of boxTypes) {
        try {
            await page.goto(box.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
            await delay(config.DELAYS.pageLoad);
            
            // Si la página devuelve 404 (producto no existe)
            const is404 = await page.evaluate(() => document.title.includes('404') || document.body.innerText.includes('Product not found'));
            if (is404) {
                logger.warn(`No se encontró la caja ${box.type} para ${expansionName} en ${box.url}`);
                continue;
            }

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
    launchBrowser,
    loadCookies,
    saveCookies,
    taskGetExpansions,
    taskScrapeCards,
    taskScrapeBoxes
};
