const validate = (schema) => (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
        const formattedErrors = result.error.issues.map(issue => ({
            campo: issue.path.join('.'),
            mensaje: issue.message
        }));

        return res.status(400).json({
            exito: false,
            mensaje: 'Error de validación en los datos enviados',
            errores: formattedErrors
        });
    }

    // Reemplazamos req.body con los datos parseados y limpios
    req.body = result.data;
    next();
};

module.exports = validate;