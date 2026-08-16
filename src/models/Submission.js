const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Submission = sequelize.define('Submission', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    tarea_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    estudiante_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    archivo_url: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    calificacion: {
        type: DataTypes.DECIMAL(4, 2),
        allowNull: true
    },
    comentario: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'entregas',
    updatedAt: false
});

module.exports = Submission;