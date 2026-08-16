class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true; // Diferencia errores de la aplicación de errores internos no previstos

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;