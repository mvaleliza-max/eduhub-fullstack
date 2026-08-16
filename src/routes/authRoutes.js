const express = require('express');
const router = express.Router();
const validate = require('../middlewares/validateMiddleware');
const { registerSchema, loginSchema } = require('../validators/authValidator');
const authController = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');



// Ruta protegida para verificar perfil / sesión activa
router.get('/me', protect, authController.getMe);

module.exports = router;
// Ruta para registro de nuevo usuario
router.post('/register', validate(registerSchema), authController.register);

// Ruta para inicio de sesión
router.post('/login', validate(loginSchema), authController.login);

module.exports = router;