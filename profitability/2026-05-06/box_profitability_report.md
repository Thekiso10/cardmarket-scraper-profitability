# Viabilidad de cajas MTG - 2026-05-06

## Supuestos de cálculo

- Play Booster Box: 30 sobres por caja.
- Collector Booster Box: 12 sobres por caja.
- Slot Rara/Mítica: 13.5% Mítica y 86.5% Rara.
- Slots 13 y 14 de Play Booster: comodines por rareza real observada en los CSV; si hay extras, cada slot usa extras con 25% de probabilidad base.
- Collector Booster: se lee la estructura de slots del JSON local; los slots Booster Fun documentados usan el pool de extras como aproximación cuando existe archivo de extras.
- Las míticas del pool de extras se excluyen del valor esperado, ROI, simulación de recuperación y precio de equilibrio. Se muestran sólo como posibles hits excepcionales porque su frecuencia real no está documentada en los datos locales.
- Simulación Monte Carlo: 25.000 cajas por tipo; hit = carta de 5.00 € o más.
- P10 y P90 son percentiles de la simulación: P10 es un escenario flojo donde el 10% de las cajas queda por debajo; P90 es un escenario fuerte donde el 90% queda por debajo y sólo el 10% queda por encima. El tramo P10-P90 resume el rango central del 80% de resultados simulados.

> Nota: los JSON locales describen composición pero no colación exacta de comodines, extras, foil ni cartas serializadas. Por eso el ROI es conservador con las míticas extras y deja esos valores como información de suerte extrema.

## Documentación local usada

- Play Booster: 14 cartas jugables, mínimo 1 rara/mítica.
- Collector Booster: 15 cartas jugables, 5-6 raras/míticas según la estructura documentada.

## Resumen ejecutivo

| Expansión | Caja | Precio | Valor esperado | Ganancia/Pérdida | ROI | Prob. recuperación | Rango P10-P90 | Veredicto |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| Secretos de Strixhaven | Play Booster Box | 121.81 € | 66.98 € | -54.83 € | -45.0% | 0.3% | 48.30 € - 88.32 € | No viable con precio actual |
| Secretos de Strixhaven | Collector Booster Box | 334.24 € | 65.91 € | -268.33 € | -80.3% | 0.0% | 51.98 € - 79.96 € | No viable con precio actual |
| Teenage Mutant Ninja Turtles | Play Booster Box | 75.44 € | 50.77 € | -24.67 € | -32.7% | 6.4% | 32.05 € - 71.20 € | No viable con precio actual |
| Teenage Mutant Ninja Turtles | Collector Booster Box | 284.22 € | 51.15 € | -233.07 € | -82.0% | 0.0% | 40.99 € - 62.65 € | No viable con precio actual |
| Lorwyn eclipsado | Play Booster Box | 116.59 € | 82.88 € | -33.71 € | -28.9% | 7.7% | 53.18 € - 112.87 € | No viable con precio actual |
| Marvel's Spider-Man | Play Booster Box | 81.54 € | 424.25 € | +342.71 € | 420.3% | 82.7% | 40.84 € - 775.32 € | Alta viabilidad |
| Marvel's Spider-Man | Collector Booster Box | 291.57 € | 1895.18 € | +1603.61 € | 550.0% | 99.8% | 1067.41 € - 2657.07 € | Alta viabilidad |
| El Confín de la Eternidad | Play Booster Box | 156.04 € | 131.73 € | -24.31 € | -15.6% | 26.1% | 84.33 € - 183.59 € | No viable con precio actual |
| El Confín de la Eternidad | Collector Booster Box | 447.46 € | 197.38 € | -250.08 € | -55.9% | 0.0% | 139.39 € - 254.23 € | No viable con precio actual |
| FINAL FANTASY | Play Booster Box | 165.44 € | 91.39 € | -74.05 € | -44.8% | 1.3% | 54.68 € - 128.98 € | No viable con precio actual |
| FINAL FANTASY | Collector Booster Box | 820.82 € | 80.55 € | -740.27 € | -90.2% | 0.0% | 69.07 € - 92.83 € | No viable con precio actual |
| Aetherdrift | Play Booster Box | 89.54 € | 59.94 € | -29.60 € | -33.1% | 7.1% | 35.26 € - 85.09 € | No viable con precio actual |
| Aetherdrift | Collector Booster Box | 201.04 € | 64.09 € | -136.95 € | -68.1% | 0.0% | 35.58 € - 92.02 € | No viable con precio actual |
| Innistrad remasterizada | Play Booster Box | 172.60 € | 68.71 € | -103.89 € | -60.2% | 0.0% | 45.42 € - 95.60 € | No viable con precio actual |
| Innistrad remasterizada | Collector Booster Box | 285.24 € | 54.73 € | -230.51 € | -80.8% | 0.0% | 41.91 € - 70.03 € | No viable con precio actual |
| Magic The Gathering Avatar The Last Airbender | Play Booster Box | 112.85 € | 378.12 € | +265.27 € | 235.1% | 66.9% | 56.55 € - 879.76 € | Alta viabilidad |
| Magic The Gathering Avatar The Last Airbender | Collector Booster Box | 298.73 € | 1567.63 € | +1268.90 € | 424.8% | 98.3% | 671.38 € - 2586.35 € | Alta viabilidad |

