# Viabilidad de cajas MTG - 2026-05-06

## Supuestos de cálculo

- Play Booster Box: 30 sobres por caja.
- Collector Booster Box: 12 sobres por caja.
- Slot Rara/Mítica: 13.5% Mítica y 86.5% Rara.
- Slots 13 y 14 de Play Booster: comodines por rareza real observada en los CSV; si hay extras, cada slot usa extras con 25% de probabilidad base.
- Collector Booster: los tratamientos especiales se aproximan mezclando extras con 35% de peso cuando existe archivo de extras.
- Las míticas del pool de extras se excluyen del valor esperado, ROI, simulación de recuperación y precio de equilibrio. Se muestran sólo como posibles hits excepcionales porque su frecuencia real no está documentada en los datos locales.
- Simulación Monte Carlo: 25.000 cajas por tipo; hit = carta de 5.00 € o más.

> Nota: los JSON locales describen composición pero no colación exacta de comodines, extras, foil ni cartas serializadas. Por eso el ROI es conservador con las míticas extras y deja esos valores como información de suerte extrema.

## Documentación local usada

- Play Booster: 14 cartas jugables, mínimo 1 rara/mítica.
- Collector Booster: 15 cartas jugables, 5 raras/míticas garantizadas.

## Resumen ejecutivo

| Expansión | Caja | Precio | Valor esperado | Ganancia/Pérdida | ROI | Veredicto |
|---|---:|---:|---:|---:|---:|---|
| Secretos de Strixhaven | Play Booster Box | 121.81 € | 66.98 € | -54.83 € | -45.0% | No viable con precio actual |
| Secretos de Strixhaven | Collector Booster Box | 334.24 € | 87.82 € | -246.42 € | -73.7% | No viable con precio actual |
| Teenage Mutant Ninja Turtles | Play Booster Box | 75.44 € | 50.77 € | -24.67 € | -32.7% | No viable con precio actual |
| Teenage Mutant Ninja Turtles | Collector Booster Box | 284.22 € | 46.64 € | -237.58 € | -83.6% | No viable con precio actual |
| Lorwyn eclipsado | Play Booster Box | 116.59 € | 82.88 € | -33.71 € | -28.9% | No viable con precio actual |
| Marvel's Spider-Man | Play Booster Box | 81.54 € | 424.25 € | 342.71 € | 420.3% | Alta viabilidad |
| Marvel's Spider-Man | Collector Booster Box | 291.57 € | 1117.78 € | 826.21 € | 283.4% | Alta viabilidad |
| El Confín de la Eternidad | Play Booster Box | 156.04 € | 131.73 € | -24.31 € | -15.6% | No viable con precio actual |
| El Confín de la Eternidad | Collector Booster Box | 447.46 € | 227.54 € | -219.92 € | -49.1% | No viable con precio actual |
| FINAL FANTASY | Play Booster Box | 165.44 € | 91.39 € | -74.05 € | -44.8% | No viable con precio actual |
| FINAL FANTASY | Collector Booster Box | 820.82 € | 91.17 € | -729.65 € | -88.9% | No viable con precio actual |
| Aetherdrift | Play Booster Box | 89.54 € | 59.94 € | -29.60 € | -33.1% | No viable con precio actual |
| Aetherdrift | Collector Booster Box | 201.04 € | 60.29 € | -140.75 € | -70.0% | No viable con precio actual |
| Innistrad remasterizada | Play Booster Box | 172.60 € | 68.71 € | -103.89 € | -60.2% | No viable con precio actual |
| Innistrad remasterizada | Collector Booster Box | 285.24 € | 67.33 € | -217.91 € | -76.4% | No viable con precio actual |
| Magic The Gathering Avatar The Last Airbender | Play Booster Box | 112.85 € | 378.12 € | 265.27 € | 235.1% | Alta viabilidad |
| Magic The Gathering Avatar The Last Airbender | Collector Booster Box | 298.73 € | 944.85 € | 646.12 € | 216.3% | Alta viabilidad |

## Detalle por caja

### Secretos de Strixhaven - Play Booster Box

