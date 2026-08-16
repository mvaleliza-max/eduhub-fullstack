const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const User = require('./User');
const Course = require('./Course');

const Enrollment = sequelize.define('Enrollment', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    estudiante_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'usuarios',
            key: 'id'
        }
    },
    curso_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'cursos',
            key: 'id'
        }
    }
}, {
    tableName: 'inscripciones',
    timestamps: false,
    updatedAt: false, // Desactiva updated_at si la tabla no lo requiere
    indexes: [
        {
            // Evita que un mismo estudiante se inscriba dos veces al mismo curso
            unique: true,
            fields: ['estudiante_id', 'curso_id']
        }
    ]
});

// Definición de Relaciones Muchos a Muchos (N:M)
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
    as: 'estudiantes'
});

module.exports = Enrollment;