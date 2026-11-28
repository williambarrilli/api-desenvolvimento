# API de desenvolvimento

API em Express para os alunos praticarem desenvolvimento por User Stories.
Nesta versão da US-2727, as tarefas são persistidas em JSON e o fluxo permanece em camadas:

```text
server -> controller -> logic -> repository -> data/tarefa.json
```

## Fluxo visual

```mermaid
flowchart LR
    cliente["Aluno ou curl"] -->|"HTTP"| servidor["src/server.js"]
    servidor --> controller["Controller"]
    controller --> logic["Logic"]
    logic --> repository["Repository"]
    repository <-->|"JSON"| banco[("data/tarefa.json")]
```

O controller traduz HTTP, a logic coordena o caso de uso e o repository
lê e grava o arquivo JSON. Cada camada tem uma responsabilidade clara.

## Pré-requisito

O projeto usa o módulo `node:sqlite`, disponível no Node.js **22.13 ou
superior**.

```bash
node --version
npm install
```

Ao iniciar, o Node pode mostrar um aviso `ExperimentalWarning` sobre SQLite.
Esse aviso é esperado e não impede a execução.

## Como executar

```bash
npm start
```

Durante o desenvolvimento:

```bash
npm run dev
```

Verifique o lint com:

```bash
npm run lint
```

A API ficará disponível em `http://localhost:3000`.

## Persistência

A atividade US-2727 exige `data/tarefa.json`. O repository de tarefas lê e grava esse arquivo. Os arquivos de SQLite foram mantidos para atividades posteriores.

## Endpoints de exemplo

### `GET /`

Retorna a primeira tarefa:

```bash
curl http://localhost:3000/
```

### `GET /tarefas`

Lista as tarefas:

```bash
curl http://localhost:3000/tarefas
```

### `POST /tarefas`

Cria uma tarefa com `titulo` obrigatório e não vazio. Os campos `descricao`, `prioridade` e `concluida` são opcionais. Retorna HTTP 201 ao criar e HTTP 400 para entrada inválida.

```bash
curl -X POST http://localhost:3000/tarefas -H 'Content-Type: application/json' -d '{"titulo":"Estudar POO"}'
```

## Exemplo direto do repository

O comando abaixo mostra `listar`, `criar`, `buscarPorId`, `atualizar` e
`remover` sem precisar iniciar o servidor:

```bash
npm run exemplo
```

## Organização do código

- `src/server.js`: configura o Express e registra as rotas.
- `src/controllers/tarefaController.js`: traduz requisições e respostas HTTP.
- `src/logic/tarefaLogic.js`: coordena o caso de uso.
- `src/models/tarefa.js`: modelo disponível para as próximas atividades.
- `src/database/conexao.js`: abre o banco e executa `data/banco.sql`.
- `src/repositories/tarefaRepository.js`: executa o CRUD de tarefas em JSON.
- `src/exemplo-repository.js`: demonstra o repository no terminal.
- `data/banco.sql`: define tabelas e dados iniciais.

## Sugestões de atividades

- Criar `GET /tarefas/:id` para buscar uma tarefa.
- Criar `PATCH /tarefas/:id` para atualizar uma tarefa.
- Criar `DELETE /tarefas/:id` para remover uma tarefa.
- Criar um `usuarioRepository` para a tabela `usuarios`.
- Adicionar testes automatizados para controller, logic e repository.
- Criar filtros por conclusão, prioridade ou usuário.
