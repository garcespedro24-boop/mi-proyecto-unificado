const express = require("express");
const router = express.Router();

const Note = require("../models/Note");
const Category = require("../models/Category");

// ===============================
// CREATE NOTE
// POST /api/notes
// ===============================
router.post("/", async (req, res) => {
  const { title, content, categoryIds = [] } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      error: "Título y contenido son obligatorios",
    });
  }

  try {
    const note = await Note.create({
      title,
      content,
      archived: false,
    });

    if (categoryIds.length > 0) {
      const categories = await Category.findAll({
        where: { id: categoryIds },
      });
      await note.setCategories(categories);
    }

    const result = await Note.findByPk(note.id, {
      include: { model: Category, through: { attributes: [] }, required: false },
    });

    res.status(201).json(result);
  } catch (err) {
    console.error("Error creando nota:", err);
    res.status(500).json({ error: "Error creando nota" });
  }
});

// ===============================
// LIST ACTIVE NOTES (con filtro)
// GET /api/notes
// GET /api/notes?categoryId=1
// GET /api/notes?categoryId=no-category
// ===============================
router.get("/", async (req, res) => {
  const { categoryId } = req.query;

  try {
    // ✅ 1) Sin filtro => todas las activas
    if (!categoryId) {
      const notes = await Note.findAll({
        where: { archived: false },
        include: { model: Category, through: { attributes: [] }, required: false },
        order: [["createdAt", "DESC"]],
      });
      return res.json(notes);
    }

    // ✅ 2) Sin categoría => activas con 0 categorías
    if (categoryId === "no-category") {
      const notes = await Note.findAll({
        where: { archived: false },
        include: { model: Category, through: { attributes: [] }, required: false },
        order: [["createdAt", "DESC"]],
      });

      const noCategory = notes.filter((n) => !n.Categories || n.Categories.length === 0);
      return res.json(noCategory);
    }

    // ✅ 3) Categoría específica => solo activas con esa categoría
    const notes = await Note.findAll({
      where: { archived: false },
      include: {
        model: Category,
        through: { attributes: [] },
        required: true, // 👈 SOLO notas que matcheen esa categoría
        where: { id: Number(categoryId) },
      },
      order: [["createdAt", "DESC"]],
    });

    return res.json(notes);
  } catch (err) {
    console.error("Error listando notas:", err);
    res.status(500).json({ error: "Error listando notas" });
  }
});

// ===============================
// LIST ARCHIVED NOTES
// GET /api/notes/archived
// ===============================
router.get("/archived", async (req, res) => {
  try {
    const notes = await Note.findAll({
      where: { archived: true },
      include: { model: Category, through: { attributes: [] }, required: false },
      order: [["createdAt", "DESC"]],
    });
    res.json(notes);
  } catch (err) {
    console.error("Error listando archivadas:", err);
    res.status(500).json({ error: "Error listando archivadas" });
  }
});

// ===============================
// UPDATE NOTE
// PUT /api/notes/:id
// ===============================
router.put("/:id", async (req, res) => {
  const { title, content, categoryIds = [] } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Título y contenido son obligatorios." });
  }

  try {
    const note = await Note.findByPk(req.params.id);
    if (!note) return res.status(404).json({ error: "Nota no encontrada" });

    note.title = title;
    note.content = content;
    await note.save();

    // ✅ IMPORTANTe: si viene categoryIds, actualiza incluso si viene vacío (para remover)
    const categories = await Category.findAll({
      where: { id: categoryIds },
    });
    await note.setCategories(categories);

    const result = await Note.findByPk(note.id, {
      include: { model: Category, through: { attributes: [] }, required: false },
    });

    res.json(result);
  } catch (err) {
    console.error("Error al actualizar la nota:", err);
    res.status(500).json({ error: "Hubo un error al actualizar la nota." });
  }
});

// ===============================
// DELETE NOTE
// DELETE /api/notes/:id
// ===============================
router.delete("/:id", async (req, res) => {
  try {
    const note = await Note.findByPk(req.params.id);
    if (!note) return res.status(404).json({ error: "Nota no encontrada" });

    await note.destroy();
    res.status(204).send();
  } catch (err) {
    console.error("Error eliminando nota:", err);
    res.status(500).json({ error: "Error eliminando nota" });
  }
});

// ===============================
// ARCHIVE / UNARCHIVE
// PATCH /api/notes/:id/archive
// ===============================
router.patch("/:id/archive", async (req, res) => {
  try {
    const note = await Note.findByPk(req.params.id);
    if (!note) return res.status(404).json({ error: "Nota no encontrada" });

    note.archived = !note.archived;
    await note.save();

    // ✅ devuelve con categorías también (mejor para el front)
    const result = await Note.findByPk(note.id, {
      include: { model: Category, through: { attributes: [] }, required: false },
    });

    res.json(result);
  } catch (err) {
    console.error("Error archivando/desarchivando:", err);
    res.status(500).json({ error: "Error archivando/desarchivando" });
  }
});

module.exports = router;
