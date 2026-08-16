const fs = require('fs');
const path = require('path');

// Asegurarse de que exista la carpeta 'logs'
const logsDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

// Ruta completa del archivo .log
const logFilePath = path.join(logsDir, 'peticiones.log');

const requestLogger = (req, res, next) => {
    const start = Date.now();
    const timestamp = new Date().toISOString();
    const clientIp = req.ip || req.connection.remoteAddress;

    // Interceptamos el evento 'finish' para registrar el estado final cuando el servidor responde
    res.on('finish', () => {
        const duration = Date.now() - start;
        const logLine = `[${timestamp}] IP: ${clientIp} | Método: ${req.method} | URL: ${req.originalUrl} | Estado: ${res.statusCode} | Tiempo: ${duration}ms\n`;

        // Escribir/Anexar de forma asíncrona la línea en el archivo .log
        fs.appendFile(logFilePath, logLine, (err) => {
            if (err) {
                console.error('Error al escribir en el archivo de logs:', err);
            }
        });
    });

    next(); // Continuar con la ejecución de la petición
};

module.exports = requestLogger;