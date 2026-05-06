const winston = require('winston');
const path = require('path');
const fs = require('fs');

const logDir = path.join(__dirname, '..', '..', 'logs');

// Crear la carpeta de logs si no existe
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

const logger = winston.createLogger({
    level: 'info',
    format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.printf(info => `${info.timestamp} [${info.level.toUpperCase()}]: ${info.message}`)
    ),
    transports: [
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                winston.format.printf(info => `${info.timestamp} [${info.level}]: ${info.message}`)
            )
        }),
        new winston.transports.File({
            filename: path.join(logDir, `scraper-${new Date().toISOString().slice(0, 10)}.log`),
            level: 'info'
        }),
        new winston.transports.File({
            filename: path.join(logDir, `error-${new Date().toISOString().slice(0, 10)}.log`),
            level: 'error'
        })
    ]
});

module.exports = logger;
