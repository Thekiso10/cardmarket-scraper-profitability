const fs = require('fs');
const path = require('path');
const config = require('./config');
const logger = require('./logger');
const scraper = require('./scraper');

async function main() {
    logger.info('Iniciando Scraper de Rentabilidad de Cardmarket (puppeteer-real-browser)...');
    
    let browserInstance;
    let page;
    
    try {
        const result = await scraper.launchBrowser();
        browserInstance = result.browser;
        page = result.page;
        
        logger.info('Obteniendo lista de expansiones...');
        const expansions = await scraper.taskGetExpansions(page);
        
        if (!expansions || expansions.length === 0) {
            logger.error('No se encontraron expansiones válidas o hubo un error al obtenerlas.');
            return;
        }

        logger.info(`Total de expansiones a procesar: ${expansions.length}`);

        // Iterar secuencialmente (ya que no usamos cluster y queremos mantener la sesión activa de Cloudflare)
        for (const exp of expansions) {
            await scraper.taskScrapeCards(page, { expansionName: exp.name, url: exp.url });
            await scraper.taskScrapeBoxes(page, { expansionName: exp.name });
            
            // Guardar cookies entre iteraciones grandes por si se interrumpe
            await scraper.saveCookies(page);
        }

        logger.info('Todas las tareas finalizadas.');

    } catch (error) {
        logger.error(`Error crítico en la ejecución principal: ${error.message}`);
    } finally {
        if (browserInstance) {
            if (page) await scraper.saveCookies(page);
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
    logger.error(`Uncaught Exception: ${err.message}`);
    process.exit(1);
});

// Ejecutar
main();
