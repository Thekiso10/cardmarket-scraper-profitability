const fs = require('fs');
const path = require('path');
const config = require('./config');
const logger = require('./logger');
const scraper = require('./scraper');

async function main() {
    logger.info('Iniciando Scraper de Rentabilidad de Cardmarket...');
    
    let cluster;
    try {
        cluster = await scraper.setupCluster();
        
        logger.info('Obteniendo lista de expansiones...');
        // Obtenemos expansiones (lo ejecutamos a través del cluster para aprovechar evasión)
        const expansions = await cluster.execute({}, scraper.taskGetExpansions);
        
        if (!expansions || expansions.length === 0) {
            logger.error('No se encontraron expansiones válidas o hubo un error al obtenerlas.');
            await cluster.idle();
            await cluster.close();
            return;
        }

        logger.info(`Total de expansiones a procesar: ${expansions.length}`);

        // Iterar y encolar tareas para cada expansión
        for (const exp of expansions) {
            // Encolar tarea de cartas sueltas
            cluster.queue({
                expansionName: exp.name,
                url: exp.url
            }, scraper.taskScrapeCards);

            // Encolar tarea de cajas de sobres
            cluster.queue({
                expansionName: exp.name
            }, scraper.taskScrapeBoxes);
        }

        // Esperar a que el cluster termine todas las tareas
        logger.info('Esperando a que terminen todas las tareas del cluster...');
        await cluster.idle();
        logger.info('Todas las tareas finalizadas.');

    } catch (error) {
        logger.error(`Error crítico en la ejecución principal: ${error.message}`);
    } finally {
        if (cluster) {
            await cluster.close();
            logger.info('Cluster cerrado. Fin de la ejecución.');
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
