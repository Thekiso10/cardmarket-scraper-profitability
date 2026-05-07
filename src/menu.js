const readline = require('readline');

/**
 * Crea una interfaz readline
 */
function createRL() {
    return readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
}

/**
 * Pregunta por consola y devuelve la respuesta
 */
function ask(rl, question) {
    return new Promise(resolve => rl.question(question, resolve));
}

/**
 * Muestra el menú principal y devuelve la opción elegida
 * @param {readline.Interface} rl
 * @returns {Promise<string>} opción elegida
 */
async function showMainMenu(rl) {
    console.log('\n  ╔══════════════════════════════════════════════╗');
    console.log('  ║   Cardmarket - Scraper de Rentabilidad       ║');
    console.log('  ╠══════════════════════════════════════════════╣');
    console.log('  ║  1. Scraper completo (todas las colecciones) ║');
    console.log('  ║  2. Scraper de una sola colección            ║');
    console.log('  ║  3. Analizar viabilidad de cajas por fecha   ║');
    console.log('  ║  4. Salir                                    ║');
    console.log('  ╚══════════════════════════════════════════════╝\n');

    return (await ask(rl, '  Selecciona una opción: ')).trim();
}

/**
 * Pide al usuario el slug de una colección y construye los datos necesarios.
 * No necesita scrapear la lista de expansiones → más rápido y sin límite de año.
 *
 *
 * @param {readline.Interface} rl
 * @returns {Promise<Object|null>} { name, url } o null si se aborta
 */
async function askSingleExpansion(rl) {
    console.log('\n  ── Scraper de colección individual ──');
    console.log('  Introduce el slug de la colección.');
    console.log('  Ejemplo slug: Secrets-of-Strixhaven\n');

    const input = (await ask(rl, '  Slug: ')).trim();

    if (!input) {
        console.log('  No se introdujo nada. Abortando.');
        return null;
    }

    let slug;
    if (input.includes('/Expansions/')) {
        slug = input.split('/Expansions/').pop().replace(/\/+$/, '');
    } else {
        // Asumir que es directamente el slug
        slug = input.replace(/\/+$/, '').trim();
    }

    if (!slug) {
        console.log('  No se pudo extraer el slug. Abortando.');
        return null;
    }

    // Nombre legible a partir del slug (reemplazar guiones por espacios)
    const name = slug.replace(/-/g, ' ');
    const url = `https://www.cardmarket.com/es/Magic/Expansions/${slug}`;

    console.log(`\n  Colección: ${name}`);
    console.log(`  URL:       ${url}\n`);

    const confirm = (await ask(rl, '  ¿Continuar? (s/n): ')).trim().toLowerCase();
    if (confirm !== 's' && confirm !== 'si' && confirm !== 'sí') {
        console.log('  Cancelado.');
        return null;
    }

    return { name, url };
}

/**
 * Pide la fecha de una ejecución ya existente para generar informes de rentabilidad.
 *
 * @param {readline.Interface} rl
 * @returns {Promise<string|null>} fecha yyyy-MM-dd o null si se aborta
 */
async function askProfitabilityDate(rl) {
    console.log('\n  ── Análisis de viabilidad de cajas ──');
    console.log('  Introduce el día de output que quieres analizar.');
    console.log('  Formato: yyyy-MM-dd');
    console.log('  Ejemplo: 2026-05-06\n');

    const input = (await ask(rl, '  Día: ')).trim();

    if (!input) {
        console.log('  No se introdujo nada. Abortando.');
        return null;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(input)) {
        console.log('  Fecha inválida. Usa el formato yyyy-MM-dd.');
        return null;
    }

    return input;
}

module.exports = { createRL, ask, showMainMenu, askSingleExpansion, askProfitabilityDate };