## Detalle por caja

### Secretos de Strixhaven - Play Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 54.83 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 66.98 € o menos (45.0% por debajo del precio actual). La caja mediana de la simulación se queda 55.32 € por debajo del coste. La simulación recupera o supera el precio en 0.3% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 121.81 € | Basado en 14 ofertas analizadas. |
| Valor esperado por sobre | 2.23 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 66.98 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -54.83 € | -45.0% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 0.3% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 87.0% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 48.30 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 66.49 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 88.32 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 15.96 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 86 | 0.02 € |
| Land | 15 | 0.03 € |
| Mythic | 20 | 4.24 € |
| Rare | 60 | 0.35 € |
| Uncommon | 100 | 0.05 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Rare | 60 | 0.86 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 21 cartas excluidas, con media 174.04 € y máximo 3500.00 €.

Top informativo: Emérito de la ideación // Recuerdo ancestral (V.1) (3500.00 €); Emérito de la ideación // Recuerdo ancestral (V.2) (20.88 €); Emérita de la miseria // Tutor demoníaco (19.00 €).

**Modelo y trazabilidad**

- Archivos usados: secretos_de_strixhaven_cards.csv, secretos_de_strixhaven__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Secretos de Strixhaven - Collector Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 268.33 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 65.91 € o menos (80.3% por debajo del precio actual). La caja mediana de la simulación se queda 269.18 € por debajo del coste. La simulación recupera o supera el precio en 0.0% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 334.24 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 5.49 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 65.91 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -268.33 € | -80.3% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 0.0% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 91.0% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 51.98 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 65.06 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 79.96 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 11.03 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 86 | 0.02 € |
| Land | 15 | 0.03 € |
| Mythic | 20 | 4.24 € |
| Rare | 60 | 0.35 € |
| Uncommon | 100 | 0.05 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Rare | 60 | 0.86 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 21 cartas excluidas, con media 174.04 € y máximo 3500.00 €.

Top informativo: Emérito de la ideación // Recuerdo ancestral (V.1) (3500.00 €); Emérito de la ideación // Recuerdo ancestral (V.2) (20.88 €); Emérita de la miseria // Tutor demoníaco (19.00 €).

**Modelo y trazabilidad**

- Archivos usados: secretos_de_strixhaven_cards.csv, secretos_de_strixhaven__extras_cards.csv.
- Collector: 5 Común, 4 Infrecuente, 1 Tierra, 5 Rara/Mítica por sobre según documentación local de slots.
- Booster Fun documentado: 6 slots por sobre (5 Rara/Mítica y 1 Común/Infrecuente). Si hay extras, esos slots usan el pool de extras como aproximación.
- Tratamientos premium exclusivos de baja frecuencia (~3% o menos) quedan como potencial manual salvo que exista un pool específico; no se suman como jackpot automático.
- Slots Rara/Mítica garantizados: 5.

