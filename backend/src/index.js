const express = require("express");
const cors = require("cors");

const notesRoutes = require("./routes/notes");
const categoriesRoutes = require("./routes/categories");

const sequelize = require("./models/sequelize");

// ✅ Importa los modelos como variables (para usarlos)
const Note = require("./models/Note");
const Category = require("./models/Category");

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// rutas
app.use("/api/notes", notesRoutes);
app.use("/api/categories", categoriesRoutes);

// health check
app.get("/", (req, res) => {
  res.send("API Backend funcionando");
});

// ✅ Crea categorías por defecto si NO existen
// Crea categorías por defecto si NO existen
async function createDefaultCategories() {
  try {
    // Elimina todas las categorías para asegurarnos de que no haya duplicados
  await Category.findOrCreate({ where: { name } });

    // Luego crea las categorías predeterminadas
    await Category.bulkCreate([
      { name: "Trabajo" },
      { name: "Personal" },
      { name: "Importante" },
      { name: "Estudio" },
      { name: "Finanzas" },
      { name: "Salud" },
      { name: "Ideas" },
      { name: "Compras" },
      { name: "Urgente" },
      { name: "Otros" },
    ]);

    console.log("✅ Categorías predeterminadas creadas");
  } catch (err) {
    console.error("Error creando categorías predeterminadas:", err);
  }
}


// sync y levantar server
sequelize
  .sync()
  .then(async () => {
    console.log("Base de datos sincronizada");

    // ✅ crea las categorías después de sync
    await createDefaultCategories();

    app.listen(port, () => {
      console.log(`Servidor backend corriendo en http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Error al sincronizar:", err);
  });
