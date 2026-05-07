const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.join(__dirname, '..', '..');
const DOCUMENTATION_DIR = path.join(__dirname, '..', 'documentation');

const DEFAULTS = {
    playBoostersPerBox: 30,
    collectorBoostersPerBox: 12,
    mythicRateInRareSlot: 0.135,
    extraPoolChanceInPlayWildcardSlot: 0.25,
    excludeExtraMythicsFromRoi: true,
    hitThreshold: 5,
    simulationRuns: 25000
};

const RARITY_ALIASES = {
    common: 'Common',
    comun: 'Common',
    'común': 'Common',
    uncommon: 'Uncommon',
    infrecuente: 'Uncommon',
    rare: 'Rare',
    rara: 'Rare',
    mythic: 'Mythic',
    mitica: 'Mythic',
    'mítica': 'Mythic',
    land: 'Land',
    tierra: 'Land',
    'tierra basica': 'Land',
    'tierra básica': 'Land'
};

const PLAYABLE_RARITIES = new Set(['Common', 'Uncommon', 'Rare', 'Mythic', 'Land']);

function normalizeText(value) {
    return String(value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
}

function slugify(value) {
    return String(value || '').replace(/[^a-z0-9]/gi, '_').toLowerCase();
}

function parseCsv(content) {
    const rows = [];
    let row = [];
    let cell = '';
    let inQuotes = false;

    for (let i = 0; i < content.length; i++) {
        const char = content[i];
        const next = content[i + 1];

        if (char === '"') {
            if (inQuotes && next === '"') {
                cell += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
            continue;
        }

        if (char === ',' && !inQuotes) {
            row.push(cell);
            cell = '';
            continue;
        }

        if ((char === '\n' || char === '\r') && !inQuotes) {
            if (char === '\r' && next === '\n') i++;
            row.push(cell);
            if (row.some(value => value !== '')) rows.push(row);
            row = [];
            cell = '';
            continue;
        }

        cell += char;
    }

    if (cell || row.length > 0) {
        row.push(cell);
        if (row.some(value => value !== '')) rows.push(row);
    }

    if (rows.length === 0) return [];

    const headers = rows[0].map(header => header.trim());
    return rows.slice(1).map(values => {
        const record = {};
        headers.forEach((header, index) => {
            record[header] = (values[index] || '').trim();
        });
        return record;
    });
}

function escapeCsv(value) {
    const text = value === null || value === undefined ? '' : String(value);
    if (/[",\r\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
    return text;
}

function writeCsv(filePath, rows, headers) {
    const lines = [
        headers.map(header => escapeCsv(header.title)).join(','),
        ...rows.map(row => headers.map(header => escapeCsv(row[header.id])).join(','))
    ];
    fs.writeFileSync(filePath, `${lines.join('\n')}\n`, 'utf8');
}

function parseEuro(value) {
    const raw = String(value || '')
        .replace(/\s/g, '')
        .replace('€', '')
        .replace(/[^0-9.,-]/g, '');
    const cleaned = raw.includes(',')
        ? raw.replace(/\./g, '').replace(',', '.')
        : raw;
    const parsed = Number.parseFloat(cleaned);
    return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeRarity(value) {
    const normalized = normalizeText(value);
    return RARITY_ALIASES[normalized] || value || 'Unknown';
}

function readCsvFile(filePath) {
    return parseCsv(fs.readFileSync(filePath, 'utf8'));
}

function getStats(values) {
    const usable = values.filter(value => Number.isFinite(value)).sort((a, b) => a - b);
    if (usable.length === 0) {
        return { count: 0, mean: 0, median: 0, p10: 0, p90: 0, min: 0, max: 0, stdev: 0 };
    }

    const mean = usable.reduce((sum, value) => sum + value, 0) / usable.length;
    const variance = usable.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / usable.length;
    const percentile = p => {
        const index = Math.min(usable.length - 1, Math.max(0, Math.floor((usable.length - 1) * p)));
        return usable[index];
    };

    return {
        count: usable.length,
        mean,
        median: percentile(0.5),
        p10: percentile(0.1),
        p90: percentile(0.9),
        min: usable[0],
        max: usable[usable.length - 1],
        stdev: Math.sqrt(variance)
    };
}

function average(cards) {
    if (!cards.length) return 0;
    return cards.reduce((sum, card) => sum + card.price, 0) / cards.length;
}

function makePool(cards) {
    const byRarity = {};
    for (const card of cards) {
        if (!byRarity[card.rarity]) byRarity[card.rarity] = [];
        byRarity[card.rarity].push(card);
    }

    return {
        all: cards,
        byRarity,
        avgAll: average(cards),
        avgByRarity: Object.fromEntries(Object.entries(byRarity).map(([rarity, rarityCards]) => [rarity, average(rarityCards)]))
    };
}

function loadCards(filePath, source) {
    if (!filePath || !fs.existsSync(filePath)) return [];
    return readCsvFile(filePath)
        .map(row => ({
            expansion: row['Expansión'],
            name: row['Nombre Carta'],
            rarity: normalizeRarity(row['Rareza']),
            price: parseEuro(row['Precio Mínimo']),
            tier: row['Tramo'],
            source
        }))
        .filter(card => card.name && Number.isFinite(card.price) && PLAYABLE_RARITIES.has(card.rarity));
}

function findMainCardsFile(outputDir, expansion) {
    const exact = path.join(outputDir, `${slugify(expansion)}_cards.csv`);
    if (fs.existsSync(exact)) return exact;

    const normalizedExpansion = normalizeText(expansion);
    return fs.readdirSync(outputDir)
        .filter(file => file.endsWith('_cards.csv') && !file.includes('__') && !file.includes('_extras_'))
        .map(file => path.join(outputDir, file))
        .find(filePath => {
            const firstRows = readCsvFile(filePath).slice(0, 5);
            return firstRows.some(row => normalizeText(row['Expansión']) === normalizedExpansion);
        });
}

function findExtrasCardsFile(outputDir, expansion) {
    const exact = path.join(outputDir, `${slugify(expansion)}__extras_cards.csv`);
    if (fs.existsSync(exact)) return exact;

    const normalizedExpansion = normalizeText(expansion);
    const files = fs.readdirSync(outputDir)
        .filter(file => file.endsWith('_cards.csv') && file.toLowerCase().includes('extras'))
        .map(file => path.join(outputDir, file));

    const byContent = files.find(filePath => {
        const firstRows = readCsvFile(filePath).slice(0, 5);
        return firstRows.some(row => normalizeText(String(row['Expansión']).replace(/:.*$/, '')) === normalizedExpansion);
    });
    if (byContent) return byContent;

    const expansionTokens = new Set(normalizeText(expansion).split(' ').filter(token => token.length > 3));
    const tokenMatch = files.find(filePath => {
        const fileTokens = new Set(normalizeText(path.basename(filePath)).split(' '));
        let matches = 0;
        expansionTokens.forEach(token => {
            if (fileTokens.has(token)) matches++;
        });
        return matches >= Math.min(2, expansionTokens.size);
    });
    if (tokenMatch) return tokenMatch;

    const firstToken = [...expansionTokens][0];
    return files.find(filePath => firstToken && normalizeText(path.basename(filePath)).split(' ').includes(firstToken));
}

function rarityExpectedValue(pool, rarity) {
    return pool.avgByRarity[rarity] || pool.avgAll || 0;
}

function rareOrMythicExpectedValue(pool, mythicRate = DEFAULTS.mythicRateInRareSlot) {
    const rareValue = rarityExpectedValue(pool, 'Rare');
    const mythicValue = rarityExpectedValue(pool, 'Mythic');
    if (!pool.byRarity.Rare?.length && !pool.byRarity.Mythic?.length) return pool.avgAll || 0;
    if (!pool.byRarity.Rare?.length) return mythicValue;
    if (!pool.byRarity.Mythic?.length) return rareValue;
    return (rareValue * (1 - mythicRate)) + (mythicValue * mythicRate);
}

function mixedExpectedValue(mainValue, extraValue, extraChance) {
    return (mainValue * (1 - extraChance)) + (extraValue * extraChance);
}

function parseSlotPosition(slot) {
    const raw = String(slot.posicion || '').trim();
    const first = raw.split('-')[0];
    const parsed = Number.parseInt(first, 10);
    return Number.isFinite(parsed) ? parsed : 0;
}

function normalizeCollectorSlot(slot) {
    const rarity = normalizeRarity(String(slot.rareza || '').replace(/\s+o\s+/i, ' o '));
    const rawRarity = normalizeText(slot.rareza);
    const isRareOrMythic = rawRarity.includes('rara') && rawRarity.includes('mitica');
    const position = parseSlotPosition(slot);

    return {
        name: slot.nombre || `Slot ${slot.posicion}`,
        position,
        quantity: Number(slot.cantidad) || 1,
        rarity,
        isRareOrMythic,
        useExtras: isRareOrMythic && position !== 11
    };
}

function getCollectorSlotModel() {
    const docs = readDocumentation();
    const collectorSlots = docs.collector.slots
        .filter(slot => slot.cantidad)
        .map(normalizeCollectorSlot);
    const boosterFunCounts = getCollectorBoosterFunCounts(docs.collector);
    let rareMythicBoosterFunLeft = boosterFunCounts.rareMythic;
    let commonUncommonBoosterFunLeft = boosterFunCounts.commonUncommon;

    return collectorSlots
        .sort((a, b) => a.position - b.position)
        .map(slot => {
            if (slot.isRareOrMythic && rareMythicBoosterFunLeft > 0) {
                const boosterFunQuantity = Math.min(slot.quantity, rareMythicBoosterFunLeft);
                rareMythicBoosterFunLeft -= boosterFunQuantity;
                return { ...slot, boosterFunQuantity };
            }

            if ((slot.rarity === 'Common' || slot.rarity === 'Uncommon') && commonUncommonBoosterFunLeft > 0) {
                const boosterFunQuantity = Math.min(slot.quantity, commonUncommonBoosterFunLeft);
                commonUncommonBoosterFunLeft -= boosterFunQuantity;
                return { ...slot, boosterFunQuantity };
            }

            return { ...slot, boosterFunQuantity: 0 };
        });
}

function getCollectorBoosterFunCounts(collectorDocs) {
    const distribution = collectorDocs.distribucion_booster_fun_aproximada?.detalle || [];
    return distribution.reduce((counts, item) => {
        const rarities = item.rareza || [];
        const normalizedRarities = rarities.map(normalizeRarity);
        const quantity = Number(item.cantidad) || 0;
        if (normalizedRarities.includes('Rare') || normalizedRarities.includes('Mythic')) {
            counts.rareMythic += quantity;
        } else if (normalizedRarities.includes('Common') || normalizedRarities.includes('Uncommon')) {
            counts.commonUncommon += quantity;
        }
        return counts;
    }, { rareMythic: 0, commonUncommon: 0 });
}

function displayRarity(rarity) {
    return {
        Common: 'Común',
        Uncommon: 'Infrecuente',
        Rare: 'Rara',
        Mythic: 'Mítica',
        Land: 'Tierra'
    }[rarity] || rarity;
}

function summarizeCollectorSlots(slots) {
    const totals = {};
    for (const slot of slots) {
        const key = slot.isRareOrMythic ? 'Rara/Mítica' : displayRarity(slot.rarity);
        totals[key] = (totals[key] || 0) + slot.quantity;
    }
    return Object.entries(totals)
        .map(([rarity, quantity]) => `${quantity} ${rarity}`)
        .join(', ');
}

function summarizeCollectorBoosterFunSlots(slots) {
    const rareMythic = slots
        .filter(slot => slot.isRareOrMythic)
        .reduce((sum, slot) => sum + slot.boosterFunQuantity, 0);
    const commonUncommon = slots
        .filter(slot => slot.rarity === 'Common' || slot.rarity === 'Uncommon')
        .reduce((sum, slot) => sum + slot.boosterFunQuantity, 0);
    return { rareMythic, commonUncommon, total: rareMythic + commonUncommon };
}

function hashString(value) {
    let hash = 2166136261;
    for (const char of String(value)) {
        hash ^= char.charCodeAt(0);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

function createSeededRandom(seedText) {
    let state = hashString(seedText) || 1;
    return () => {
        state = Math.imul(state ^ (state >>> 15), 1 | state);
        state ^= state + Math.imul(state ^ (state >>> 7), 61 | state);
        return ((state ^ (state >>> 14)) >>> 0) / 4294967296;
    };
}

function buildBoosterModel(boxType, mainPool, extrasPool, options = DEFAULTS) {
    const isCollector = boxType.toLowerCase().includes('collector');
    const boostersPerBox = isCollector ? options.collectorBoostersPerBox : options.playBoostersPerBox;
    const extraPool = extrasPool.all.length ? extrasPool : mainPool;
    const extraAvailable = extrasPool.all.length > 0;

    if (isCollector) {
        const collectorSlots = getCollectorSlotModel();
        const boosterExpectedValue = collectorSlots.reduce((sum, slot) => {
            if (slot.isRareOrMythic) {
                const mainValue = rareOrMythicExpectedValue(mainPool, options.mythicRateInRareSlot);
                const extraValue = rareOrMythicExpectedValue(extraPool, options.mythicRateInRareSlot);
                const boosterFunQuantity = extraAvailable ? slot.boosterFunQuantity : 0;
                const regularQuantity = slot.quantity - boosterFunQuantity;
                return sum + (regularQuantity * mainValue) + (boosterFunQuantity * extraValue);
            }

            const mainValue = rarityExpectedValue(mainPool, slot.rarity);
            const extraValue = rarityExpectedValue(extraPool, slot.rarity);
            const boosterFunQuantity = extraAvailable ? slot.boosterFunQuantity : 0;
            const regularQuantity = slot.quantity - boosterFunQuantity;
            return sum + (regularQuantity * mainValue) + (boosterFunQuantity * extraValue);
        }, 0);
        const rareMythicSlots = collectorSlots
            .filter(slot => slot.isRareOrMythic)
            .reduce((sum, slot) => sum + slot.quantity, 0);
        const boosterFunSlots = summarizeCollectorBoosterFunSlots(collectorSlots);
        const guaranteedSlots = summarizeCollectorSlots(collectorSlots);

        return {
            boxType,
            boostersPerBox,
            collectorSlots,
            collectorBoosterFunSlots: boosterFunSlots,
            boosterExpectedValue,
            boxExpectedValue: boosterExpectedValue * boostersPerBox,
            notes: [
                `Collector: ${guaranteedSlots} por sobre según documentación local de slots.`,
                `Booster Fun documentado: ${boosterFunSlots.total} slots por sobre (${boosterFunSlots.rareMythic} Rara/Mítica y ${boosterFunSlots.commonUncommon} Común/Infrecuente). Si hay extras, esos slots usan el pool de extras como aproximación.`,
                `Tratamientos premium exclusivos de baja frecuencia (~3% o menos) quedan como potencial manual salvo que exista un pool específico; no se suman como jackpot automático.`,
                `Slots Rara/Mítica garantizados: ${rareMythicSlots}.`
            ]
        };
    }

    const extraChance = extraAvailable ? options.extraPoolChanceInPlayWildcardSlot : 0;
    const wildcardMain = mainPool.avgAll || 0;
    const wildcardExtras = extraPool.avgAll || wildcardMain;
    const wildcard = mixedExpectedValue(wildcardMain, wildcardExtras, extraChance);
    const rareMythic = rareOrMythicExpectedValue(mainPool, options.mythicRateInRareSlot);
    const boosterExpectedValue =
        (7 * rarityExpectedValue(mainPool, 'Common')) +
        (3 * rarityExpectedValue(mainPool, 'Uncommon')) +
        rareMythic +
        rarityExpectedValue(mainPool, 'Land') +
        (2 * wildcard);

    return {
        boxType,
        boostersPerBox,
        boosterExpectedValue,
        boxExpectedValue: boosterExpectedValue * boostersPerBox,
        notes: [
            `Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.`,
            `Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con ${(extraChance * 100).toFixed(0)}% de probabilidad base.`
        ]
    };
}

function pickRandom(cards, random = Math.random) {
    if (!cards.length) return 0;
    return cards[Math.floor(random() * cards.length)].price;
}

function pickByRarity(pool, rarity, random = Math.random) {
    return pickRandom(pool.byRarity[rarity] || pool.all, random);
}

function pickRareOrMythic(pool, mythicRate, random = Math.random) {
    const useMythic = random() < mythicRate;
    if (useMythic && pool.byRarity.Mythic?.length) return pickByRarity(pool, 'Mythic', random);
    if (pool.byRarity.Rare?.length) return pickByRarity(pool, 'Rare', random);
    return pickRandom(pool.all, random);
}

function pickMixed(mainPool, extrasPool, extraChance, pickFn, random = Math.random) {
    const useExtras = extrasPool.all.length && random() < extraChance;
    return pickFn(useExtras ? extrasPool : mainPool);
}

function simulateBox(boxType, mainPool, extrasPool, boxPrice, options = DEFAULTS) {
    const isCollector = boxType.toLowerCase().includes('collector');
    const model = buildBoosterModel(boxType, mainPool, extrasPool, options);
    const runs = options.simulationRuns;
    const seedText = [
        boxType,
        mainPool.all[0]?.expansion || 'unknown',
        mainPool.all.length,
        extrasPool.all.length,
        boxPrice,
        runs
    ].join('|');
    const random = createSeededRandom(seedText);
    const totals = [];
    const hitThreshold = options.hitThreshold;
    let boxesWithHit = 0;
    let profitableBoxes = 0;

    for (let run = 0; run < runs; run++) {
        let total = 0;
        let hasHit = false;

        for (let booster = 0; booster < model.boostersPerBox; booster++) {
            const cardValues = [];
            if (isCollector) {
                for (const slot of model.collectorSlots || getCollectorSlotModel()) {
                    for (let i = 0; i < slot.quantity; i++) {
                        const useBoosterFunExtra = extrasPool.all.length && i < slot.boosterFunQuantity;
                        if (slot.isRareOrMythic) {
                            const value = useBoosterFunExtra
                                ? pickRareOrMythic(extrasPool, options.mythicRateInRareSlot, random)
                                : pickRareOrMythic(mainPool, options.mythicRateInRareSlot, random);
                            cardValues.push(value);
                        } else {
                            cardValues.push(pickByRarity(useBoosterFunExtra ? extrasPool : mainPool, slot.rarity, random));
                        }
                    }
                }
            } else {
                for (let i = 0; i < 7; i++) cardValues.push(pickByRarity(mainPool, 'Common', random));
                for (let i = 0; i < 3; i++) cardValues.push(pickByRarity(mainPool, 'Uncommon', random));
                cardValues.push(pickRareOrMythic(mainPool, options.mythicRateInRareSlot, random));
                cardValues.push(pickByRarity(mainPool, 'Land', random));
                const extraChance = extrasPool.all.length ? options.extraPoolChanceInPlayWildcardSlot : 0;
                for (let i = 0; i < 2; i++) cardValues.push(pickMixed(mainPool, extrasPool, extraChance, pool => pickRandom(pool.all, random), random));
            }

            if (cardValues.some(value => value >= hitThreshold)) hasHit = true;
            total += cardValues.reduce((sum, value) => sum + value, 0);
        }

        if (hasHit) boxesWithHit++;
        if (total >= boxPrice) profitableBoxes++;
        totals.push(total);
    }

    return {
        ...getStats(totals),
        probabilityBoxWithHit: boxesWithHit / runs,
        probabilityProfit: profitableBoxes / runs
    };
}

function formatEuro(value) {
    return `${value.toFixed(2)} €`;
}

function formatSignedEuro(value) {
    const sign = value > 0 ? '+' : '';
    return `${sign}${formatEuro(value)}`;
}

function formatPct(value) {
    return `${(value * 100).toFixed(1)}%`;
}

function summarizePool(pool) {
    return Object.entries(pool.byRarity)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([rarity, cards]) => `${rarity}: ${cards.length} cartas, media ${formatEuro(average(cards))}`)
        .join('; ');
}

function topCards(cards, limit = 3) {
    return [...cards]
        .sort((a, b) => b.price - a.price)
        .slice(0, limit);
}

function summarizeTopCards(cards) {
    if (!cards.length) return 'sin míticas extras excluidas.';
    return topCards(cards)
        .map(card => `${card.name} (${formatEuro(card.price)})`)
        .join('; ');
}

function poolRows(pool) {
    return Object.entries(pool.byRarity)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([rarity, cards]) => `| ${rarity} | ${cards.length} | ${formatEuro(average(cards))} |`);
}

function buildQuickRead(analysis) {
    const priceGap = analysis.model.boxExpectedValue - analysis.boxPrice;
    const priceGapPct = analysis.boxPrice > 0 ? Math.abs(priceGap / analysis.boxPrice) : 0;
    const priceDirection = priceGap >= 0
        ? `ofrece un margen esperado de ${formatSignedEuro(priceGap)} frente al precio medio`
        : `queda ${formatEuro(Math.abs(priceGap))} por debajo del precio medio`;
    const breakEvenText = priceGap >= 0
        ? `El punto de equilibrio está en ${formatEuro(analysis.breakEvenBoxPrice)}, así que el precio actual entra en zona positiva.`
        : `Para que la esperanza no sea negativa, la compra tendría que acercarse a ${formatEuro(analysis.breakEvenBoxPrice)} o menos (${formatPct(priceGapPct)} por debajo del precio actual).`;
    const medianGap = analysis.simulation.median - analysis.boxPrice;
    const medianText = medianGap >= 0
        ? `La caja mediana de la simulación supera el coste por ${formatSignedEuro(medianGap)}.`
        : `La caja mediana de la simulación se queda ${formatEuro(Math.abs(medianGap))} por debajo del coste.`;

    return `${analysis.verdict}: el valor esperado ${priceDirection}. ${breakEvenText} ${medianText} La simulación recupera o supera el precio en ${formatPct(analysis.simulation.probabilityProfit)} de las cajas.`;
}

function classifyRoi(roi) {
    if (roi >= 0.15) return 'Alta viabilidad';
    if (roi >= 0) return 'Viable con margen ajustado';
    if (roi >= -0.15) return 'Riesgo moderado';
    return 'No viable con precio actual';
}

function readDocumentation() {
    const play = JSON.parse(fs.readFileSync(path.join(DOCUMENTATION_DIR, 'play-booster-info.json'), 'utf8'));
    const collector = JSON.parse(fs.readFileSync(path.join(DOCUMENTATION_DIR, 'collector-booster-info.json'), 'utf8'));
    return { play, collector };
}

function analyzeBox(row, outputDir, options) {
    const expansion = row['Expansión'];
    const boxType = row['Tipo Caja'];
    const boxPrice = parseEuro(row['Precio Promedio (€)']);
    const mainFile = findMainCardsFile(outputDir, expansion);
    const extrasFile = findExtrasCardsFile(outputDir, expansion);

    if (!mainFile) {
        return {
            error: `No se encontró CSV principal de cartas para ${expansion}`,
            expansion,
            boxType,
            boxPrice
        };
    }

    const mainCards = loadCards(mainFile, 'principal');
    const extrasCards = loadCards(extrasFile, 'extras');
    const excludedExtraMythics = options.excludeExtraMythicsFromRoi
        ? extrasCards.filter(card => card.rarity === 'Mythic')
        : [];
    const extrasRoiCards = options.excludeExtraMythicsFromRoi
        ? extrasCards.filter(card => card.rarity !== 'Mythic')
        : extrasCards;
    const mainPool = makePool(mainCards);
    const extrasPool = makePool(extrasCards);
    const extrasRoiPool = makePool(extrasRoiCards);
    const model = buildBoosterModel(boxType, mainPool, extrasRoiPool, options);
    const simulation = simulateBox(boxType, mainPool, extrasRoiPool, boxPrice, options);
    const expectedProfit = model.boxExpectedValue - boxPrice;
    const roi = boxPrice > 0 ? expectedProfit / boxPrice : 0;
    const breakEvenBoxPrice = model.boxExpectedValue;

    return {
        expansion,
        boxType,
        boxPrice,
        offers: row['Ofertas Analizadas'],
        mainFile,
        extrasFile,
        mainPool,
        extrasPool,
        extrasRoiPool,
        excludedExtraMythics,
        model,
        simulation,
        expectedProfit,
        roi,
        breakEvenBoxPrice,
        verdict: classifyRoi(roi)
    };
}

function buildMarkdown(date, analyses, errors, options) {
    const docs = readDocumentation();
    const lines = [];
    lines.push(`# Viabilidad de cajas MTG - ${date}`);
    lines.push('');
    lines.push('## Supuestos de cálculo');
    lines.push('');
    lines.push(`- Play Booster Box: ${options.playBoostersPerBox} sobres por caja.`);
    lines.push(`- Collector Booster Box: ${options.collectorBoostersPerBox} sobres por caja.`);
    lines.push(`- Slot Rara/Mítica: ${(options.mythicRateInRareSlot * 100).toFixed(1)}% Mítica y ${(100 - (options.mythicRateInRareSlot * 100)).toFixed(1)}% Rara.`);
    lines.push(`- Slots 13 y 14 de Play Booster: comodines por rareza real observada en los CSV; si hay extras, cada slot usa extras con ${(options.extraPoolChanceInPlayWildcardSlot * 100).toFixed(0)}% de probabilidad base.`);
    lines.push('- Collector Booster: se lee la estructura de slots del JSON local; los slots Booster Fun documentados usan el pool de extras como aproximación cuando existe archivo de extras.');
    if (options.excludeExtraMythicsFromRoi) {
        lines.push('- Las míticas del pool de extras se excluyen del valor esperado, ROI, simulación de recuperación y precio de equilibrio. Se muestran sólo como posibles hits excepcionales porque su frecuencia real no está documentada en los datos locales.');
    }
    lines.push(`- Simulación Monte Carlo: ${options.simulationRuns.toLocaleString('es-ES')} cajas por tipo; hit = carta de ${formatEuro(options.hitThreshold)} o más.`);
    lines.push('- P10 y P90 son percentiles de la simulación: P10 es un escenario flojo donde el 10% de las cajas queda por debajo; P90 es un escenario fuerte donde el 90% queda por debajo y sólo el 10% queda por encima. El tramo P10-P90 resume el rango central del 80% de resultados simulados.');
    lines.push('');
    lines.push('> Nota: los JSON locales describen composición pero no colación exacta de comodines, extras, foil ni cartas serializadas. Por eso el ROI es conservador con las míticas extras y deja esos valores como información de suerte extrema.');
    lines.push('');
    lines.push('## Documentación local usada');
    lines.push('');
    lines.push(`- ${docs.play.tipo_sobre}: ${docs.play.total_cartas_jugables} cartas jugables, mínimo ${docs.play.resumen_probabilidades_sobre.minimo_rares_o_miticas} rara/mítica.`);
    lines.push(`- ${docs.collector.tipo_sobre}: ${docs.collector.total_cartas_jugables} cartas jugables, ${docs.collector.resumen_probabilidades_sobre.minimo_rares_o_miticas}-${docs.collector.resumen_probabilidades_sobre.maximo_rares_o_miticas} raras/míticas según la estructura documentada.`);
    lines.push('');
    lines.push('## Resumen ejecutivo');
    lines.push('');
    lines.push('| Expansión | Caja | Precio | Valor esperado | Ganancia/Pérdida | ROI | Prob. recuperación | Rango P10-P90 | Veredicto |');
    lines.push('|---|---:|---:|---:|---:|---:|---:|---:|---|');
    for (const analysis of analyses) {
        lines.push(`| ${analysis.expansion} | ${analysis.boxType} | ${formatEuro(analysis.boxPrice)} | ${formatEuro(analysis.model.boxExpectedValue)} | ${formatSignedEuro(analysis.expectedProfit)} | ${formatPct(analysis.roi)} | ${formatPct(analysis.simulation.probabilityProfit)} | ${formatEuro(analysis.simulation.p10)} - ${formatEuro(analysis.simulation.p90)} | ${analysis.verdict} |`);
    }
    lines.push('');
    lines.push('## Detalle por caja');
    lines.push('');

    for (const analysis of analyses) {
        const { simulation } = analysis;
        lines.push(`### ${analysis.expansion} - ${analysis.boxType}`);
        lines.push('');
        lines.push(`**Lectura rápida:** ${buildQuickRead(analysis)}`);
        lines.push('');
        lines.push('| Métrica | Resultado | Lectura |');
        lines.push('|---|---:|---|');
        lines.push(`| Precio medio de caja | ${formatEuro(analysis.boxPrice)} | Basado en ${analysis.offers} ofertas analizadas. |`);
        lines.push(`| Valor esperado por sobre | ${formatEuro(analysis.model.boosterExpectedValue)} | Media teórica por sobre con los pools incluidos en ROI. |`);
        lines.push(`| Valor esperado por caja | ${formatEuro(analysis.model.boxExpectedValue)} | Precio máximo razonable antes de entrar en esperanza negativa. |`);
        lines.push(`| Ganancia/Pérdida esperada | ${formatSignedEuro(analysis.expectedProfit)} | ${formatPct(analysis.roi)} de ROI esperado frente al precio medio. |`);
        lines.push(`| Prob. de recuperar precio | ${formatPct(simulation.probabilityProfit)} | Porcentaje de cajas simuladas que igualan o superan el coste. |`);
        lines.push(`| Prob. de abrir >= ${formatEuro(options.hitThreshold)} | ${formatPct(simulation.probabilityBoxWithHit)} | Mide frecuencia de hits, no rentabilidad total. |`);
        lines.push('');
        lines.push('**Distribución simulada**');
        lines.push('');
        lines.push('| Métrica | Valor | Qué significa |');
        lines.push('|---|---:|---|');
        lines.push(`| P10 | ${formatEuro(simulation.p10)} | Escenario flojo: 10% de cajas quedan por debajo de este valor. |`);
        lines.push(`| Mediana | ${formatEuro(simulation.median)} | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |`);
        lines.push(`| P90 | ${formatEuro(simulation.p90)} | Escenario fuerte: sólo 10% de cajas superan este valor. |`);
        lines.push(`| Desviación | ${formatEuro(simulation.stdev)} | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |`);
        lines.push('');
        lines.push('**Pools usados**');
        lines.push('');
        lines.push('| Pool principal | Cartas | Media |');
        lines.push('|---|---:|---:|');
        lines.push(...poolRows(analysis.mainPool));
        lines.push('');
        lines.push('| Pool extras incluido en ROI | Cartas | Media |');
        lines.push('|---|---:|---:|');
        if (analysis.extrasRoiPool.all.length) {
            lines.push(...poolRows(analysis.extrasRoiPool));
        } else {
            lines.push('| Sin extras | 0 | 0.00 € |');
        }
        lines.push('');
        if (analysis.excludedExtraMythics.length > 0) {
            lines.push('**Hits excepcionales fuera del ROI**');
            lines.push('');
            lines.push(`Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay ${analysis.excludedExtraMythics.length} cartas excluidas, con media ${formatEuro(average(analysis.excludedExtraMythics))} y máximo ${formatEuro(Math.max(...analysis.excludedExtraMythics.map(card => card.price)))}.`);
            lines.push('');
            lines.push(`Top informativo: ${summarizeTopCards(analysis.excludedExtraMythics)}.`);
        } else {
            lines.push('**Hits excepcionales fuera del ROI:** no hay míticas extras excluidas.');
        }
        lines.push('');
        lines.push('**Modelo y trazabilidad**');
        lines.push('');
        lines.push(`- Archivos usados: ${path.basename(analysis.mainFile)}${analysis.extrasFile ? `, ${path.basename(analysis.extrasFile)}` : ''}.`);
        for (const note of analysis.model.notes) lines.push(`- ${note}`);
        lines.push('');
    }

    if (errors.length) {
        lines.push('## Avisos');
        lines.push('');
        for (const error of errors) lines.push(`- ${error.error}`);
        lines.push('');
    }

    return `${lines.join('\n')}\n`;
}

async function generateBoxProfitability(date, customOptions = {}) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        throw new Error('La fecha debe tener formato yyyy-MM-dd.');
    }

    const options = { ...DEFAULTS, ...customOptions };
    const outputDir = path.join(ROOT_DIR, 'output', date);
    const boxesFile = path.join(outputDir, 'booster_boxes_summary.csv');
    const profitabilityDir = path.join(ROOT_DIR, 'profitability', date);

    if (!fs.existsSync(boxesFile)) {
        throw new Error(`No existe el archivo de cajas: ${boxesFile}`);
    }

    fs.mkdirSync(profitabilityDir, { recursive: true });

    const boxRows = readCsvFile(boxesFile);
    const analyses = [];
    const errors = [];

    for (const row of boxRows) {
        const analysis = analyzeBox(row, outputDir, options);
        if (analysis.error) {
            errors.push(analysis);
        } else {
            analyses.push(analysis);
        }
    }

    const csvRows = analyses.map(analysis => ({
        expansion: analysis.expansion,
        boxType: analysis.boxType,
        boxPrice: analysis.boxPrice.toFixed(2),
        offers: analysis.offers,
        expectedBoosterValue: analysis.model.boosterExpectedValue.toFixed(2),
        expectedBoxValue: analysis.model.boxExpectedValue.toFixed(2),
        expectedProfit: analysis.expectedProfit.toFixed(2),
        roi: (analysis.roi * 100).toFixed(2),
        median: analysis.simulation.median.toFixed(2),
        p10: analysis.simulation.p10.toFixed(2),
        p90: analysis.simulation.p90.toFixed(2),
        stdev: analysis.simulation.stdev.toFixed(2),
        hitProbability: (analysis.simulation.probabilityBoxWithHit * 100).toFixed(2),
        profitProbability: (analysis.simulation.probabilityProfit * 100).toFixed(2),
        breakEvenBoxPrice: analysis.breakEvenBoxPrice.toFixed(2),
        mainCards: analysis.mainPool.all.length,
        extraCards: analysis.extrasPool.all.length,
        extraCardsInRoi: analysis.extrasRoiPool.all.length,
        excludedExtraMythics: analysis.excludedExtraMythics.length,
        excludedExtraMythicAvg: average(analysis.excludedExtraMythics).toFixed(2),
        excludedExtraMythicMax: analysis.excludedExtraMythics.length
            ? Math.max(...analysis.excludedExtraMythics.map(card => card.price)).toFixed(2)
            : '0.00',
        topExcludedExtraMythics: summarizeTopCards(analysis.excludedExtraMythics),
        verdict: analysis.verdict
    }));

    const csvPath = path.join(profitabilityDir, 'box_profitability_summary.csv');
    const markdownPath = path.join(profitabilityDir, 'box_profitability_report.md');

    writeCsv(csvPath, csvRows, [
        { id: 'expansion', title: 'Expansión' },
        { id: 'boxType', title: 'Tipo Caja' },
        { id: 'boxPrice', title: 'Precio Caja (€)' },
        { id: 'offers', title: 'Ofertas Analizadas' },
        { id: 'expectedBoosterValue', title: 'Valor Esperado Sobre (€)' },
        { id: 'expectedBoxValue', title: 'Valor Esperado Caja (€)' },
        { id: 'expectedProfit', title: 'Ganancia/Pérdida Esperada (€)' },
        { id: 'roi', title: 'ROI Esperado (%)' },
        { id: 'median', title: 'Mediana Simulada (€)' },
        { id: 'p10', title: 'P10 Simulado (€)' },
        { id: 'p90', title: 'P90 Simulado (€)' },
        { id: 'stdev', title: 'Desviación Simulada (€)' },
        { id: 'hitProbability', title: 'Prob. >= 1 carta 5€+ (%)' },
        { id: 'profitProbability', title: 'Prob. Caja >= Precio (%)' },
        { id: 'breakEvenBoxPrice', title: 'Precio Caja Equilibrio (€)' },
        { id: 'mainCards', title: 'Cartas Pool Principal' },
        { id: 'extraCards', title: 'Cartas Pool Extras' },
        { id: 'extraCardsInRoi', title: 'Cartas Extras Usadas ROI' },
        { id: 'excludedExtraMythics', title: 'Míticas Extras Excluidas ROI' },
        { id: 'excludedExtraMythicAvg', title: 'Media Míticas Extras Excluidas (€)' },
        { id: 'excludedExtraMythicMax', title: 'Máximo Míticas Extras Excluidas (€)' },
        { id: 'topExcludedExtraMythics', title: 'Top Hits Míticas Extras Informativos' },
        { id: 'verdict', title: 'Veredicto' }
    ]);

    fs.writeFileSync(markdownPath, buildMarkdown(date, analyses, errors, options), 'utf8');

    return {
        profitabilityDir,
        csvPath,
        markdownPath,
        analysesCount: analyses.length,
        errors
    };
}

module.exports = {
    generateBoxProfitability
};
