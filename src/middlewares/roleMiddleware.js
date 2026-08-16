const AppError = require('../utils/appError');

exports.restrictTo = (...rolesPermitidos) => {
    return (req, res, next) => {
        if (!rolesPermitidos.includes(req.user.rol)) {
            return next(new AppError('No tienes permisos para realizar esta acción.', 403));
        }
        next();
    };
};