### Teenage Mutant Ninja Turtles - Play Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 24.67 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 50.77 € o menos (32.7% por debajo del precio actual). La caja mediana de la simulación se queda 26.75 € por debajo del coste. La simulación recupera o supera el precio en 6.4% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 75.44 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 1.69 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 50.77 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -24.67 € | -32.7% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 6.4% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 68.7% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 32.05 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 48.69 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 71.20 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 15.23 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 67 | 0.02 € |
| Land | 5 | 0.02 € |
| Mythic | 15 | 2.80 € |
| Rare | 53 | 0.37 € |
| Uncommon | 55 | 0.02 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Common | 2 | 0.02 € |
| Land | 20 | 0.33 € |
| Rare | 52 | 0.81 € |
| Uncommon | 13 | 0.02 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 37 cartas excluidas, con media 471.36 € y máximo 5900.00 €.

Top informativo: Donatello, mecánico mutante (V.2) (5900.00 €); Michelangelo, improvisador (V.2) (5900.00 €); Leonardo, samurái del sumidero (V.2) (2400.00 €).

**Modelo y trazabilidad**

- Archivos usados: teenage_mutant_ninja_turtles_cards.csv, teenage_mutant_ninja_turtles__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Teenage Mutant Ninja Turtles - Collector Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 233.07 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 51.15 € o menos (82.0% por debajo del precio actual). La caja mediana de la simulación se queda 232.97 € por debajo del coste. La simulación recupera o supera el precio en 0.0% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 284.22 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 4.26 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 51.15 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -233.07 € | -82.0% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 0.0% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 67.2% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 40.99 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 51.25 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 62.65 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 8.37 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 67 | 0.02 € |
| Land | 5 | 0.02 € |
| Mythic | 15 | 2.80 € |
| Rare | 53 | 0.37 € |
| Uncommon | 55 | 0.02 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Common | 2 | 0.02 € |
| Land | 20 | 0.33 € |
| Rare | 52 | 0.81 € |
| Uncommon | 13 | 0.02 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 37 cartas excluidas, con media 471.36 € y máximo 5900.00 €.

Top informativo: Donatello, mecánico mutante (V.2) (5900.00 €); Michelangelo, improvisador (V.2) (5900.00 €); Leonardo, samurái del sumidero (V.2) (2400.00 €).

**Modelo y trazabilidad**

- Archivos usados: teenage_mutant_ninja_turtles_cards.csv, teenage_mutant_ninja_turtles__extras_cards.csv.
- Collector: 5 Común, 4 Infrecuente, 1 Tierra, 5 Rara/Mítica por sobre según documentación local de slots.
- Booster Fun documentado: 6 slots por sobre (5 Rara/Mítica y 1 Común/Infrecuente). Si hay extras, esos slots usan el pool de extras como aproximación.
- Tratamientos premium exclusivos de baja frecuencia (~3% o menos) quedan como potencial manual salvo que exista un pool específico; no se suman como jackpot automático.
- Slots Rara/Mítica garantizados: 5.

### Lorwyn eclipsado - Play Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 33.71 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 82.88 € o menos (28.9% por debajo del precio actual). La caja mediana de la simulación se queda 35.47 € por debajo del coste. La simulación recupera o supera el precio en 7.7% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 116.59 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 2.76 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 82.88 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -33.71 € | -28.9% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 7.7% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 99.9% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 53.18 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 81.12 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 112.87 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 23.35 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 81 | 0.02 € |
| Land | 15 | 0.02 € |
| Mythic | 22 | 3.40 € |
| Rare | 65 | 0.85 € |
| Uncommon | 100 | 0.02 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Rare | 65 | 1.47 € |
| Uncommon | 10 | 0.02 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 43 cartas excluidas, con media 90.96 € y máximo 2999.99 €.

