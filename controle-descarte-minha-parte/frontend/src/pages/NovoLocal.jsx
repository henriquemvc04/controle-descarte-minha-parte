import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Menu from "../components/Menu";
import { API } from "../api";

function NovoLocal() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [capacidade, setCapacidade] = useState("");
  const [erro, setErro] = useState("");

  // Envia o setor para o back-end, que grava no MySQL
  async function salvar(evento) {
    evento.preventDefault();
    setErro("");

    try {
      const resposta = await fetch(`${API}/locais`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome,
          capacidade_maxima: capacidade,
          descricao,
        }),
      });
      const dados = await resposta.json();

      if (!resposta.ok) {
        setErro(dados.erro);
        return;
      }
      navigate("/locais");
    } catch {
      setErro(
        "Não foi possível falar com o servidor. Confira se o back-end está rodando.",
      );
    }
  }

  return (
    <>
      <Menu ativo="cadastros" />

      <main>
        <div className="topo">
          <h1>Novo Local</h1>
        </div>

        <form onSubmit={salvar}>
          <div className="campos">
            <div>
              <label htmlFor="nome">Nome *</label>
              <input
                id="nome"
                name="nome"
                maxLength={100}
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="capacidade">Capacidade máxima *</label>
              <input
                onKeyDown={(e) => {
                  if (["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
                }}
                id="capacidade"
                className="sem-setas"
                name="capacidade"
                type="number"
                min="0"
                step="0.01"
                required
                value={capacidade}
                onChange={(e) => setCapacidade(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="descricao">Descrição</label>
              <input
                id="descricao"
                name="descricao"
                maxLength={200}
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
              />
            </div>
          </div>

          {erro && (
            <p className="aviso" style={{ color: "var(--vermelho)" }}>
              {erro}
            </p>
          )}

          <div className="botoes">
            <Link className="botao" to="/locais">
              Cancelar
            </Link>
            <button className="botao principal" type="submit">
              Salvar
            </button>
          </div>
        </form>
      </main>
    </>
  );
}

export default NovoLocal;
