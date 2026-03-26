const express = require("express");
const router = express.Router();
const { getPromedioPorCategoria } = require("../src/productoService");

router.get("/", async (req, res) => {
  try {
    const data = await getPromedioPorCategoria();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener categorías" });
  }
});

module.exports = router;