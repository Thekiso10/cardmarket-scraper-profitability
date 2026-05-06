const { connect } = require('puppeteer-real-browser');
const { loadCookies } = require('./session');
const logger = require('../utils/logger');

/**
 * Lanzar navegador con puppeteer-real-browser para evadir Cloudflare
 */
async function launchBrowser() {
    logger.info('Iniciando puppeteer-real-browser...');
    const { browser, page } = await connect({
        headless: false, // Debe ser false para evitar que Cloudflare bloquee indefinidamente
        turnstile: true, // Auto resolver Cloudflare
        args: [
            '--window-size=1920,1080'
        ],
        customConfig: {},
        disableXvfb: false,
        ignoreAllFlags: false
    });
    
    // El tamaño de la ventana a veces hay que forzarlo en el viewport
    await page.setViewport({ width: 1920, height: 1080 });
    
    await loadCookies(page);
    return { browser, page };
}

module.exports = {
    launchBrowser
};
