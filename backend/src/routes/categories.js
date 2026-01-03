const express = require("express");
const router = express.Router();
const Category = require("../models/Category");

// GET /api/categories
router.get("/", async (req, res) => {
  try {
    const categories = await Category.findAll({ order: [["name", "ASC"]] });
    res.json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error listando categorías" });
  }
});

// POST /api/categories
router.post("/", async (req, res) => {
  const { name } = req.body;
  if (!name || !name.trim()) return res.status(400).json({ error: "name es obligatorio" });

  try {
    const cat = await Category.create({ name: name.trim() });
    res.status(201).json(cat);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creando categoría" });
  }
});

module.exports = router;
