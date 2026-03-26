const express = require("express");
const router = express.Router();
const { getCantidadPorMarca } = require("../src/productoService");

router.get("/", async (req, res) => {
  try {
    const data = await getCantidadPorMarca();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener marcas" });
  }
});

module.exports = router;