// Importar modelos para que Sequelize reconozca las tablas
require('./models/User');
require('./models/Course');
require('./models/Enrollment');

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { connectDB } = require('./config/database');
const requestLogger = require('./middlewares/loggerMiddleware');
const errorHandler = require('./middlewares/errorMiddleware');
const AppError = require('./utils/appError');

// Importar Rutas
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const courseRoutes = require('./routes/courseRoutes');
const enrollmentRoutes = require('./routes/enrollmentRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0'; // Permite conexiones locales tanto IPv4 como IPv6

// 1. Middlewares globales de procesamiento
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2. Middleware de registro de peticiones (Logger)
app.use(requestLogger);

// 3. Archivos estáticos
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// 4. Ruta raíz de prueba
app.get('/', (req, res) => {
  res.json({ mensaje: 'API de EduHub funcionando 🚀' });
});

// 5. Rutas de la API (Asegurando compatibilidad en español e inglés)
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Cursos (Soporta /api/cursos y /api/courses)
app.use('/api/cursos', courseRoutes);
app.use('/api/courses', courseRoutes);

// Inscripciones (Soporta /api/inscripciones y /api/enrollments)
app.use('/api/inscripciones', enrollmentRoutes);
app.use('/api/enrollments', enrollmentRoutes);

// 6. Manejo de rutas no encontradas (404)
app.use((req, res, next) => {
  next(new AppError(`No se encontró la ruta ${req.originalUrl} en este servidor.`, 404));
});

// 7. Middleware centralizado de errores (Debe ir obligatoriamente al final)
app.use(errorHandler);

// 8. Inicialización de la base de datos y servidor HTTP
connectDB().then(() => {
  app.listen(PORT, HOST, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT} (http://127.0.0.1:${PORT})`);
  });
});

module.exports = app;