const config = require('../../config');
const logger = require('../../utils/logger');
const delay = require('../../utils/delay');
const parsers = require('../parsers');
const csvWriter = require('../../utils/csvWriter');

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
        const singlesUrl = `${singlesBaseUrl}?mode=list&site=${currentPage}`;
        logger.info(`Página ${currentPage} de cartas: ${singlesUrl}`);

        let cards = [];
        let pageLoaded = false;
        const MAX_RETRIES = 3;

        for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
            try {
                // Usamos domcontentloaded para evitar tiempos de espera largos por recursos atascados y timeout de config
                await page.goto(singlesUrl, { waitUntil: 'domcontentloaded', timeout: config.DELAYS.timeout || 60000 });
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
                    await page.waitForSelector('div[id^="productRow"]', { timeout: config.DELAYS.timeout || 30000 }).catch(() => null);
                }

                // Esperar a que los productos aparezcan en el DOM
                const hasProducts = await page.waitForSelector('div[id^="productRow"]', { timeout: config.DELAYS.timeout || 20000 }).catch(() => null);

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
            } catch (err) {
                // Manejar error "Attempted to use detached Frame" u otros errores de navegación
                logger.warn(`Intento ${attempt}/${MAX_RETRIES}: Frame destruido o error de navegación: ${err.message}`);
            }

            if (attempt < MAX_RETRIES && !pageLoaded) {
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

        // Comprobar si hay una página siguiente (envuelto en try/catch también por si el frame muere justo ahora)
        let hasNextPage = false;
        try {
            hasNextPage = await page.evaluate(() => {
                const pagination = document.querySelector('#pagination');
                if (!pagination) return false;
                // El botón "siguiente" es un enlace con data-direction="next"
                const nextBtn = pagination.querySelector('a.pagination-control[data-direction="next"]');
                // Si el botón existe y NO tiene la clase "disabled", hay siguiente página
                return nextBtn && !nextBtn.classList.contains('disabled');
            });
        } catch (err) {
            logger.warn(`Error al comprobar página siguiente: ${err.message}`);
        }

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

module.exports = taskScrapeCards;
