// backend/src/models/sequelize.js
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./database.sqlite",  // Archivo persistente de SQLite
});

module.exports = sequelize;
