const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const User = require('../models/User');
const AppError = require('../utils/appError');

// 1. Inscribirse a un curso
exports.enrollInCourse = async (req, res, next) => {
    try {
        // Acepta tanto cursoId como curso_id
        const cursoId = req.body.cursoId || req.body.curso_id;

        if (!req.user || !req.user.id) {
            return next(new AppError('No has iniciado sesión. Por favor ingresa para obtener acceso.', 401));
        }

        const estudiante_id = req.user.id;

        if (!cursoId) {
            return next(new AppError('El ID del curso es requerido.', 400));
        }

        // Verificar si el curso existe
        const curso = await Course.findByPk(cursoId);
        if (!curso) {
            return next(new AppError('El curso especificado no existe.', 404));
        }

        // Verificar si ya está inscrito
        const inscripcionExistente = await Enrollment.findOne({
            where: { estudiante_id, curso_id: cursoId }
        });

        if (inscripcionExistente) {
            return next(new AppError('Ya estás inscrito en este curso.', 400));
        }

        // Crear inscripción
        const nuevaInscripcion = await Enrollment.create({
            estudiante_id,
            curso_id: cursoId
        });

        return res.status(201).json({
            exito: true,
            mensaje: '¡Inscripción realizada con éxito! 🎓',
            data: { inscripcion: nuevaInscripcion }
        });
    } catch (error) {
        next(error);
    }
};

// 2. Obtener los cursos inscritos del estudiante autenticado
exports.getMyEnrollments = async (req, res, next) => {
    try {
        if (!req.user || !req.user.id) {
            return next(new AppError('No has iniciado sesión.', 401));
        }

        const estudiante_id = req.user.id;

        const usuarioConCursos = await User.findByPk(estudiante_id, {
            attributes: ['id', 'nombre', 'email'],
            include: [{
                model: Course,
                as: 'cursosInscritos',
                through: { attributes: [] },
                include: [{
                    model: User,
                    as: 'profesor',
                    attributes: ['id', 'nombre', 'email']
                }]
            }]
        });

        return res.status(200).json({
            exito: true,
            data: {
                cursos: usuarioConCursos ? usuarioConCursos.cursosInscritos : []
            }
        });
    } catch (error) {
        next(error);
    }
};

// 3. Cancelar una inscripción
exports.cancelEnrollment = async (req, res, next) => {
    try {
        if (!req.user || !req.user.id) {
            return next(new AppError('No has iniciado sesión.', 401));
        }

        const { cursoId } = req.params;
        const estudiante_id = req.user.id;

        const inscripcion = await Enrollment.findOne({
            where: { estudiante_id, curso_id: cursoId }
        });

        if (!inscripcion) {
            return next(new AppError('No estás inscrito en este curso.', 404));
        }

        await inscripcion.destroy();

        return res.status(200).json({
            exito: true,
            mensaje: 'Inscripción cancelada correctamente.'
        });
    } catch (error) {
        next(error);
    }
};