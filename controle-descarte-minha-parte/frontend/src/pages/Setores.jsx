import { useEffect, useState } from "react";
import PaginaLista from "../components/PaginaLista";
import { API } from "../api";

function Setores() {
  const [setores, setSetores] = useState([]);
  const [mensagem, setMensagem] = useState("Carregando...");

  // Quando a tela abre, busca os setores no back-end (que lê do MySQL)
  useEffect(() => {
    fetch(`${API}/setores`)
      .then((resposta) => {
        if (!resposta.ok) throw new Error("Erro no servidor");
        return resposta.json();
      })
      .then((dados) => {
        setSetores(dados);
        setMensagem(
          "Nenhum setor cadastrado. Clique em “+ Novo setor” para começar.",
        );
      })
      .catch(() => {
        setMensagem(
          "Não foi possível carregar os setores. Confira se o back-end está rodando.",
        );
      });
  }, []);

  async function excluir(id) {
    if (!window.confirm("Deseja excluir este setor?")) return;

    try {
      const resposta = await fetch(`${API}/setores/${id}`, {
        method: "DELETE",
      });
      const dados = await resposta.json();

      if (!resposta.ok) {
        window.alert(dados.erro);
        return;
      }

      setSetores(setores.filter((setor) => setor.id_setor !== id));
      
    } catch {
      window.alert(
        "Não foi possível falar com o servidor. Confira se o back-end está rodando.",
      );
    }
  }

  return (
    <PaginaLista
      ativo="cadastros"
      titulo="Setores"
      aoExcluir={excluir}
      textoBotao="+ Novo setor"
      linkEditar="/setores/editar"
      linkBotao="/setores/novo"
      colunas={["Nome", "Descrição"]}
      linhas={setores.map((setor) => [setor.nome, setor.descricao])}
      ids={setores.map((setor) => setor.id_setor)}
      mensagemVazia={mensagem}
    />
  );
}

export default Setores;
