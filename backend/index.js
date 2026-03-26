const express = require("express");
const cors = require("cors");
const categoriasRouter = require("./routes/categorias");
const marcasRouter = require("./routes/marcas");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/productos-por-categoria", categoriasRouter);
app.use("/api/productos-por-marca", marcasRouter);

app.listen(3000, () => {
  console.log("Backend corriendo en http://localhost:3000");
});