- Precio medio de caja: 121.81 € (14 ofertas analizadas).
- Valor esperado por sobre: 2.23 €.
- Valor esperado por caja: 66.98 €.
- Ganancia/pérdida media por caja: -54.83 € (-45.0% ROI).
- Simulación: mediana 65.74 €, P10 47.96 €, P90 87.64 €, desviación 15.59 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 0.2%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 86.0%.
- Precio máximo de compra para esperanza no negativa: 66.98 €.
- Pool principal: Common: 86 cartas, media 0.02 €; Land: 15 cartas, media 0.03 €; Mythic: 20 cartas, media 4.24 €; Rare: 60 cartas, media 0.35 €; Uncommon: 100 cartas, media 0.05 €.
- Pool extras usado en ROI: Rare: 60 cartas, media 0.86 €
- Míticas extras excluidas del ROI: 21 cartas, media 174.04 €, máximo 3500.00 €.
- Hits excepcionales informativos: Emérito de la ideación // Recuerdo ancestral (V.1) (3500.00 €); Emérito de la ideación // Recuerdo ancestral (V.2) (20.88 €); Emérita de la miseria // Tutor demoníaco (19.00 €).
- Archivos: secretos_de_strixhaven_cards.csv, secretos_de_strixhaven__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Secretos de Strixhaven - Collector Booster Box

- Precio medio de caja: 334.24 € (20 ofertas analizadas).
- Valor esperado por sobre: 7.32 €.
- Valor esperado por caja: 87.82 €.
- Ganancia/pérdida media por caja: -246.42 € (-73.7% ROI).
- Simulación: mediana 86.87 €, P10 67.72 €, P90 109.15 €, desviación 16.21 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 0.0%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 95.4%.
- Precio máximo de compra para esperanza no negativa: 87.82 €.
- Pool principal: Common: 86 cartas, media 0.02 €; Land: 15 cartas, media 0.03 €; Mythic: 20 cartas, media 4.24 €; Rare: 60 cartas, media 0.35 €; Uncommon: 100 cartas, media 0.05 €.
- Pool extras usado en ROI: Rare: 60 cartas, media 0.86 €
- Míticas extras excluidas del ROI: 21 cartas, media 174.04 €, máximo 3500.00 €.
- Hits excepcionales informativos: Emérito de la ideación // Recuerdo ancestral (V.1) (3500.00 €); Emérito de la ideación // Recuerdo ancestral (V.2) (20.88 €); Emérita de la miseria // Tutor demoníaco (19.00 €).
- Archivos: secretos_de_strixhaven_cards.csv, secretos_de_strixhaven__extras_cards.csv.
- Collector: 5 Rara/Mítica, 4 Infrecuente, 5 Común y 1 Tierra por sobre según documentación local.
- Los tratamientos especiales se modelan mezclando pool principal y extras con 35% de peso de extras cuando existe archivo de extras.

### Teenage Mutant Ninja Turtles - Play Booster Box

- Precio medio de caja: 75.44 € (20 ofertas analizadas).
- Valor esperado por sobre: 1.69 €.
- Valor esperado por caja: 50.77 €.
- Ganancia/pérdida media por caja: -24.67 € (-32.7% ROI).
- Simulación: mediana 48.74 €, P10 32.49 €, P90 71.75 €, desviación 15.63 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 7.2%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 69.1%.
- Precio máximo de compra para esperanza no negativa: 50.77 €.
- Pool principal: Common: 67 cartas, media 0.02 €; Land: 5 cartas, media 0.02 €; Mythic: 15 cartas, media 2.80 €; Rare: 53 cartas, media 0.37 €; Uncommon: 55 cartas, media 0.02 €.
- Pool extras usado en ROI: Common: 2 cartas, media 0.02 €; Land: 20 cartas, media 0.33 €; Rare: 52 cartas, media 0.81 €; Uncommon: 13 cartas, media 0.02 €
- Míticas extras excluidas del ROI: 37 cartas, media 471.36 €, máximo 5900.00 €.
- Hits excepcionales informativos: Donatello, mecánico mutante (V.2) (5900.00 €); Michelangelo, improvisador (V.2) (5900.00 €); Leonardo, samurái del sumidero (V.2) (2400.00 €).
- Archivos: teenage_mutant_ninja_turtles_cards.csv, teenage_mutant_ninja_turtles__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Teenage Mutant Ninja Turtles - Collector Booster Box

