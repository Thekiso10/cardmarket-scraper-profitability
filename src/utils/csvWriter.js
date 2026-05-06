const fs = require('fs');
const path = require('path');
const { createObjectCsvWriter } = require('csv-writer');
const config = require('../config');
const logger = require('./logger');

// Asegurar que el directorio de salida existe
if (!fs.existsSync(config.OUTPUT_DIR)) {
    fs.mkdirSync(config.OUTPUT_DIR, { recursive: true });
}

/**
 * Categoriza un precio en el tramo correspondiente
 * @param {number} price Precio de la carta
 * @returns {string} Etiqueta del tramo
 */
function getPriceTier(price) {
    if (isNaN(price)) return 'Desconocido';
    const tier = config.PRICE_TIERS.find(t => price >= t.min && price < t.max);
    return tier ? tier.label : 'Desconocido';
}

/**
 * Escribe el CSV de cartas individuales para una expansión
 * @param {string} expansionName Nombre de la expansión
 * @param {Array} cards Lista de cartas
 */
async function writeCardsCsv(expansionName, cards) {
    const filename = path.join(config.OUTPUT_DIR, `${expansionName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_cards.csv`);
    const csvWriter = createObjectCsvWriter({
        path: filename,
        header: [
            { id: 'expansion', title: 'Expansión' },
            { id: 'name', title: 'Nombre Carta' },
            { id: 'rarity', title: 'Rareza' },
            { id: 'price', title: 'Precio Mínimo' },
            { id: 'tier', title: 'Tramo' }
        ]
    });

    const records = cards.map(card => {
        const priceNum = parseFloat(card.price.replace(',', '.').replace(/[^0-9.]/g, ''));
        return {
            expansion: expansionName,
            name: card.name,
            rarity: card.rarity,
            price: card.price,
            tier: getPriceTier(priceNum)
        };
    });

    await csvWriter.writeRecords(records);
    logger.info(`Guardado CSV de cartas para ${expansionName}: ${filename}`);
    return records;
}

/**
 * Genera un CSV de resumen de la expansión
 * @param {string} expansionName Nombre de la expansión
 * @param {Array} records Registros procesados de la expansión con sus tramos
 */
async function writeSummaryCsv(expansionName, records) {
    const filename = path.join(config.OUTPUT_DIR, `${expansionName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_summary.csv`);
    
    // Calcular estadísticas
    const summary = {};
    for (const tier of config.PRICE_TIERS) {
        summary[tier.label] = { count: 0, totalPrice: 0, rarities: {} };
    }
    summary['Desconocido'] = { count: 0, totalPrice: 0, rarities: {} };

    for (const record of records) {
        const tier = record.tier;
        const price = parseFloat(record.price.replace(',', '.').replace(/[^0-9.]/g, ''));
        const rarity = record.rarity || 'Unknown';

        summary[tier].count += 1;
        if (!isNaN(price)) {
            summary[tier].totalPrice += price;
        }
        
        if (!summary[tier].rarities[rarity]) {
            summary[tier].rarities[rarity] = 0;
        }
        summary[tier].rarities[rarity] += 1;
    }

    const summaryRecords = Object.keys(summary).map(tierLabel => {
        const data = summary[tierLabel];
        const avgPrice = data.count > 0 ? (data.totalPrice / data.count).toFixed(2) : 0;
        const raritiesStr = Object.entries(data.rarities).map(([r, c]) => `${r}:${c}`).join(' | ');

        return {
            expansion: expansionName,
            tier: tierLabel,
            count: data.count,
            avgPrice: avgPrice,
            rarityDist: raritiesStr
        };
    });

    const csvWriter = createObjectCsvWriter({
        path: filename,
        header: [
            { id: 'expansion', title: 'Expansión' },
            { id: 'tier', title: 'Tramo' },
            { id: 'count', title: 'Número de cartas' },
            { id: 'avgPrice', title: 'Valor medio (€)' },
            { id: 'rarityDist', title: 'Distribución de rarezas' }
        ]
    });

    await csvWriter.writeRecords(summaryRecords);
    logger.info(`Guardado CSV de resumen para ${expansionName}: ${filename}`);
}

/**
 * Escribe el CSV de las cajas de sobres (Booster Boxes)
 * @param {Array} boxesData Datos de las cajas
 */
async function writeBoxesCsv(boxesData) {
    if (!boxesData || boxesData.length === 0) return;
    
    // Agrupamos en un solo archivo de cajas o uno por expansión
    // Según requerimiento: Generar un CSV con columnas (Expansión, Tipo Caja, Precio Promedio)
    // Lo haremos global para todas las cajas extraídas, o se puede llamar por expansión.
    // Asumimos que se llama por expansión y se añade al archivo global
    const filename = path.join(config.OUTPUT_DIR, `booster_boxes_summary.csv`);
    const fileExists = fs.existsSync(filename);

    const csvWriter = createObjectCsvWriter({
        path: filename,
        header: [
            { id: 'expansion', title: 'Expansión' },
            { id: 'boxType', title: 'Tipo Caja' },
            { id: 'avgPrice', title: 'Precio Promedio (€)' },
            { id: 'offerCount', title: 'Ofertas Analizadas' }
        ],
        append: fileExists
    });

    await csvWriter.writeRecords(boxesData);
    logger.info(`Actualizado CSV de cajas en: ${filename}`);
}

module.exports = {
    writeCardsCsv,
    writeSummaryCsv,
    writeBoxesCsv
};
