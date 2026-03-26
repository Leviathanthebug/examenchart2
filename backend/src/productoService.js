const db = require("./db");

async function getPromedioPorCategoria() {
  const [rows] = await db.query(`
    SELECT category_code AS category, AVG(value) AS promedio
    FROM producto
    GROUP BY category_code
  `);
  return rows;
}

async function getCantidadPorMarca() {
  const [rows] = await db.query(`
    SELECT brand_code AS marca, COUNT(*) AS cantidad
    FROM producto
    GROUP BY brand_code
  `);
  return rows;
}

module.exports = { getPromedioPorCategoria, getCantidadPorMarca };