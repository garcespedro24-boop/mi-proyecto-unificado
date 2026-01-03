const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("./sequelize"); // Importa tu conexión de Sequelize

const Category = sequelize.define("Category", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

module.exports = Category;
