const AppError = require('../utils/appError');

const errorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;

    const isDevelopment = process.env.NODE_ENV !== 'production';

    // Manejo especial de errores de duplicado en Sequelize (ej. Email ya registrado)
    if (err.name === 'SequelizeUniqueConstraintError') {
        err.statusCode = 400;
        err.message = 'El correo electrónico ya se encuentra registrado.';
    }

    res.status(err.statusCode).json({
        exito: false,
        mensaje: err.message || 'Ocurrió un error interno en el servidor',
        ...(isDevelopment && { stack: err.stack, errorOriginal: err })
    });
};

module.exports = errorHandler;