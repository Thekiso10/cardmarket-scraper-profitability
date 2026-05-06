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
    
    // Seleccionamos las filas de expansión.
    // IMPORTANTE: Usamos data-local-name y data-url (atributos del DOM, siempre disponibles)
    // en vez de innerText, porque las secciones de años anteriores están dentro de
    // <div class="collapse"> (sin "show") y Bootstrap las oculta con display:none.
    // innerText devuelve "" para elementos ocultos, pero los atributos y textContent sí funcionan.
    const rows = document.querySelectorAll('.expansion-list .expansion-row');

    rows.forEach(row => {
        // Leer nombre y URL desde atributos data-* (fiables, siempre presentes)
        const name = (row.getAttribute('data-local-name') || '').trim();
        const dataUrl = (row.getAttribute('data-url') || '').trim();

        if (!name || !dataUrl) return;

        // Construir URL completa
        const url = dataUrl.startsWith('http')
            ? dataUrl
            : 'https://www.cardmarket.com' + dataUrl;

        // Filtro de "0 cartas" (colecciones no salidas aún)
        // El conteo de cartas está en el div .col-2 dentro de la fila (ej. "0 Cartas", "281 Cartas")
        const cardCountEl = row.querySelector('.col-2');
        if (cardCountEl) {
            const cardText = (cardCountEl.textContent || '').trim();
            const match = cardText.match(/^(\d+)/);
            if (match && parseInt(match[1]) === 0) return;
        }

        // Extraer el año de la sección padre <section> → <h2>
        let year = new Date().getFullYear();
        const section = row.closest('section');
        if (section) {
            const h2 = section.querySelector('h2');
            if (h2) {
                // textContent del h2 siempre contiene el año aunque la sección esté colapsada
                const match = (h2.textContent || '').match(/\d{4}/);
                if (match) {
                    year = parseInt(match[0]);
                }
            }
        }

        // maxYear actúa como límite inferior (ej. 2025 = incluir desde 2025 en adelante)
        if (year < maxYear) return;

        // Filtro banlist
        const nameLower = name.toLowerCase();
        const isBanned = banListLower.some(banWord => nameLower.includes(banWord));
        if (isBanned) return;

        expansions.push({ name, url });
    });

    // Deduplicar por URL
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
