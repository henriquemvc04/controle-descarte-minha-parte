import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Menu from "../components/Menu";
import { API } from "../api";

function NovoSetor() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [erro, setErro] = useState("");

  // Envia o setor para o back-end, que grava no MySQL
  async function salvar(evento) {
    evento.preventDefault();
    setErro("");

    try {
      const resposta = await fetch(`${API}/setores`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, descricao }),
      });
      const dados = await resposta.json();

      if (!resposta.ok) {
        setErro(dados.erro);
        return;
      }
      navigate("/setores");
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
          <h1>Novo setor</h1>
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
            <Link className="botao" to="/setores">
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

export default NovoSetor;
