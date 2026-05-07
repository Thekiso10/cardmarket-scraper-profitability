const config = require('./config');
const logger = require('./utils/logger');
const { launchBrowser } = require('./browser/manager');
const { saveCookies } = require('./browser/session');
const taskGetExpansions = require('./scraper/tasks/expansions');
const taskScrapeCards = require('./scraper/tasks/cards');
const taskScrapeBoxes = require('./scraper/tasks/boxes');
const { createRL, showMainMenu, askSingleExpansion, askProfitabilityDate } = require('./menu');
const { generateBoxProfitability } = require('./analysis/boxProfitability');

// ─── Procesamiento de una expansión (cartas + cajas) ─────────────────
async function processExpansion(page, exp) {
    await taskScrapeCards(page, { expansionName: exp.name, url: exp.url });
    await taskScrapeBoxes(page, { expansionName: exp.name, url: exp.url });
    await saveCookies(page);
}

// ─── Main ────────────────────────────────────────────────────────────
async function main() {
    const rl = createRL();
    const option = await showMainMenu(rl);

    if (option === '4') {
        console.log('  Hasta luego!');
        rl.close();
        return;
    }

    if (option !== '1' && option !== '2' && option !== '3') {
        console.log('  Opción no válida.');
        rl.close();
        return;
    }

    if (option === '3') {
        const date = await askProfitabilityDate(rl);
        if (!date) {
            rl.close();
            return;
        }

        try {
            logger.info(`Generando análisis de viabilidad para ${date}...`);
            const result = await generateBoxProfitability(date);
            console.log('\n  Informes generados correctamente:');
            console.log(`  CSV:      ${result.csvPath}`);
            console.log(`  Markdown: ${result.markdownPath}`);
            console.log(`  Cajas analizadas: ${result.analysesCount}`);
            if (result.errors.length > 0) {
                console.log(`  Avisos: ${result.errors.length} colecciones sin datos suficientes. Revisa el markdown.`);
            }
        } catch (error) {
            logger.error(`No se pudo generar el análisis: ${error.message}`);
            console.log(`  Error: ${error.message}`);
        } finally {
            rl.close();
        }
        return;
    }

    // Modo individual: pedir datos ANTES de abrir el navegador
    let singleExpansion = null;
    if (option === '2') {
        singleExpansion = await askSingleExpansion(rl);
        if (!singleExpansion) {
            rl.close();
            return;
        }
    }

    let browserInstance;
    let page;

    try {
        logger.info('Iniciando Scraper de Rentabilidad de Cardmarket...');
        const result = await launchBrowser();
        browserInstance = result.browser;
        page = result.page;

        if (option === '1') {
            // Modo completo: obtener lista y procesar todas
            logger.info('Obteniendo lista de expansiones...');
            const expansions = await taskGetExpansions(page);

            if (!expansions || expansions.length === 0) {
                logger.error('No se encontraron expansiones válidas.');
                return;
            }

            logger.info(`Total de expansiones a procesar: ${expansions.length}`);
            for (const exp of expansions) {
                await processExpansion(page, exp);
            }
        } else {
            // Modo individual: procesar directamente con los datos del usuario
            await processExpansion(page, singleExpansion);
        }

        logger.info('Todas las tareas finalizadas.');
    } catch (error) {
        logger.error(`Error crítico en la ejecución principal: ${error.message}`);
    } finally {
        rl.close();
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
    setTimeout(() => process.exit(1), 100);
});

main();