- Precio medio de caja: 284.22 € (20 ofertas analizadas).
- Valor esperado por sobre: 3.89 €.
- Valor esperado por caja: 46.64 €.
- Ganancia/pérdida media por caja: -237.58 € (-83.6% ROI).
- Simulación: mediana 44.72 €, P10 30.65 €, P90 65.24 €, desviación 13.68 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 0.0%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 67.5%.
- Precio máximo de compra para esperanza no negativa: 46.64 €.
- Pool principal: Common: 67 cartas, media 0.02 €; Land: 5 cartas, media 0.02 €; Mythic: 15 cartas, media 2.80 €; Rare: 53 cartas, media 0.37 €; Uncommon: 55 cartas, media 0.02 €.
- Pool extras usado en ROI: Common: 2 cartas, media 0.02 €; Land: 20 cartas, media 0.33 €; Rare: 52 cartas, media 0.81 €; Uncommon: 13 cartas, media 0.02 €
- Míticas extras excluidas del ROI: 37 cartas, media 471.36 €, máximo 5900.00 €.
- Hits excepcionales informativos: Donatello, mecánico mutante (V.2) (5900.00 €); Michelangelo, improvisador (V.2) (5900.00 €); Leonardo, samurái del sumidero (V.2) (2400.00 €).
- Archivos: teenage_mutant_ninja_turtles_cards.csv, teenage_mutant_ninja_turtles__extras_cards.csv.
- Collector: 5 Rara/Mítica, 4 Infrecuente, 5 Común y 1 Tierra por sobre según documentación local.
- Los tratamientos especiales se modelan mezclando pool principal y extras con 35% de peso de extras cuando existe archivo de extras.

### Lorwyn eclipsado - Play Booster Box

- Precio medio de caja: 116.59 € (20 ofertas analizadas).
- Valor esperado por sobre: 2.76 €.
- Valor esperado por caja: 82.88 €.
- Ganancia/pérdida media por caja: -33.71 € (-28.9% ROI).
- Simulación: mediana 81.14 €, P10 54.00 €, P90 113.72 €, desviación 23.43 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 8.3%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 99.9%.
- Precio máximo de compra para esperanza no negativa: 82.88 €.
- Pool principal: Common: 81 cartas, media 0.02 €; Land: 15 cartas, media 0.02 €; Mythic: 22 cartas, media 3.40 €; Rare: 65 cartas, media 0.85 €; Uncommon: 100 cartas, media 0.02 €.
- Pool extras usado en ROI: Rare: 65 cartas, media 1.47 €; Uncommon: 10 cartas, media 0.02 €
- Míticas extras excluidas del ROI: 43 cartas, media 90.96 €, máximo 2999.99 €.
- Hits excepcionales informativos: Portador de floramargas (V.2) (2999.99 €); Cuidadora de las flores (V.3) (234.99 €); Sombra de la luna (V.3) (120.00 €).
- Archivos: lorwyn_eclipsado_cards.csv, lorwyn_eclipsado__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Marvel's Spider-Man - Play Booster Box

- Precio medio de caja: 81.54 € (20 ofertas analizadas).
- Valor esperado por sobre: 14.14 €.
- Valor esperado por caja: 424.25 €.
- Ganancia/pérdida media por caja: 342.71 € (420.3% ROI).
- Simulación: mediana 372.31 €, P10 43.82 €, P90 796.15 €, desviación 287.74 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 83.4%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 95.8%.
- Precio máximo de compra para esperanza no negativa: 424.25 €.
- Pool principal: Common: 65 cartas, media 0.02 €; Land: 10 cartas, media 0.02 €; Mythic: 15 cartas, media 3.68 €; Rare: 53 cartas, media 0.28 €; Uncommon: 55 cartas, media 0.02 €.
- Pool extras usado en ROI: Rare: 61 cartas, media 26.50 €; Uncommon: 3 cartas, media 0.02 €
- Míticas extras excluidas del ROI: 21 cartas, media 1729.26 €, máximo 35000.00 €.
- Hits excepcionales informativos: La Gema del Alma (V.1) (35000.00 €); La Gema del Alma (V.2) (1170.00 €); Eddie Brock // Venom, protector letal (V.2) (40.00 €).
- Archivos: marvel_s_spider_man_cards.csv, marvel_s_spider_man__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Marvel's Spider-Man - Collector Booster Box

