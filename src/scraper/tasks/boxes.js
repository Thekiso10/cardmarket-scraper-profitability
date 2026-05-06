const config = require('../../config');
const logger = require('../../utils/logger');
const delay = require('../../utils/delay');
const parsers = require('../parsers');
const csvWriter = require('../../utils/csvWriter');

/**
 * Tarea: Extraer ofertas de Booster Boxes y Collector Boxes
 */
async function taskScrapeBoxes(page, data) {
    const { expansionName, url } = data;

    // Filtrar sub-colecciones que no tienen cajas usando BOX_BAN_LIST
    const nameLower = expansionName.toLowerCase();
    const isBanned = config.BOX_BAN_LIST.some(banWord => nameLower.includes(banWord.toLowerCase()));
    if (isBanned) {
        logger.info(`Saltando cajas de "${expansionName}" (coincide con BOX_BAN_LIST).`);
        return;
    }

    logger.info(`Scraping cajas de: ${expansionName}`);

    const baseBoxUrl = `${config.BASE_URL}/Products/Booster-Boxes`;
    // Extraer el slug en inglés de la URL de la expansión
    // Ej: "https://www.cardmarket.com/es/Magic/Expansions/Secrets-of-Strixhaven" → "Secrets-of-Strixhaven"
    const slug = url.split('/Expansions/').pop();
    
    const boxTypes = [
        { type: 'Play Booster Box', url: `${baseBoxUrl}/${slug}-Play-Booster-Box` },
        { type: 'Collector Booster Box', url: `${baseBoxUrl}/${slug}-Collector-Booster-Box` }
    ];

    const results = [];

    for (const box of boxTypes) {
        logger.info(`URL de la caja: ${box.url}`);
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

module.exports = taskScrapeBoxes;
