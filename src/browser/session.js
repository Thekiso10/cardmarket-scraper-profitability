const fs = require('fs');
const config = require('../config');
const logger = require('../utils/logger');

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

module.exports = {
    loadCookies,
    saveCookies
};
