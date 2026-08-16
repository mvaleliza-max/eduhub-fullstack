const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const { protect } = require('../middlewares/authMiddleware');
const { restrictTo } = require('../middlewares/roleMiddleware');

// Rutas públicas
router.get('/', courseController.getAllCourses);
router.get('/:id', courseController.getCourseById);

// Rutas protegidas (Requieren Login y Rol de profesor o admin)
router.use(protect);

router.post('/', restrictTo('profesor', 'admin'), courseController.createCourse);
router.put('/:id', restrictTo('profesor', 'admin'), courseController.updateCourse);
router.delete('/:id', restrictTo('profesor', 'admin'), courseController.deleteCourse);

module.exports = router;