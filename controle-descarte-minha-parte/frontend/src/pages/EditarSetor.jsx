import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { API } from "../api";
import Menu from '../components/Menu'

function EditarSetor() {
  const { id } = useParams();
  const navigate = useNavigate()
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch(`${API}/setores/${id}`)
      .then((resposta) => resposta.json())
      .then((dados) => {
        setNome(dados.nome);
        setDescricao(dados.descricao || "");
      });
  }, [id]);

  async function salvar(evento) {
  evento.preventDefault()
  setErro('')

  try {
      const resposta = await fetch(`${API}/setores/${id}`, {
        method: "PUT",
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
        <h1>Editar Setor</h1>
      </div>

      <form onSubmit={salvar}>
        <div className="campos">
          <div>
            <label htmlFor="nome">Nome *</label>
           <input id="nome" name="nome" maxLength={100} required value={nome} onChange={(e) => setNome(e.target.value)} />
          </div>
          <div>
              <label htmlFor="descricao">Descrição</label>
              <input id="descricao" name="descricao" maxLength={200} value={descricao} onChange={(e) => setDescricao(e.target.value)} />
          </div>
        </div>

         {erro && <p className="aviso" style={{ color: 'var(--vermelho)' }}>{erro}</p>}

          <div className="botoes">
            <Link className="botao" to="/setores">Cancelar</Link>
            <button className="botao principal" type="submit">Salvar</button>
          </div>
          
      </form>
    </main>
  </>
)}

export default EditarSetor;
