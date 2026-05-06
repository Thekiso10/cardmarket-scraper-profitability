const config = require('../../config');
const logger = require('../../utils/logger');
const delay = require('../../utils/delay');
const parsers = require('../parsers');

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

module.exports = taskGetExpansions;
