import PaginaLista from "../components/PaginaLista";
import { useEffect, useState } from "react";
import { API } from "../api";

function Locais() {
  const [locais, setLocais] = useState([]);
  const [mensagem, setMensagem] = useState("Carregando...");

  useEffect(() => {
    fetch(`${API}/locais`)
      .then((resposta) => {
        if (!resposta.ok) throw new Error("Erro no servidor");
        return resposta.json();
      })
      .then((dados) => {
        setLocais(dados);
        setMensagem(
          "Nenhum local cadastrado. Clique em “+ Novo local” para começar.",
        );
      })
      .catch(() => {
        setMensagem(
          "Não foi possível carregar os locais. Confira se o back-end está rodando.",
        );
      });
  }, []);

    async function excluir(id) {
    if (!window.confirm("Deseja excluir este local?")) return;

    try {
      const resposta = await fetch(`${API}/locais/${id}`, {
        method: "DELETE",
      });
      const dados = await resposta.json();

      if (!resposta.ok) {
        window.alert(dados.erro);
        return;
      }

      setLocais(locais.filter((local) => local.id_local !== id))
      
    } catch {
      window.alert(
        "Não foi possível falar com o servidor. Confira se o back-end está rodando.",
      );
    }
  }

  return (
    <PaginaLista
      ativo="cadastros"
      titulo="Locais de armazenamento"
      textoBotao="+ Novo local"
      linkBotao="/locais/novo"
      aoExcluir={excluir}
      linkEditar="/locais/editar"
      colunas={["Nome", "Capacidade máx.", "Descrição"]}
      linhas={locais.map((local) => [
        local.nome,
        local.capacidade_maxima,
        local.descricao,
      ])}
      ids={locais.map((local) => local.id_local)}
      mensagemVazia={mensagem}
    />
  );
}

export default Locais;
