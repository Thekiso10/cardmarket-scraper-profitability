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
    
    // Cardmarket suele agrupar por años en divs o section con un h2/h3 del año
    const yearSections = document.querySelectorAll('div.expansion-list-year, section.year-section, div[id^="year-"]'); // Ajustar selectores según la estructura real
    
    // Alternativamente, buscar todos los enlaces de expansión si no están agrupados en contenedores claros
    // Por simplificación, buscaremos todas las filas de expansiones que suelen estar en listas
    const rows = document.querySelectorAll('.expansion-list .row, .table-striped tbody tr, a[href*="/Expansions/"]');

    rows.forEach(row => {
        let name = '';
        let url = '';
        let yearText = '';
        let infoText = '';

        if (row.tagName.toLowerCase() === 'a') {
            name = row.innerText.trim();
            url = row.href;
            // Intentar buscar el año cercano si es posible, o asumir año actual
        } else {
            const link = row.querySelector('a');
            if (!link) return;
            name = link.innerText.trim();
            url = link.href;
            infoText = row.innerText.trim().toLowerCase();
            yearText = infoText;
        }

        // Filtro de "0 cartas" o similar (colecciones no salidas)
        if (/0\s*cartas/i.test(infoText) || /0\s*cards/i.test(infoText)) {
            return;
        }

        const matchYear = yearText.match(/\d{4}/);
        const year = matchYear ? parseInt(matchYear[0]) : new Date().getFullYear();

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
    // Las cartas individuales en Cardmarket en la vista de lista
    const rows = document.querySelectorAll('.table-striped tbody tr, .table-body .row');

    rows.forEach(row => {
        const nameEl = row.querySelector('.col-name a, .name a, td:nth-child(3) a');
        const rarityEl = row.querySelector('.col-icon .icon, .rarity .icon, td:nth-child(4) span');
        const priceEl = row.querySelector('.col-price, .price, td:nth-child(6)');

        if (nameEl && priceEl) {
            const name = nameEl.innerText.trim();
            // Algunas rarezas están como title o class en un icono
            let rarity = 'Unknown';
            if (rarityEl) {
                rarity = rarityEl.getAttribute('title') || rarityEl.getAttribute('data-original-title') || rarityEl.className.replace('icon', '').trim();
            }
            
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
