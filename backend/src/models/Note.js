// backend/src/models/Note.js
const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("./sequelize");
const Category = require("./Category"); // Asegúrate de importar el modelo Category

const Note = sequelize.define("Note", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  archived: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
});

// Relación N:M entre Note y Category
Note.belongsToMany(Category, { through: "NoteCategories" });  // Many-to-many relationship
Category.belongsToMany(Note, { through: "NoteCategories" });  // Both sides of the relation

module.exports = Note;
