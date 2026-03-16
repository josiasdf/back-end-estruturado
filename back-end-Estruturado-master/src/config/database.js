// Use o 'S' maiúsculo para a biblioteca e 's' minúsculo para a sua conexão
const { Sequelize, DataTypes } = require('sequelize'); 

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    logging: false,
  }
);

module.exports = sequelize;