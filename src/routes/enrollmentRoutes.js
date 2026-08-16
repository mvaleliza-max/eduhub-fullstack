const express = require('express');
const router = express.Router();
const enrollmentController = require('../controllers/enrollmentController');
const { protect } = require('../middlewares/authMiddleware');
const { restrictTo } = require('../middlewares/roleMiddleware');

// Todas las rutas de inscripciones requieren estar autenticado
router.use(protect);

// Solo los usuarios con rol 'estudiante' o 'admin' pueden inscribirse
router.post('/', restrictTo('estudiante', 'admin'), enrollmentController.enrollInCourse);

// Compatibilidad para obtener los cursos del estudiante
router.get('/mis-cursos', enrollmentController.getMyEnrollments);
router.get('/my-courses', enrollmentController.getMyEnrollments);

router.delete('/:cursoId', enrollmentController.cancelEnrollment);

module.exports = router;