Top informativo: Portador de floramargas (V.2) (2999.99 €); Cuidadora de las flores (V.3) (234.99 €); Sombra de la luna (V.3) (120.00 €).

**Modelo y trazabilidad**

- Archivos usados: lorwyn_eclipsado_cards.csv, lorwyn_eclipsado__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Marvel's Spider-Man - Play Booster Box

**Lectura rápida:** Alta viabilidad: el valor esperado ofrece un margen esperado de +342.71 € frente al precio medio. El punto de equilibrio está en 424.25 €, así que el precio actual entra en zona positiva. La caja mediana de la simulación supera el coste por +263.60 €. La simulación recupera o supera el precio en 82.7% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 81.54 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 14.14 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 424.25 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | +342.71 € | 420.3% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 82.7% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 94.9% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 40.84 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 345.14 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 775.32 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 278.78 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 65 | 0.02 € |
| Land | 10 | 0.02 € |
| Mythic | 15 | 3.68 € |
| Rare | 53 | 0.28 € |
| Uncommon | 55 | 0.02 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Rare | 61 | 26.50 € |
| Uncommon | 3 | 0.02 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 21 cartas excluidas, con media 1729.26 € y máximo 35000.00 €.

Top informativo: La Gema del Alma (V.1) (35000.00 €); La Gema del Alma (V.2) (1170.00 €); Eddie Brock // Venom, protector letal (V.2) (40.00 €).

**Modelo y trazabilidad**

- Archivos usados: marvel_s_spider_man_cards.csv, marvel_s_spider_man__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Marvel's Spider-Man - Collector Booster Box

**Lectura rápida:** Alta viabilidad: el valor esperado ofrece un margen esperado de +1603.61 € frente al precio medio. El punto de equilibrio está en 1895.18 €, así que el precio actual entra en zona positiva. La caja mediana de la simulación supera el coste por +1500.76 €. La simulación recupera o supera el precio en 99.8% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 291.57 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 157.93 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 1895.18 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | +1603.61 € | 550.0% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 99.8% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 100.0% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 1067.41 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 1792.33 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 2657.07 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 620.55 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 65 | 0.02 € |
| Land | 10 | 0.02 € |
| Mythic | 15 | 3.68 € |
| Rare | 53 | 0.28 € |
| Uncommon | 55 | 0.02 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Rare | 61 | 26.50 € |
| Uncommon | 3 | 0.02 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 21 cartas excluidas, con media 1729.26 € y máximo 35000.00 €.

Top informativo: La Gema del Alma (V.1) (35000.00 €); La Gema del Alma (V.2) (1170.00 €); Eddie Brock // Venom, protector letal (V.2) (40.00 €).

**Modelo y trazabilidad**

- Archivos usados: marvel_s_spider_man_cards.csv, marvel_s_spider_man__extras_cards.csv.
- Collector: 5 Común, 4 Infrecuente, 1 Tierra, 5 Rara/Mítica por sobre según documentación local de slots.
- Booster Fun documentado: 6 slots por sobre (5 Rara/Mítica y 1 Común/Infrecuente). Si hay extras, esos slots usan el pool de extras como aproximación.
- Tratamientos premium exclusivos de baja frecuencia (~3% o menos) quedan como potencial manual salvo que exista un pool específico; no se suman como jackpot automático.
- Slots Rara/Mítica garantizados: 5.

### El Confín de la Eternidad - Play Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 24.31 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 131.73 € o menos (15.6% por debajo del precio actual). La caja mediana de la simulación se queda 26.90 € por debajo del coste. La simulación recupera o supera el precio en 26.1% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 156.04 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 4.39 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 131.73 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -24.31 € | -15.6% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 26.1% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 100.0% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 84.33 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 129.14 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 183.59 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 39.14 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 81 | 0.02 € |
| Land | 15 | 0.08 € |
| Mythic | 20 | 6.04 € |
| Rare | 60 | 1.09 € |
| Uncommon | 100 | 0.02 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Land | 5 | 1.64 € |
| Rare | 66 | 2.71 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 45 cartas excluidas, con media 39.68 € y máximo 960.00 €.

