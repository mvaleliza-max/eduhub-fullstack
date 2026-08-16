const User = require('../models/User');
const AppError = require('../utils/appError');
const jwt = require('jsonwebtoken');

// Función auxiliar para firmar Tokens JWT
const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '1d'
    });
};


exports.register = async (req, res, next) => {
    try {
        const { nombre, email, password, rol } = req.body;

        // 1. Validar correo existente
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({
                exito: false,
                mensaje: 'El correo electrónico ya está registrado'
            });
        }

        // 2. Crear usuario (encripta automáticamente la contraseña mediante hooks)
        const newUser = await User.create({ nombre, email, password, rol });

        // 3. Devolver respuesta
        return res.status(201).json({
            exito: true,
            mensaje: 'Usuario registrado exitosamente',
            data: {
                id: newUser.id,
                nombre: newUser.nombre,
                email: newUser.email
            }
        });
    } catch (error) {
        return res.status(500).json({
            exito: false,
            mensaje: 'Error al registrar el usuario',
            error: error.message
        });
    }
};

// --- FUNCIÓN LOGIN QUE FALTABA ---
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // 1. Buscar usuario por email
        const user = await User.findOne({ where: { email } });

        // 2. Verificar credenciales usando el método de instancia correctPassword
        if (!user || !(await user.correctPassword(password, user.password))) {
            return next(new AppError('Credenciales inválidas (email o contraseña incorrectos)', 401));
        }

        // 3. Generar Token JWT
        const token = signToken(user.id);

        // 4. Responder con el token
        return res.status(200).json({
            exito: true,
            mensaje: 'Inicio de sesión exitoso 🔓',
            token,
            data: {
                user: {
                    id: user.id,
                    nombre: user.nombre,
                    email: user.email,
                    rol: user.rol
                }
            }
        });
    } catch (error) {
        next(error);
    }
};

// Obtener perfil del usuario autenticado (para mantener sesión en Frontend)
exports.getMe = async (req, res, next) => {
    try {
        // req.user ya viene adjuntado por el middleware 'protect'
        return res.status(200).json({
            exito: true,
            data: {
                usuario: req.user
            }
        });
    } catch (error) {
        next(error);
    }
};