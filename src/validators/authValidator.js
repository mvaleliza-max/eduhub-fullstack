const { z } = require('zod');

// Esquema de validación para el Registro
const registerSchema = z.object({
    nombre: z.string({ required_error: 'El nombre es obligatorio' })
        .min(2, 'El nombre debe tener al menos 2 caracteres'),

    email: z.string({ required_error: 'El email es obligatorio' })
        .email('El correo electrónico no tiene un formato válido'),

    password: z.string({ required_error: 'La contraseña es obligatoria' })
        .min(8, 'La contraseña debe tener al menos 8 caracteres')
        .regex(/[A-Z]/, 'La contraseña debe incluir al menos una letra mayúscula')
        .regex(/[0-9]/, 'La contraseña debe incluir al menos un número'),

    rol: z.enum(['estudiante', 'profesor', 'admin'], {
        errorMap: () => ({ message: 'El rol debe ser estudiante, profesor o admin' })
    }).optional()
});

// Esquema de validación para el Login
const loginSchema = z.object({
    email: z.string().email('Ingresa un correo electrónico válido'),
    password: z.string().min(1, 'La contraseña no puede estar vacía')
});

module.exports = {
    registerSchema,
    loginSchema
};