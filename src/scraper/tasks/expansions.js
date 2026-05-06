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
    
    const MAX_RETRIES = 3;

    let expansions = null;
    let success = false;
    let attempt = 1;

    while (attempt <= MAX_RETRIES && !success) {
        try {
            logger.info(`Iniciar ${attempt}/${MAX_RETRIES}`)
            // Usamos domcontentloaded y capturamos posibles desconexiones del frame por culpa de Cloudflare
            await page.goto(url, { waitUntil: 'domcontentloaded', timeout: config.DELAYS.timeout });
            await delay(config.DELAYS.pageLoad);

            // Simular algo de scroll
            await page.evaluate(() => window.scrollBy(0, 500));
            await delay(config.DELAYS.scroll);

            // Esperar a que la lista de expansiones aparezca en el DOM (puede ser asíncrono)
            await page.waitForSelector('.expansion-row', { timeout: config.DELAYS.timeout }).catch(() => logger.warn('No se encontró .expansion-row a tiempo.'));

            // Extraer datos inyectando la función del parser
            expansions = await page.evaluate(parsers.parseExpansions, config.MAX_YEAR, config.BAN_LIST);
            
            if (expansions && expansions.length > 0) {
                success = true;
            } else {
                logger.warn(`Intento ${attempt}/${MAX_RETRIES}: No se encontraron expansiones (posible bloqueo de Cloudflare).`);
            }
        } catch (err) {
            logger.warn(`Intento ${attempt}/${MAX_RETRIES}: Error de navegación (ej. Frame detached): ${err.message}`);
        }

        if (!success && attempt < MAX_RETRIES) {
            logger.info(`Reintentando expansiones en 5 segundos...`);
            await delay(5000);
        }
        attempt++;
    }

    logger.info(`Se encontraron ${expansions ? expansions.length : 0} expansiones válidas.`);
    return expansions || [];
}

module.exports = taskGetExpansions;