- Precio medio de caja: 291.57 € (20 ofertas analizadas).
- Valor esperado por sobre: 93.15 €.
- Valor esperado por caja: 1117.78 €.
- Ganancia/pérdida media por caja: 826.21 € (283.4% ROI).
- Simulación: mediana 1087.29 €, P10 498.42 €, P90 1764.03 €, desviación 487.68 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 96.5%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 99.9%.
- Precio máximo de compra para esperanza no negativa: 1117.78 €.
- Pool principal: Common: 65 cartas, media 0.02 €; Land: 10 cartas, media 0.02 €; Mythic: 15 cartas, media 3.68 €; Rare: 53 cartas, media 0.28 €; Uncommon: 55 cartas, media 0.02 €.
- Pool extras usado en ROI: Rare: 61 cartas, media 26.50 €; Uncommon: 3 cartas, media 0.02 €
- Míticas extras excluidas del ROI: 21 cartas, media 1729.26 €, máximo 35000.00 €.
- Hits excepcionales informativos: La Gema del Alma (V.1) (35000.00 €); La Gema del Alma (V.2) (1170.00 €); Eddie Brock // Venom, protector letal (V.2) (40.00 €).
- Archivos: marvel_s_spider_man_cards.csv, marvel_s_spider_man__extras_cards.csv.
- Collector: 5 Rara/Mítica, 4 Infrecuente, 5 Común y 1 Tierra por sobre según documentación local.
- Los tratamientos especiales se modelan mezclando pool principal y extras con 35% de peso de extras cuando existe archivo de extras.

### El Confín de la Eternidad - Play Booster Box

- Precio medio de caja: 156.04 € (20 ofertas analizadas).
- Valor esperado por sobre: 4.39 €.
- Valor esperado por caja: 131.73 €.
- Ganancia/pérdida media por caja: -24.31 € (-15.6% ROI).
- Simulación: mediana 128.24 €, P10 83.08 €, P90 183.72 €, desviación 39.56 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 24.9%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 100.0%.
- Precio máximo de compra para esperanza no negativa: 131.73 €.
- Pool principal: Common: 81 cartas, media 0.02 €; Land: 15 cartas, media 0.08 €; Mythic: 20 cartas, media 6.04 €; Rare: 60 cartas, media 1.09 €; Uncommon: 100 cartas, media 0.02 €.
- Pool extras usado en ROI: Land: 5 cartas, media 1.64 €; Rare: 66 cartas, media 2.71 €
- Míticas extras excluidas del ROI: 45 cartas, media 39.68 €, máximo 960.00 €.
- Hits excepcionales informativos: Sothera, el supervacío (V.2) (960.00 €); Escultista de arrastres glaciares (V.3) (134.99 €); Solgénito eminente (V.3) (85.99 €).
- Archivos: el_conf_n_de_la_eternidad_cards.csv, el_conf_n_de_la_eternidad__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### El Confín de la Eternidad - Collector Booster Box

- Precio medio de caja: 447.46 € (20 ofertas analizadas).
- Valor esperado por sobre: 18.96 €.
- Valor esperado por caja: 227.54 €.
- Ganancia/pérdida media por caja: -219.92 € (-49.1% ROI).
- Simulación: mediana 224.95 €, P10 164.99 €, P90 292.85 €, desviación 49.93 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 0.0%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 100.0%.
- Precio máximo de compra para esperanza no negativa: 227.54 €.
- Pool principal: Common: 81 cartas, media 0.02 €; Land: 15 cartas, media 0.08 €; Mythic: 20 cartas, media 6.04 €; Rare: 60 cartas, media 1.09 €; Uncommon: 100 cartas, media 0.02 €.
- Pool extras usado en ROI: Land: 5 cartas, media 1.64 €; Rare: 66 cartas, media 2.71 €
- Míticas extras excluidas del ROI: 45 cartas, media 39.68 €, máximo 960.00 €.
- Hits excepcionales informativos: Sothera, el supervacío (V.2) (960.00 €); Escultista de arrastres glaciares (V.3) (134.99 €); Solgénito eminente (V.3) (85.99 €).
- Archivos: el_conf_n_de_la_eternidad_cards.csv, el_conf_n_de_la_eternidad__extras_cards.csv.
- Collector: 5 Rara/Mítica, 4 Infrecuente, 5 Común y 1 Tierra por sobre según documentación local.
- Los tratamientos especiales se modelan mezclando pool principal y extras con 35% de peso de extras cuando existe archivo de extras.

