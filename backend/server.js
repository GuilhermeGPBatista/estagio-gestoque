const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = require("./db");

db.query("SELECT NOW()")
  .then(() => console.log("Banco conectado ✅"))
  .catch(err => console.error(err));

const produtosRoutes = require("./routes/produtos");
app.use("/produtos", produtosRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});