Top informativo: Sothera, el supervacío (V.2) (960.00 €); Escultista de arrastres glaciares (V.3) (134.99 €); Solgénito eminente (V.3) (85.99 €).

**Modelo y trazabilidad**

- Archivos usados: el_conf_n_de_la_eternidad_cards.csv, el_conf_n_de_la_eternidad__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### El Confín de la Eternidad - Collector Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 250.08 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 197.38 € o menos (55.9% por debajo del precio actual). La caja mediana de la simulación se queda 253.82 € por debajo del coste. La simulación recupera o supera el precio en 0.0% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 447.46 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 16.45 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 197.38 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -250.08 € | -55.9% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 0.0% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 100.0% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 139.39 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 193.64 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 254.23 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 44.08 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 81 | 0.02 € |
| Land | 15 | 0.08 € |
| Mythic | 20 | 6.04 € |
| Rare | 60 | 1.09 € |
| Uncommon | 100 | 0.02 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Land | 5 | 1.64 € |
| Rare | 66 | 2.71 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 45 cartas excluidas, con media 39.68 € y máximo 960.00 €.

Top informativo: Sothera, el supervacío (V.2) (960.00 €); Escultista de arrastres glaciares (V.3) (134.99 €); Solgénito eminente (V.3) (85.99 €).

**Modelo y trazabilidad**

- Archivos usados: el_conf_n_de_la_eternidad_cards.csv, el_conf_n_de_la_eternidad__extras_cards.csv.
- Collector: 5 Común, 4 Infrecuente, 1 Tierra, 5 Rara/Mítica por sobre según documentación local de slots.
- Booster Fun documentado: 6 slots por sobre (5 Rara/Mítica y 1 Común/Infrecuente). Si hay extras, esos slots usan el pool de extras como aproximación.
- Tratamientos premium exclusivos de baja frecuencia (~3% o menos) quedan como potencial manual salvo que exista un pool específico; no se suman como jackpot automático.
- Slots Rara/Mítica garantizados: 5.

### FINAL FANTASY - Play Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 74.05 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 91.39 € o menos (44.8% por debajo del precio actual). La caja mediana de la simulación se queda 76.86 € por debajo del coste. La simulación recupera o supera el precio en 1.3% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 165.44 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 3.05 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 91.39 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -74.05 € | -44.8% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 1.3% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 96.2% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 54.68 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 88.58 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 128.98 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 29.34 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 76 | 0.02 € |
| Land | 26 | 0.02 € |
| Mythic | 20 | 7.73 € |
| Rare | 74 | 0.28 € |
| Uncommon | 104 | 0.06 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Common | 3 | 0.02 € |
| Rare | 111 | 1.27 € |
| Uncommon | 70 | 0.66 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 36 cartas excluidas, con media 16.52 € y máximo 43.30 €.

Top informativo: Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel (V.2) (43.30 €); Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel (V.1) (40.50 €); Vivi Ornitier (V.1) (40.00 €).

**Modelo y trazabilidad**

- Archivos usados: final_fantasy_cards.csv, magic_the_gathering_final_fantasy_extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### FINAL FANTASY - Collector Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 740.27 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 80.55 € o menos (90.2% por debajo del precio actual). La caja mediana de la simulación se queda 740.68 € por debajo del coste. La simulación recupera o supera el precio en 0.0% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 820.82 € | Basado en 6 ofertas analizadas. |
| Valor esperado por sobre | 6.71 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 80.55 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -740.27 € | -90.2% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 0.0% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 41.3% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 69.07 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 80.14 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 92.83 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 9.28 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 76 | 0.02 € |
| Land | 26 | 0.02 € |
| Mythic | 20 | 7.73 € |
| Rare | 74 | 0.28 € |
| Uncommon | 104 | 0.06 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Common | 3 | 0.02 € |
| Rare | 111 | 1.27 € |
| Uncommon | 70 | 0.66 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 36 cartas excluidas, con media 16.52 € y máximo 43.30 €.

