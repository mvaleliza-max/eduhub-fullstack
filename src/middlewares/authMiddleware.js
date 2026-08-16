const jwt = require('jsonwebtoken');
const User = require('../models/User');
const AppError = require('../utils/appError');

exports.protect = async (req, res, next) => {
    try {
        let token;

        // 1. Obtener token del encabezado Authorization
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer')
        ) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token || token === 'null' || token === 'undefined') {
            return next(
                new AppError('No has iniciado sesión. Por favor ingresa para obtener acceso.', 401)
            );
        }

        // 2. Verificar token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3. Verificar si el usuario aún existe
        const currentUser = await User.findByPk(decoded.id);
        if (!currentUser) {
            return next(
                new AppError('El usuario al que pertenece este token ya no existe.', 401)
            );
        }

        // 4. Adjuntar usuario a la petición
        req.user = currentUser;
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return next(
                new AppError('Tu sesión ha expirado. Por favor, vuelve a iniciar sesión.', 401)
            );
        }
        if (error.name === 'JsonWebTokenError') {
            return next(
                new AppError('Token de autenticación inválido.', 401)
            );
        }
        return next(
            new AppError('Sesión no válida o expirada. Por favor, vuelve a iniciar sesión.', 401)
        );
    }
};