### FINAL FANTASY - Play Booster Box

- Precio medio de caja: 165.44 € (20 ofertas analizadas).
- Valor esperado por sobre: 3.05 €.
- Valor esperado por caja: 91.39 €.
- Ganancia/pérdida media por caja: -74.05 € (-44.8% ROI).
- Simulación: mediana 88.98 €, P10 56.31 €, P90 130.71 €, desviación 28.95 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 1.3%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 97.0%.
- Precio máximo de compra para esperanza no negativa: 91.39 €.
- Pool principal: Common: 76 cartas, media 0.02 €; Land: 26 cartas, media 0.02 €; Mythic: 20 cartas, media 7.73 €; Rare: 74 cartas, media 0.28 €; Uncommon: 104 cartas, media 0.06 €.
- Pool extras usado en ROI: Common: 3 cartas, media 0.02 €; Rare: 111 cartas, media 1.27 €; Uncommon: 70 cartas, media 0.66 €
- Míticas extras excluidas del ROI: 36 cartas, media 16.52 €, máximo 43.30 €.
- Hits excepcionales informativos: Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel (V.2) (43.30 €); Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel (V.1) (40.50 €); Vivi Ornitier (V.1) (40.00 €).
- Archivos: final_fantasy_cards.csv, magic_the_gathering_final_fantasy_extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### FINAL FANTASY - Collector Booster Box

- Precio medio de caja: 820.82 € (6 ofertas analizadas).
- Valor esperado por sobre: 7.60 €.
- Valor esperado por caja: 91.17 €.
- Ganancia/pérdida media por caja: -729.65 € (-88.9% ROI).
- Simulación: mediana 88.38 €, P10 60.60 €, P90 124.83 €, desviación 25.15 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 0.0%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 94.0%.
- Precio máximo de compra para esperanza no negativa: 91.17 €.
- Pool principal: Common: 76 cartas, media 0.02 €; Land: 26 cartas, media 0.02 €; Mythic: 20 cartas, media 7.73 €; Rare: 74 cartas, media 0.28 €; Uncommon: 104 cartas, media 0.06 €.
- Pool extras usado en ROI: Common: 3 cartas, media 0.02 €; Rare: 111 cartas, media 1.27 €; Uncommon: 70 cartas, media 0.66 €
- Míticas extras excluidas del ROI: 36 cartas, media 16.52 €, máximo 43.30 €.
- Hits excepcionales informativos: Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel (V.2) (43.30 €); Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel (V.1) (40.50 €); Vivi Ornitier (V.1) (40.00 €).
- Archivos: final_fantasy_cards.csv, magic_the_gathering_final_fantasy_extras_cards.csv.
- Collector: 5 Rara/Mítica, 4 Infrecuente, 5 Común y 1 Tierra por sobre según documentación local.
- Los tratamientos especiales se modelan mezclando pool principal y extras con 35% de peso de extras cuando existe archivo de extras.

### Aetherdrift - Play Booster Box

