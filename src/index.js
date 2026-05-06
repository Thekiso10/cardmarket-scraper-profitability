const fs = require('fs');
const path = require('path');
const config = require('./config');
const logger = require('./utils/logger');
const { launchBrowser } = require('./browser/manager');
const { saveCookies } = require('./browser/session');
const taskGetExpansions = require('./scraper/tasks/expansions');
const taskScrapeCards = require('./scraper/tasks/cards');
const taskScrapeBoxes = require('./scraper/tasks/boxes');

async function main() {
    logger.info('Iniciando Scraper de Rentabilidad de Cardmarket (puppeteer-real-browser)...');
    
    let browserInstance;
    let page;
    
    try {
        const result = await launchBrowser();
        browserInstance = result.browser;
        page = result.page;
        
        logger.info('Obteniendo lista de expansiones...');
        const expansions = await taskGetExpansions(page);
        
        if (!expansions || expansions.length === 0) {
            logger.error('No se encontraron expansiones válidas o hubo un error al obtenerlas.');
            return;
        }

        logger.info(`Total de expansiones a procesar: ${expansions.length}`);

        // Iterar secuencialmente (ya que no usamos cluster y queremos mantener la sesión activa de Cloudflare)
        for (const exp of expansions) {
            //await taskScrapeCards(page, { expansionName: exp.name, url: exp.url });
            await taskScrapeBoxes(page, { expansionName: exp.name, url: exp.url });
            
            // Guardar cookies entre iteraciones grandes por si se interrumpe
            await saveCookies(page);
        }

        logger.info('Todas las tareas finalizadas.');

    } catch (error) {
        logger.error(`Error crítico en la ejecución principal: ${error.message}`);
    } finally {
        if (browserInstance) {
            if (page) await saveCookies(page);
            await browserInstance.close();
            logger.info('Navegador cerrado. Fin de la ejecución.');
        }
    }
}

// Manejar excepciones no capturadas
process.on('unhandledRejection', (reason, promise) => {
    logger.error(`Unhandled Rejection at: ${promise}, reason: ${reason}`);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
    // Give winston a moment to flush if needed, but console.error is sync
    setTimeout(() => {
        process.exit(1);
    }, 100);
});

// Ejecutar
main();
