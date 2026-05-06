const path = require('path');

const config = {
    // URL base de Cardmarket
    BASE_URL: 'https://www.cardmarket.com/es/Magic',

    // Año máximo hasta el cual revisar colecciones
    MAX_YEAR: 2022,

    // Array de nombres de colecciones a excluir
    BAN_LIST: ['Secret Lair', 'Art Series', 'Oversized', 'Promos', 'Token', 'World Championship', 'Commander', 'Eternal'],

    // Array de nombres a excluir de la búsqueda de cajas (sub-colecciones sin booster boxes)
    BOX_BAN_LIST: ['Extras', 'Tokens', 'Promos', 'Commander', 'Eternal', 'Source Material', 'Jumpstart', 'Starter', 'Beginner', 'Remastered', 'Playtest', 'Reprints', 'First-Place', 'Mystical Archive', 'Secret Lair', 'Art Series', 'Oversized', 'World Championship', 'Lunar New Year', 'Holiday'],

    // Directorio de salida para los CSV (agrupado por fecha de ejecución)
    OUTPUT_DIR: path.join(__dirname, '..', 'output', new Date().toISOString().slice(0, 10)),

    // Archivo donde se guardarán las cookies para persistencia de sesión
    COOKIES_PATH: path.join(__dirname, '..', 'cookies.json'),

    // Tiempos en milisegundos para acciones del scraper (aumentados para Cloudflare)
    DELAYS: {
        pageLoad: 6000,
        click: 500,
        scroll: 1500,
        requestInterval: 4000,
        timeout: 30000
    },

    // Tramos de precio para el resumen de cartas (en euros)
    PRICE_TIERS: [
        { label: '0-0.25€', min: 0, max: 0.25 },
        { label: '0.25-0.5€', min: 0.25, max: 0.5 },
        { label: '0.5-1€', min: 0.5, max: 1 },
        { label: '1-2€', min: 1, max: 2 },
        { label: '2-5€', min: 2, max: 5 },
        { label: '5-10€', min: 5, max: 10 },
        { label: '10-20€', min: 10, max: 20 },
        { label: '20+€', min: 20, max: Infinity }
    ],

};

module.exports = config;
