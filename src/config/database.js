const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST || '127.0.0.1',
        dialect: 'mysql',
        dialectModule: require('mysql2'),
        logging: false,
        dialectOptions: {
            // Ignora la restricción de ceros en fechas de MySQL
            dateStrings: true,
            typeCast: true
        }
    }
);

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexión a la base de datos MySQL establecida.');

        // Sincroniza los modelos sin alterar registros antiguos corruptos
        await sequelize.sync({ alter: true });
        console.log('Tablas sincronizadas correctamente.');
    } catch (error) {
        console.error('Error al conectar/sincronizar la base de datos:', error.message);
    }
};

module.exports = { sequelize, connectDB };