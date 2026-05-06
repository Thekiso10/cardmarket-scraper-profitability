/**
 * Módulo con funciones que se inyectarán en page.evaluate()
 * para extraer datos directamente desde el DOM del navegador.
 */

/**
 * Extrae la lista de expansiones de la página /Expansions
 * @param {number} maxYear 
 * @param {Array<string>} banList 
 * @returns {Array<{name: string, url: string, isParent: boolean}>}
 */
function parseExpansions(maxYear, banList) {
    const expansions = [];
    const banListLower = banList.map(b => b.toLowerCase());
    
    // Seleccionamos las filas de expansión según la estructura HTML proporcionada
    const rows = document.querySelectorAll('.expansion-list .expansion-row');

    rows.forEach(row => {
        let name = '';
        let url = '';
        let infoText = row.innerText.trim().toLowerCase();

        const link = row.querySelector('a');
        if (!link) return;
        name = link.innerText.trim();
        url = link.href;

        // Filtro de "0 cartas" o similar (colecciones no salidas)
        if (/0\s*cartas/i.test(infoText) || /0\s*cards/i.test(infoText)) {
            return;
        }

        // Extraer el año de la sección padre (h2 que contiene el año, ej. "2026")
        let year = new Date().getFullYear();
        const section = row.closest('section');
        if (section) {
            const h2 = section.querySelector('h2');
            if (h2) {
                const match = h2.innerText.match(/\d{4}/);
                if (match) {
                    year = parseInt(match[0]);
                }
            }
        } else {
            // Fallback: buscar 4 dígitos en el texto de la fila
            const matchYear = infoText.match(/\d{4}/);
            if (matchYear) year = parseInt(matchYear[0]);
        }

        // maxYear actúa como límite inferior (ej. revisar hasta 2024, ignorar 2023)
        if (year < maxYear) return;

        // Filtro banlist
        const nameLower = name.toLowerCase();
        const isBanned = banListLower.some(banWord => nameLower.includes(banWord));
        if (isBanned) return;

        // Detectar si es un padre (suele tener sub-elementos o una flecha de despliegue)
        const isParent = row.classList.contains('parent-expansion') || row.querySelector('.icon-parent') !== null;
        if (isParent) return; // Saltamos padres, asumimos que los hijos también se listan

        expansions.push({ name, url });
    });

    // Deduplicar
    const uniqueExpansions = [];
    const seen = new Set();
    for (const exp of expansions) {
        if (!seen.has(exp.url)) {
            seen.add(exp.url);
            uniqueExpansions.push(exp);
        }
    }

    return uniqueExpansions;
}

/**
 * Extrae la lista de cartas de la página de la expansión
 * @returns {Array<{name: string, rarity: string, price: string}>}
 */
function parseCards() {
    const cards = [];
    // Las cartas individuales en Cardmarket en modo lista (?mode=list)
    const rows = document.querySelectorAll('div[id^="productRow"]');

    rows.forEach(row => {
        // Nombre de la carta (enlace dentro del div data-testid="name")
        const nameEl = row.querySelector('[data-testid="name"] a');
        // Rareza (icono SVG con aria-label indicando la rareza)
        const rarityEl = row.querySelector('[data-testid="rarity"] svg[aria-label]');
        // Precio mínimo (div data-testid="from_price")
        const priceEl = row.querySelector('[data-testid="from_price"]');

        if (nameEl && priceEl) {
            const name = nameEl.innerText.trim();
            const rarity = rarityEl ? rarityEl.getAttribute('aria-label') : 'Unknown';
            const priceText = priceEl.innerText.trim(); // Ej: "0,02 €"
            
            cards.push({ name, rarity, price: priceText });
        }
    });

    return cards;
}

/**
 * Extrae los precios de las ofertas de cajas
 * @returns {Array<number>}
 */
function parseBoosterBoxOffers() {
    const prices = [];
    const rows = document.querySelectorAll('.table-body .article-row, .table-striped tbody tr');

    rows.forEach(row => {
        // Filtrar por idioma inglés (suele haber un icono de bandera, considerando español "Inglés")
        const flagIcon = row.querySelector('.icon-flag-en, [data-original-title="English"], [title="English"], [data-original-title="Inglés"], [title="Inglés"], [aria-label="English"], [aria-label="Inglés"]');
        if (!flagIcon) return; // Solo ofertas en inglés

        const priceEl = row.querySelector('.price-container, .col-offer .price, .color-primary');
        if (priceEl) {
            const priceText = priceEl.innerText.trim();
            const priceNum = parseFloat(priceText.replace(',', '.').replace(/[^0-9.]/g, ''));
            if (!isNaN(priceNum)) {
                prices.push(priceNum);
            }
        }
    });

    return prices.slice(0, 20); // Tomar solo las primeras 20 ofertas
}

module.exports = {
    parseExpansions,
    parseCards,
    parseBoosterBoxOffers
};