- Precio medio de caja: 89.54 € (20 ofertas analizadas).
- Valor esperado por sobre: 2.00 €.
- Valor esperado por caja: 59.94 €.
- Ganancia/pérdida media por caja: -29.60 € (-33.1% ROI).
- Simulación: mediana 58.33 €, P10 35.87 €, P90 85.89 €, desviación 19.65 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 7.6%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 98.6%.
- Precio máximo de compra para esperanza no negativa: 59.94 €.
- Pool principal: Common: 91 cartas, media 0.02 €; Land: 20 cartas, media 0.02 €; Mythic: 20 cartas, media 1.40 €; Rare: 60 cartas, media 0.85 €; Uncommon: 100 cartas, media 0.04 €.
- Pool extras usado en ROI: Common: 9 cartas, media 0.02 €; Rare: 60 cartas, media 1.01 €; Uncommon: 17 cartas, media 0.02 €
- Míticas extras excluidas del ROI: 39 cartas, media 47.97 €, máximo 1600.00 €.
- Hits excepcionales informativos: La Eterchispa (1600.00 €); Loto brillante (V.3) (50.00 €); Chandra, cazadora de la chispa (V.2) (47.00 €).
- Archivos: aetherdrift_cards.csv, aetherdrift__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Aetherdrift - Collector Booster Box

- Precio medio de caja: 201.04 € (20 ofertas analizadas).
- Valor esperado por sobre: 5.02 €.
- Valor esperado por caja: 60.29 €.
- Ganancia/pérdida media por caja: -140.75 € (-70.0% ROI).
- Simulación: mediana 58.64 €, P10 34.48 €, P90 87.90 €, desviación 20.89 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 0.0%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 99.3%.
- Precio máximo de compra para esperanza no negativa: 60.29 €.
- Pool principal: Common: 91 cartas, media 0.02 €; Land: 20 cartas, media 0.02 €; Mythic: 20 cartas, media 1.40 €; Rare: 60 cartas, media 0.85 €; Uncommon: 100 cartas, media 0.04 €.
- Pool extras usado en ROI: Common: 9 cartas, media 0.02 €; Rare: 60 cartas, media 1.01 €; Uncommon: 17 cartas, media 0.02 €
- Míticas extras excluidas del ROI: 39 cartas, media 47.97 €, máximo 1600.00 €.
- Hits excepcionales informativos: La Eterchispa (1600.00 €); Loto brillante (V.3) (50.00 €); Chandra, cazadora de la chispa (V.2) (47.00 €).
- Archivos: aetherdrift_cards.csv, aetherdrift__extras_cards.csv.
- Collector: 5 Rara/Mítica, 4 Infrecuente, 5 Común y 1 Tierra por sobre según documentación local.
- Los tratamientos especiales se modelan mezclando pool principal y extras con 35% de peso de extras cuando existe archivo de extras.

### Innistrad remasterizada - Play Booster Box

- Precio medio de caja: 172.60 € (20 ofertas analizadas).
- Valor esperado por sobre: 2.29 €.
- Valor esperado por caja: 68.71 €.
- Ganancia/pérdida media por caja: -103.89 € (-60.2% ROI).
- Simulación: mediana 66.68 €, P10 45.35 €, P90 94.59 €, desviación 19.37 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 0.0%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 77.5%.
- Precio máximo de compra para esperanza no negativa: 68.71 €.
- Pool principal: Common: 88 cartas, media 0.02 €; Land: 10 cartas, media 0.02 €; Mythic: 23 cartas, media 3.94 €; Rare: 72 cartas, media 0.72 €; Uncommon: 104 cartas, media 0.03 €.
- Pool extras usado en ROI: Common: 39 cartas, media 0.05 €; Rare: 44 cartas, media 0.86 €; Uncommon: 80 cartas, media 0.08 €
- Míticas extras excluidas del ROI: 31 cartas, media 72.84 €, máximo 1999.99 €.
- Hits excepcionales informativos: Edgar Markov (V.3) (1999.99 €); Avacyn, ángel de la esperanza (V.2) (24.14 €); Emrakul, el Final Prometido (V.2) (22.00 €).
- Archivos: innistrad_remasterizada_cards.csv, innistrad_remastered_extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Innistrad remasterizada - Collector Booster Box

