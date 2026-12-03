# API de desenvolvimento — US-2762

Persistência: SQLite (node:sqlite).

Node 22.13+, `npm install`, `npm start`.

Fluxo server → controller → logic → repository.

Rotas: GET/POST /tarefas, GET/PATCH/DELETE /tarefas/:id, PATCH /tarefas/:id/concluir, GET /tarefas/resumo, filtros concluida, prioridade, busca e usuarioId. GET/POST /usuarios, GET/DELETE /usuarios/:id, GET /usuarios/:id/tarefas e /resumo, PATCH /tarefas/:id/usuario.
