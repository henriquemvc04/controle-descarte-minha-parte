// Trecho do projeto em grupo: rota GET /api/descartes (consulta com filtros).
// Depende das tabelas registro_descarte, item_descarte, residuo e setor do banco completo,
// por isso não roda sozinha neste repositório.

app.get("/api/descartes", async (req, res) => {
  const { inicio, fim, setor, tipo } = req.query;

  const condicoes = [];
  const valores = [];

  if (inicio) {
    condicoes.push("d.data_geracao >= ?");
    valores.push(inicio);
  }

  if (fim) {
    condicoes.push("d.data_geracao <= ?");
    valores.push(fim);
  }

  if (setor) {
    condicoes.push("d.id_setor = ?");
    valores.push(setor);
  }

  if (tipo) {
    condicoes.push(
      `EXISTS (SELECT 1 FROM item_descarte i
             INNER JOIN residuo r ON i.id_residuo = r.id_residuo
             WHERE i.id_descarte = d.id_descarte AND r.id_tipo_residuo = ?)`,
    );
    valores.push(tipo);
  }

  const where = condicoes.length > 0 ? "WHERE " + condicoes.join(" AND ") : "";

  try {
    const [descartes] = await db.query(
      `SELECT d.id_descarte,
              DATE_FORMAT(d.data_geracao, '%Y-%m-%d') AS data_geracao,
              d.status, d.observacao,
              s.nome AS setor_nome,
              l.nome AS local_nome,
              u.nome AS responsavel_nome
       FROM registro_descarte d
       INNER JOIN setor s ON d.id_setor = s.id_setor
       INNER JOIN local_armazenamento l ON d.id_local = l.id_local
       INNER JOIN usuario u ON d.id_usuario = u.id_usuario
       ${where}
       ORDER BY d.data_geracao DESC, d.id_descarte DESC`,
      valores,
    );

    const [itens] = await db.query(
      `SELECT i.id_descarte, i.quantidade, r.nome AS residuo_nome, r.unidade_medida
       FROM item_descarte i
       INNER JOIN residuo r ON i.id_residuo = r.id_residuo
       ORDER BY r.nome`,
    );

    const resultado = descartes.map((descarte) => ({
      ...descarte,
      itens: itens.filter((item) => item.id_descarte === descarte.id_descarte),
    }));

    res.json(resultado);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});