- Precio medio de caja: 285.24 € (20 ofertas analizadas).
- Valor esperado por sobre: 5.61 €.
- Valor esperado por caja: 67.33 €.
- Ganancia/pérdida media por caja: -217.91 € (-76.4% ROI).
- Simulación: mediana 65.51 €, P10 46.60 €, P90 90.28 €, desviación 17.26 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 0.0%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 84.6%.
- Precio máximo de compra para esperanza no negativa: 67.33 €.
- Pool principal: Common: 88 cartas, media 0.02 €; Land: 10 cartas, media 0.02 €; Mythic: 23 cartas, media 3.94 €; Rare: 72 cartas, media 0.72 €; Uncommon: 104 cartas, media 0.03 €.
- Pool extras usado en ROI: Common: 39 cartas, media 0.05 €; Rare: 44 cartas, media 0.86 €; Uncommon: 80 cartas, media 0.08 €
- Míticas extras excluidas del ROI: 31 cartas, media 72.84 €, máximo 1999.99 €.
- Hits excepcionales informativos: Edgar Markov (V.3) (1999.99 €); Avacyn, ángel de la esperanza (V.2) (24.14 €); Emrakul, el Final Prometido (V.2) (22.00 €).
- Archivos: innistrad_remasterizada_cards.csv, innistrad_remastered_extras_cards.csv.
- Collector: 5 Rara/Mítica, 4 Infrecuente, 5 Común y 1 Tierra por sobre según documentación local.
- Los tratamientos especiales se modelan mezclando pool principal y extras con 35% de peso de extras cuando existe archivo de extras.

### Magic The Gathering Avatar The Last Airbender - Play Booster Box

- Precio medio de caja: 112.85 € (20 ofertas analizadas).
- Valor esperado por sobre: 12.60 €.
- Valor esperado por caja: 378.12 €.
- Ganancia/pérdida media por caja: 265.27 € (235.1% ROI).
- Simulación: mediana 329.27 €, P10 57.75 €, P90 851.78 €, desviación 328.75 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 66.6%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 98.7%.
- Precio máximo de compra para esperanza no negativa: 378.12 €.
- Pool principal: Common: 91 cartas, media 0.02 €; Land: 15 cartas, media 0.03 €; Mythic: 20 cartas, media 6.86 €; Rare: 60 cartas, media 0.31 €; Uncommon: 110 cartas, media 0.02 €.
- Pool extras usado en ROI: Rare: 68 cartas, media 21.94 €; Uncommon: 4 cartas, media 0.02 €
- Míticas extras excluidas del ROI: 24 cartas, media 136.04 €, máximo 3000.00 €.
- Hits excepcionales informativos: Avatar Aang // Aang, maestro de los elementos (V.2) (3000.00 €); Wan Shi Tong, bibliotecario (57.99 €); Cría de tejón topo (54.00 €).
- Archivos: magic_the_gathering_avatar_the_last_airbender_cards.csv, avatar__the_last_airbender__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Magic The Gathering Avatar The Last Airbender - Collector Booster Box

- Precio medio de caja: 298.73 € (20 ofertas analizadas).
- Valor esperado por sobre: 78.74 €.
- Valor esperado por caja: 944.85 €.
- Ganancia/pérdida media por caja: 646.12 € (216.3% ROI).
- Simulación: mediana 888.33 €, P10 328.83 €, P90 1700.99 €, desviación 560.40 €.
- Probabilidad simulada de recuperar o superar el precio de compra: 91.3%.
- Probabilidad de abrir al menos una carta >= 5.00 €: 99.9%.
- Precio máximo de compra para esperanza no negativa: 944.85 €.
- Pool principal: Common: 91 cartas, media 0.02 €; Land: 15 cartas, media 0.03 €; Mythic: 20 cartas, media 6.86 €; Rare: 60 cartas, media 0.31 €; Uncommon: 110 cartas, media 0.02 €.
- Pool extras usado en ROI: Rare: 68 cartas, media 21.94 €; Uncommon: 4 cartas, media 0.02 €
- Míticas extras excluidas del ROI: 24 cartas, media 136.04 €, máximo 3000.00 €.
- Hits excepcionales informativos: Avatar Aang // Aang, maestro de los elementos (V.2) (3000.00 €); Wan Shi Tong, bibliotecario (57.99 €); Cría de tejón topo (54.00 €).
- Archivos: magic_the_gathering_avatar_the_last_airbender_cards.csv, avatar__the_last_airbender__extras_cards.csv.
- Collector: 5 Rara/Mítica, 4 Infrecuente, 5 Común y 1 Tierra por sobre según documentación local.
- Los tratamientos especiales se modelan mezclando pool principal y extras con 35% de peso de extras cuando existe archivo de extras.