Top informativo: Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel (V.2) (43.30 €); Sephiroth, Fabled SOLDIER // Sephiroth, One-Winged Angel (V.1) (40.50 €); Vivi Ornitier (V.1) (40.00 €).

**Modelo y trazabilidad**

- Archivos usados: final_fantasy_cards.csv, magic_the_gathering_final_fantasy_extras_cards.csv.
- Collector: 5 Común, 4 Infrecuente, 1 Tierra, 5 Rara/Mítica por sobre según documentación local de slots.
- Booster Fun documentado: 6 slots por sobre (5 Rara/Mítica y 1 Común/Infrecuente). Si hay extras, esos slots usan el pool de extras como aproximación.
- Tratamientos premium exclusivos de baja frecuencia (~3% o menos) quedan como potencial manual salvo que exista un pool específico; no se suman como jackpot automático.
- Slots Rara/Mítica garantizados: 5.

### Aetherdrift - Play Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 29.60 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 59.94 € o menos (33.1% por debajo del precio actual). La caja mediana de la simulación se queda 31.59 € por debajo del coste. La simulación recupera o supera el precio en 7.1% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 89.54 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 2.00 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 59.94 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -29.60 € | -33.1% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 7.1% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 98.4% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 35.26 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 57.95 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 85.09 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 19.47 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 91 | 0.02 € |
| Land | 20 | 0.02 € |
| Mythic | 20 | 1.40 € |
| Rare | 60 | 0.85 € |
| Uncommon | 100 | 0.04 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Common | 9 | 0.02 € |
| Rare | 60 | 1.01 € |
| Uncommon | 17 | 0.02 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 39 cartas excluidas, con media 47.97 € y máximo 1600.00 €.

Top informativo: La Eterchispa (1600.00 €); Loto brillante (V.3) (50.00 €); Chandra, cazadora de la chispa (V.2) (47.00 €).

**Modelo y trazabilidad**

- Archivos usados: aetherdrift_cards.csv, aetherdrift__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Aetherdrift - Collector Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 136.95 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 64.09 € o menos (68.1% por debajo del precio actual). La caja mediana de la simulación se queda 139.95 € por debajo del coste. La simulación recupera o supera el precio en 0.0% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 201.04 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 5.34 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 64.09 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -136.95 € | -68.1% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 0.0% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 99.4% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 35.58 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 61.09 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 92.02 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 22.78 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 91 | 0.02 € |
| Land | 20 | 0.02 € |
| Mythic | 20 | 1.40 € |
| Rare | 60 | 0.85 € |
| Uncommon | 100 | 0.04 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Common | 9 | 0.02 € |
| Rare | 60 | 1.01 € |
| Uncommon | 17 | 0.02 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 39 cartas excluidas, con media 47.97 € y máximo 1600.00 €.

Top informativo: La Eterchispa (1600.00 €); Loto brillante (V.3) (50.00 €); Chandra, cazadora de la chispa (V.2) (47.00 €).

**Modelo y trazabilidad**

- Archivos usados: aetherdrift_cards.csv, aetherdrift__extras_cards.csv.
- Collector: 5 Común, 4 Infrecuente, 1 Tierra, 5 Rara/Mítica por sobre según documentación local de slots.
- Booster Fun documentado: 6 slots por sobre (5 Rara/Mítica y 1 Común/Infrecuente). Si hay extras, esos slots usan el pool de extras como aproximación.
- Tratamientos premium exclusivos de baja frecuencia (~3% o menos) quedan como potencial manual salvo que exista un pool específico; no se suman como jackpot automático.
- Slots Rara/Mítica garantizados: 5.

