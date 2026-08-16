const express = require('express');
const router = express.Router();
const upload = require('../middlewares/uploadMiddleware');
const { protect } = require('../middlewares/authMiddleware');

// ❌ Incorrecto: const { User } = require('../models');
// ✔️ Correcto: Importar directamente el modelo
const User = require('../models/User');

// Ruta para subir y guardar la foto de perfil en la DB
router.post('/upload-avatar', protect, upload.single('avatar'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                exito: false,
                mensaje: 'Por favor, selecciona un archivo de imagen.'
            });
        }

        const avatarUrl = `/uploads/${req.file.filename}`;

        await User.update(
            { avatar: avatarUrl },
            { where: { id: req.user.id } }
        );

        const usuarioActualizado = await User.findByPk(req.user.id, {
            attributes: { exclude: ['password'] }
        });

        return res.status(200).json({
            exito: true,
            mensaje: 'Foto de perfil actualizada y guardada en la base de datos 🖼️',
            data: {
                usuario: usuarioActualizado,
                archivo: {
                    nombreOriginal: req.file.originalname,
                    nombreGuardado: req.file.filename,
                    tamaño: `${(req.file.size / 1024).toFixed(2)} KB`,
                    url: avatarUrl
                }
            }
        });
    } catch (error) {
        return res.status(500).json({
            exito: false,
            mensaje: 'Error al guardar la foto de perfil en la base de datos.',
            error: error.message
        });
    }
});

module.exports = router;