const Course = require('../models/Course');
const User = require('../models/User');
const AppError = require('../utils/appError');

// 1. Obtener todos los cursos (Público)
exports.getAllCourses = async (req, res, next) => {
    try {
        const cursos = await Course.findAll({
            include: [{
                model: User,
                as: 'profesor',
                attributes: ['id', 'nombre', 'email']
            }]
        });

        return res.status(200).json({
            exito: true,
            total: cursos.length,
            data: { cursos }
        });
    } catch (error) {
        next(error);
    }
};

// 2. Obtener un curso por ID (Público)
exports.getCourseById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const curso = await Course.findByPk(id, {
            include: [{
                model: User,
                as: 'profesor',
                attributes: ['id', 'nombre', 'email']
            }]
        });

        if (!curso) {
            return next(new AppError('Curso no encontrado', 404));
        }

        return res.status(200).json({
            exito: true,
            data: { curso }
        });
    } catch (error) {
        next(error);
    }
};

// 3. Crear un curso (Protegido - Profesor / Admin)
exports.createCourse = async (req, res, next) => {
    try {
        const { titulo, descripcion, precio } = req.body;

        const nuevoCurso = await Course.create({
            titulo,
            descripcion,
            precio,
            profesorId: req.user.id
        });

        return res.status(201).json({
            exito: true,
            mensaje: 'Curso creado exitosamente 📚',
            data: { curso: nuevoCurso }
        });
    } catch (error) {
        next(error);
    }
};

// 4. Actualizar un curso (Protegido - Profesor / Admin)
exports.updateCourse = async (req, res, next) => {
    try {
        const { id } = req.params;
        const curso = await Course.findByPk(id);

        if (!curso) {
            return next(new AppError('Curso no encontrado', 404));
        }

        // Validar que el usuario sea el dueño del curso o un administrador
        if (curso.profesorId !== req.user.id && req.user.rol !== 'admin') {
            return next(new AppError('No tienes permiso para editar este curso', 403));
        }

        await curso.update(req.body);

        return res.status(200).json({
            exito: true,
            mensaje: 'Curso actualizado exitosamente 📝',
            data: { curso }
        });
    } catch (error) {
        next(error);
    }
};

// 5. Eliminar un curso (Protegido - Profesor / Admin)
exports.deleteCourse = async (req, res, next) => {
    try {
        const { id } = req.params;
        const curso = await Course.findByPk(id);

        if (!curso) {
            return next(new AppError('Curso no encontrado', 404));
        }

        if (curso.profesorId !== req.user.id && req.user.rol !== 'admin') {
            return next(new AppError('No tienes permiso para eliminar este curso', 403));
        }

        await curso.destroy();

        return res.status(200).json({
            exito: true,
            mensaje: 'Curso eliminado correctamente 🗑️'
        });
    } catch (error) {
        next(error);
    }
};