### Innistrad remasterizada - Play Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 103.89 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 68.71 € o menos (60.2% por debajo del precio actual). La caja mediana de la simulación se queda 106.15 € por debajo del coste. La simulación recupera o supera el precio en 0.0% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 172.60 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 2.29 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 68.71 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -103.89 € | -60.2% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 0.0% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 77.6% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 45.42 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 66.45 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 95.60 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 19.74 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 88 | 0.02 € |
| Land | 10 | 0.02 € |
| Mythic | 23 | 3.94 € |
| Rare | 72 | 0.72 € |
| Uncommon | 104 | 0.03 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Common | 39 | 0.05 € |
| Rare | 44 | 0.86 € |
| Uncommon | 80 | 0.08 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 31 cartas excluidas, con media 72.84 € y máximo 1999.99 €.

Top informativo: Edgar Markov (V.3) (1999.99 €); Avacyn, ángel de la esperanza (V.2) (24.14 €); Emrakul, el Final Prometido (V.2) (22.00 €).

**Modelo y trazabilidad**

- Archivos usados: innistrad_remasterizada_cards.csv, innistrad_remastered_extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Innistrad remasterizada - Collector Booster Box

**Lectura rápida:** No viable con precio actual: el valor esperado queda 230.51 € por debajo del precio medio. Para que la esperanza no sea negativa, la compra tendría que acercarse a 54.73 € o menos (80.8% por debajo del precio actual). La caja mediana de la simulación se queda 230.75 € por debajo del coste. La simulación recupera o supera el precio en 0.0% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 285.24 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 4.56 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 54.73 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | -230.51 € | -80.8% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 0.0% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 94.7% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 41.91 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 54.49 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 70.03 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 11.09 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 88 | 0.02 € |
| Land | 10 | 0.02 € |
| Mythic | 23 | 3.94 € |
| Rare | 72 | 0.72 € |
| Uncommon | 104 | 0.03 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Common | 39 | 0.05 € |
| Rare | 44 | 0.86 € |
| Uncommon | 80 | 0.08 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 31 cartas excluidas, con media 72.84 € y máximo 1999.99 €.

Top informativo: Edgar Markov (V.3) (1999.99 €); Avacyn, ángel de la esperanza (V.2) (24.14 €); Emrakul, el Final Prometido (V.2) (22.00 €).

**Modelo y trazabilidad**

- Archivos usados: innistrad_remasterizada_cards.csv, innistrad_remastered_extras_cards.csv.
- Collector: 5 Común, 4 Infrecuente, 1 Tierra, 5 Rara/Mítica por sobre según documentación local de slots.
- Booster Fun documentado: 6 slots por sobre (5 Rara/Mítica y 1 Común/Infrecuente). Si hay extras, esos slots usan el pool de extras como aproximación.
- Tratamientos premium exclusivos de baja frecuencia (~3% o menos) quedan como potencial manual salvo que exista un pool específico; no se suman como jackpot automático.
- Slots Rara/Mítica garantizados: 5.

### Magic The Gathering Avatar The Last Airbender - Play Booster Box

**Lectura rápida:** Alta viabilidad: el valor esperado ofrece un margen esperado de +265.27 € frente al precio medio. El punto de equilibrio está en 378.12 €, así que el precio actual entra en zona positiva. La caja mediana de la simulación supera el coste por +214.10 €. La simulación recupera o supera el precio en 66.9% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 112.85 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 12.60 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 378.12 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | +265.27 € | 235.1% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 66.9% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 98.7% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 56.55 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 326.95 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 879.76 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 339.34 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 91 | 0.02 € |
| Land | 15 | 0.03 € |
| Mythic | 20 | 6.86 € |
| Rare | 60 | 0.31 € |
| Uncommon | 110 | 0.02 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Rare | 68 | 21.94 € |
| Uncommon | 4 | 0.02 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 24 cartas excluidas, con media 136.04 € y máximo 3000.00 €.

