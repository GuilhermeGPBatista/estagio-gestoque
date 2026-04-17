const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", async (req, res) => {
  const { nome, categoria, quantidade, estoque_min, validade } = req.body;

  const result = await db.query(
    "INSERT INTO produtos (nome, categoria, quantidade, estoque_min, validade) VALUES ($1,$2,$3,$4,$5) RETURNING *",
    [nome, categoria, quantidade, estoque_min, validade]
  );

  res.json(result.rows[0]);
});

router.get("/", async (req, res) => {
  const result = await db.query("SELECT * FROM produtos ORDER BY id DESC");
  res.json(result.rows);
});

router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { nome, categoria, quantidade, estoque_min, validade } = req.body;

  const result = await db.query(
    "UPDATE produtos SET nome=$1, categoria=$2, quantidade=$3, estoque_min=$4, validade=$5 WHERE id=$6 RETURNING *",
    [nome, categoria, quantidade, estoque_min, validade, id]
  );

  res.json(result.rows[0]);
});

router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  await db.query("DELETE FROM produtos WHERE id=$1", [id]);

  res.json({ mensagem: "Deletado" });
});

module.exports = router;