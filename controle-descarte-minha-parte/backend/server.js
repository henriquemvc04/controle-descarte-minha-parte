require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
app.use(cors());
app.use(express.json());


const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// ---------- SETORES ----------

app.get("/api/setores", async (req, res) => {
  try {
    const [linhas] = await db.query(
      "SELECT id_setor, nome, descricao FROM setor ORDER BY nome",
    );
    res.json(linhas);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.get("/api/setores/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const [linhas] = await db.query(
      "SELECT id_setor, nome, descricao FROM setor WHERE id_setor = ?",
      [id],
    );

    if (linhas.length === 0) {
      return res.status(404).json({ erro: "Setor não encontrado." });
    }
    res.json(linhas[0]);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});


app.post("/api/setores", async (req, res) => {
  const { nome, descricao } = req.body;

  if (!nome || nome.trim() === "") {
    return res.status(400).json({ erro: "O nome do setor é obrigatório." });
  }

  if (nome.trim().length > 100) {
    return res
      .status(400)
      .json({ erro: "O nome do setor deve ter no máximo 100 caracteres." });
  }

  if (descricao && descricao.length > 200) {
    return res.status(400).json({
      erro: "A descrição do setor deve ter no máximo 200 caracteres.",
    });
  }

  try {
    const [resultado] = await db.query(
      "INSERT INTO setor (nome, descricao) VALUES (?, ?)",
      [nome.trim(), descricao || null],
    );
    res.status(201).json({
      id_setor: resultado.insertId,
      nome: nome.trim(),
      descricao: descricao || null,
    });
  } catch (erro) {
    if (erro.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ erro: "Já existe um setor com esse nome." });
    }
    res.status(500).json({ erro: erro.message });
  }
});

app.put("/api/setores/:id", async (req, res) => {
  const id = req.params.id;
  const { nome, descricao } = req.body;

  if (!nome || nome.trim() === "") {
    return res.status(400).json({ erro: "O nome do setor é obrigatório." });
  }

  if (nome.trim().length > 100) {
    return res
      .status(400)
      .json({ erro: "O nome do setor deve ter no máximo 100 caracteres." });
  }

  if (descricao && descricao.length > 200) {
    return res.status(400).json({
      erro: "A descrição do setor deve ter no máximo 200 caracteres.",
    });
  }

  try {
    const [resultado] = await db.query(
      "UPDATE setor SET nome = ?, descricao = ? WHERE id_setor = ?",
      [nome.trim(), descricao || null, id],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: "Setor não encontrado." });
    }

    res.json({ id_setor: id, nome: nome.trim(), descricao: descricao || null });
  } catch (erro) {
    if (erro.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ erro: "Já existe um setor com esse nome." });
    }
    res.status(500).json({ erro: erro.message });
  }
});

app.delete("/api/setores/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const [resultado] = await db.query("DELETE FROM setor WHERE id_setor = ?", [
      id,
    ]);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: "Setor não encontrado." });
    }
    res.json({ mensagem: "Setor excluído." });
  } catch (erro) {
    if (erro.code === "ER_ROW_IS_REFERENCED_2") {
      return res.status(409).json({
        erro: "Este setor já foi usado em descartes e não pode ser excluído.",
      });
    }
    res.status(500).json({ erro: erro.message });
  }
});

app.get("/api/locais", async (req, res) => {
  try {
    const [linhas] = await db.query(
      "SELECT id_local, nome, capacidade_maxima, descricao FROM local_armazenamento ORDER BY nome",
    );
    res.json(linhas);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.post("/api/locais", async (req, res) => {
  const { nome, capacidade_maxima, descricao } = req.body;

  if (!nome || nome.trim() === "") {
    return res.status(400).json({ erro: "O nome do local é obrigatório." });
  }

  if (nome.trim().length > 100) {
    return res
      .status(400)
      .json({ erro: "O nome do local deve ter no máximo 100 caracteres." });
  }

  if (descricao && descricao.length > 200) {
    return res.status(400).json({
      erro: "A descrição do local deve ter no máximo 200 caracteres.",
    });
  }

  const capacidade = Number(capacidade_maxima);

  if (Number.isNaN(capacidade) || capacidade <= 0 || capacidade > 99999999.99) {
    return res
      .status(400)
      .json({ erro: "A capacidade máxima deve ser um número maior que zero e no máximo 99.999.999,99." });
  }

  try {
    const [resultado] = await db.query(
      "INSERT INTO local_armazenamento (nome, capacidade_maxima, descricao) VALUES (?, ?, ?)",
      [nome.trim(), capacidade, descricao || null],
    );
    res.status(201).json({
      id_local: resultado.insertId,
      nome: nome.trim(),
      capacidade_maxima,
      descricao: descricao || null,
    });
  } catch (erro) {
    if (erro.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ erro: "Já existe um local com esse nome." });
    }
    res.status(500).json({ erro: erro.message });
  }
});

app.get("/api/locais/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const [linhas] = await db.query(
      "SELECT id_local, nome, capacidade_maxima, descricao FROM local_armazenamento WHERE id_local = ?",
      [id],
    );

    if (linhas.length === 0) {
      return res.status(404).json({ erro: "Local não encontrado." });
    }
    res.json(linhas[0]);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.put("/api/locais/:id", async (req, res) => {
  const id = req.params.id;
  const { nome, capacidade_maxima, descricao } = req.body;
  const capacidade = Number(capacidade_maxima);

  if (!nome || nome.trim() === "") {
    return res.status(400).json({ erro: "O nome do local é obrigatório." });
  }

  if (nome.trim().length > 100) {
    return res
      .status(400)
      .json({ erro: "O nome do local deve ter no máximo 100 caracteres." });
  }

  if (descricao && descricao.length > 200) {
    return res.status(400).json({
      erro: "A descrição do local deve ter no máximo 200 caracteres.",
    });
  }

  if (Number.isNaN(capacidade) || capacidade <= 0 || capacidade > 99999999.99) {
    return res
      .status(400)
      .json({ erro: "A capacidade máxima deve ser um número maior que zero e no máximo 99.999.999,99." });
  }

  try {
    const [resultado] = await db.query(
      "UPDATE local_armazenamento SET nome = ?, capacidade_maxima = ?, descricao = ? WHERE id_local = ?",
      [nome.trim(), capacidade, descricao || null, id],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: "Local não encontrado." });
    }

    res.json({
      id_local: id,
      nome: nome.trim(),
      capacidade_maxima: capacidade,
      descricao: descricao || null,
    });
  } catch (erro) {
    if (erro.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ erro: "Já existe um local com esse nome." });
    }
    res.status(500).json({ erro: erro.message });
  }
});

app.delete("/api/locais/:id", async (req, res) => {
  const id = req.params.id;

  try {
    const [resultado] = await db.query(
      "DELETE FROM local_armazenamento WHERE id_local = ?",
      [id],
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ erro: "Local não encontrado." });
    }
    res.json({ mensagem: "Local excluído." });
  } catch (erro) {
    if (erro.code === "ER_ROW_IS_REFERENCED_2") {
      return res.status(409).json({
        erro: "Este local já foi usado em descartes e não pode ser excluído.",
      });
    }
    res.status(500).json({ erro: erro.message });
  }
});

app.listen(process.env.PORT, () => {
  console.log("Servidor rodando na porta " + process.env.PORT);
});
