# Controle de Descarte de Resíduos: minha parte

Este repositório reúne **apenas a parte que desenvolvi** no projeto acadêmico em grupo *Sistema de Controle de Descarte de Resíduos* (PUC Minas, Análise e Desenvolvimento de Sistemas, 2026/2). O sistema completo foi feito por uma equipe de 5 pessoas com Scrum e GitHub, e o código dos colegas não está aqui.

## O que eu fiz

- **Setores:** CRUD completo (API e telas).
- **Locais de armazenamento:** CRUD completo (API e telas), com validação da capacidade.
- **Consulta de descartes:** filtros por período, setor e tipo de resíduo na rota `GET /api/descartes` e na tela de consulta.

## Destaques técnicos

- API REST em **Node.js + Express** com **MySQL** (`mysql2`), usando consultas parametrizadas (`?`) para evitar SQL Injection.
- Validação de dados e respostas HTTP adequadas: `400` (dados inválidos), `404` (não encontrado), `409` (nome duplicado ou registro em uso) e `500`.
- Filtros combinados com `WHERE` montado dinamicamente e `EXISTS` para o tipo de resíduo (`backend/consulta-descartes.js`).
- Interface em **React** com `useState`, `useEffect`, `useParams`, `useNavigate`, formulários controlados e consumo da API com `fetch`.

## Estrutura

```
backend/
  server.js               API de Setores e Locais (roda sozinha)
  consulta-descartes.js   trecho da consulta de descartes (depende do banco completo)
  .env.example            modelo das variáveis de ambiente
bd/
  setor_e_local.sql       tabelas usadas pelo CRUD
frontend/src/pages/       telas de Setores e Locais (listar, novo, editar)
```

As telas usam componentes compartilhados do projeto em grupo (`PaginaLista`, `Menu`, `api.js`) que não estão incluídos aqui.

## Como rodar a API

1. Crie um banco no MySQL e execute `bd/setor_e_local.sql`.
2. Em `backend/`, copie `.env.example` para `.env` e preencha com os dados do seu banco.
3. Rode `npm install` e depois `node server.js`.
4. Teste em `http://localhost:3000/api/setores` e `http://localhost:3000/api/locais`.

## Tecnologias

Node.js, Express, MySQL, React, JavaScript, Git e GitHub.