Top informativo: Avatar Aang // Aang, maestro de los elementos (V.2) (3000.00 €); Wan Shi Tong, bibliotecario (57.99 €); Cría de tejón topo (54.00 €).

**Modelo y trazabilidad**

- Archivos usados: magic_the_gathering_avatar_the_last_airbender_cards.csv, avatar__the_last_airbender__extras_cards.csv.
- Play: 7 Comunes, 3 Infrecuentes, 1 Rara/Mítica, 1 Tierra y 2 comodines por sobre según documentación local.
- Slots 13 y 14: se modelan como comodines con cualquier rareza; si hay extras, cada slot usa el pool de extras con 25% de probabilidad base.

### Magic The Gathering Avatar The Last Airbender - Collector Booster Box

**Lectura rápida:** Alta viabilidad: el valor esperado ofrece un margen esperado de +1268.90 € frente al precio medio. El punto de equilibrio está en 1567.63 €, así que el precio actual entra en zona positiva. La caja mediana de la simulación supera el coste por +1225.12 €. La simulación recupera o supera el precio en 98.3% de las cajas.

| Métrica | Resultado | Lectura |
|---|---:|---|
| Precio medio de caja | 298.73 € | Basado en 20 ofertas analizadas. |
| Valor esperado por sobre | 130.64 € | Media teórica por sobre con los pools incluidos en ROI. |
| Valor esperado por caja | 1567.63 € | Precio máximo razonable antes de entrar en esperanza negativa. |
| Ganancia/Pérdida esperada | +1268.90 € | 424.8% de ROI esperado frente al precio medio. |
| Prob. de recuperar precio | 98.3% | Porcentaje de cajas simuladas que igualan o superan el coste. |
| Prob. de abrir >= 5.00 € | 100.0% | Mide frecuencia de hits, no rentabilidad total. |

**Distribución simulada**

| Métrica | Valor | Qué significa |
|---|---:|---|
| P10 | 671.38 € | Escenario flojo: 10% de cajas quedan por debajo de este valor. |
| Mediana | 1523.85 € | Resultado central: la mitad de las cajas queda por debajo y la otra mitad por encima. |
| P90 | 2586.35 € | Escenario fuerte: sólo 10% de cajas superan este valor. |
| Desviación | 736.09 € | Volatilidad estimada: cuanto mayor, más dispersos son los resultados. |

**Pools usados**

| Pool principal | Cartas | Media |
|---|---:|---:|
| Common | 91 | 0.02 € |
| Land | 15 | 0.03 € |
| Mythic | 20 | 6.86 € |
| Rare | 60 | 0.31 € |
| Uncommon | 110 | 0.02 € |

| Pool extras incluido en ROI | Cartas | Media |
|---|---:|---:|
| Rare | 68 | 21.94 € |
| Uncommon | 4 | 0.02 € |

**Hits excepcionales fuera del ROI**

Las míticas extras se muestran como información de potencial extremo, pero no entran en el ROI porque la frecuencia real no está documentada en los datos locales. Hay 24 cartas excluidas, con media 136.04 € y máximo 3000.00 €.

Top informativo: Avatar Aang // Aang, maestro de los elementos (V.2) (3000.00 €); Wan Shi Tong, bibliotecario (57.99 €); Cría de tejón topo (54.00 €).

**Modelo y trazabilidad**

- Archivos usados: magic_the_gathering_avatar_the_last_airbender_cards.csv, avatar__the_last_airbender__extras_cards.csv.
- Collector: 5 Común, 4 Infrecuente, 1 Tierra, 5 Rara/Mítica por sobre según documentación local de slots.
- Booster Fun documentado: 6 slots por sobre (5 Rara/Mítica y 1 Común/Infrecuente). Si hay extras, esos slots usan el pool de extras como aproximación.
- Tratamientos premium exclusivos de baja frecuencia (~3% o menos) quedan como potencial manual salvo que exista un pool específico; no se suman como jackpot automático.
- Slots Rara/Mítica garantizados: 5.

