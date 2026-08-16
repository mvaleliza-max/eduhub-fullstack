const User = require('./User');
const Course = require('./Course');
const Enrollment = require('./Enrollment');
const Task = require('./Task');
const Submission = require('./Submission');

// --- RELACIONES DE LA BASE DE DATOS ---

// 1. Un Profesor imparte muchos Cursos (1:N)
User.hasMany(Course, { foreignKey: 'profesor_id', as: 'cursosImpartidos' });
Course.belongsTo(User, { foreignKey: 'profesor_id', as: 'profesor' });

// 2. Relación Muchos a Muchos (N:M) entre Estudiantes y Cursos mediante Inscripciones
User.belongsToMany(Course, {
    through: Enrollment,
    foreignKey: 'estudiante_id',
    otherKey: 'curso_id',
    as: 'cursosInscritos'
});
Course.belongsToMany(User, {
    through: Enrollment,
    foreignKey: 'curso_id',
    otherKey: 'estudiante_id',
    as: 'estudiantesInscritos'
});

// 3. Un Curso tiene muchas Tareas (1:N)
Course.hasMany(Task, { foreignKey: 'curso_id', as: 'tareas' });
Task.belongsTo(Course, { foreignKey: 'curso_id', as: 'curso' });

// 4. Una Tarea tiene muchas Entregas (1:N)
Task.hasMany(Submission, { foreignKey: 'tarea_id', as: 'entregas' });
Submission.belongsTo(Task, { foreignKey: 'tarea_id', as: 'tarea' });

// 5. Un Estudiante realiza muchas Entregas (1:N)
User.hasMany(Submission, { foreignKey: 'estudiante_id', as: 'entregas' });
Submission.belongsTo(User, { foreignKey: 'estudiante_id', as: 'estudiante' });

module.exports = {
    User,
    Course,
    Enrollment,
    Task,
    Submission
};