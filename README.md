# Cardmarket Scraper - Rentabilidad de Colecciones

Este proyecto es un scraper desarrollado en Node.js que utiliza Puppeteer para extraer datos de rentabilidad de colecciones de Magic: The Gathering desde Cardmarket.

## Características

- Listado de expansiones recientes (configurable por año).
- Filtrado mediante Banlist (ej. excluir "Secret Lair").
- Extracción de todas las cartas de una expansión con su rareza y precio mínimo.
- Categorización de precios en tramos y generación de resúmenes (distribución, promedios).
- Extracción del precio promedio de cajas (Booster y Collector) para cada expansión.
- Salida en formato `.csv` en la carpeta `output/`.
- Uso de `puppeteer-cluster` para paralelizar el scraping.
- Evasión de Cloudflare usando `puppeteer-extra-plugin-stealth`, rotación de User-Agents y simulación de cursor (`ghost-cursor`).

## Requisitos Previos

- Node.js 22+

## Instalación

1. Clona el repositorio.
2. Instala las dependencias ejecutando:

```bash
npm install
```

## Configuración

Todos los parámetros importantes del scraper se encuentran en `src/config.js`. 

Puedes ajustar:
- `BASE_URL`: URL base de Cardmarket.
- `MAX_YEAR`: Año máximo (o mínimo, según como se vea) hasta el cual revisar colecciones (se extraerán desde el año actual hasta el `MAX_YEAR`).
- `BAN_LIST`: Colecciones a ignorar.
- `CONCURRENCY`: Cantidad de pestañas concurrentes a usar.
- `DELAYS`: Tiempos de espera para simular comportamiento humano y evitar baneos. **¡Modifícalos con cuidado!** Un tiempo muy bajo provocará que Cloudflare te bloquee.
- `PRICE_TIERS`: Rangos en euros para generar el resumen de cartas.

## Ejecución

Para iniciar el scraper:

```bash
npm run serve
```
*(O alternativamente: `node src/index.js`)*

## Logs y Errores

El proyecto utiliza `winston` para manejar los logs. Estos se mostrarán por consola y se guardarán diariamente en la carpeta `logs/`. 
Si alguna tarea falla tras sus reintentos configurados, quedará registrado allí.

## Aviso Legal

El scraping de páginas web sin una API oficial puede estar en contra de los términos de servicio de la página (Cardmarket). Usa esta herramienta bajo tu propia responsabilidad.
