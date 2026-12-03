# API de desenvolvimento

API em Express para os alunos praticarem desenvolvimento por User Stories.
O projeto mantém os dados em arquivos JSON e organiza os fluxos em camadas:

```text
server -> controller -> logic -> repository -> data/tarefa.json
```

## Fluxo visual

```mermaid
flowchart LR
    cliente["Aluno ou curl"] -->|"HTTP"| servidor["src/server.js"]
    servidor --> controller["Controller"]
    controller --> logic["Logic"]
    logic --> tarefaRepository["Tarefa repository"]
    tarefaRepository <-->|"JSON"| tarefas[("data/tarefa.json")]
    logic --> usuarioRepository["Usuário repository"]
    usuarioRepository <-->|"JSON"| usuarios[("data/usuarios.json")]
```

O controller traduz HTTP, a logic coordena o caso de uso e cada repository
gerencia sua persistência. Cada camada tem uma responsabilidade clara.

## Pré-requisito

```bash
npm install
```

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

As tarefas são lidas e gravadas em `data/tarefa.json`. O arquivo inclui as duas
tarefas iniciais da API; uma coleção vazia (`[]`) resulta em uma resposta vazia
no endpoint `GET /tarefas`. Os usuários são lidos e gravados em
`data/usuarios.json`, que também mantém os dois usuários iniciais.

## Endpoints de exemplo

### `GET /`

Retorna a primeira tarefa do banco:

```bash
curl http://localhost:3000/
```

### `GET /tarefas`

Lista as tarefas. Os parâmetros opcionais `concluida` (`true` ou `false`) e
`prioridade` (`baixa`, `media` ou `alta`) filtram os resultados; `busca`
pesquisa parcialmente no título, sem diferenciar maiúsculas de minúsculas. Os
filtros podem ser combinados:

```bash
curl http://localhost:3000/tarefas
curl "http://localhost:3000/tarefas?concluida=true"
curl "http://localhost:3000/tarefas?prioridade=alta"
curl "http://localhost:3000/tarefas?busca=express"
```

### `GET /tarefas/resumo`

Retorna os totais atuais de tarefas concluídas e pendentes, além da distribuição
por prioridade:

```bash
curl http://localhost:3000/tarefas/resumo
```

### `GET /tarefas/:id`

Consulta uma tarefa pelo identificador. Retorna `400` para um ID que não seja
um inteiro positivo e `404` quando não houver tarefa com o ID informado:

```bash
curl http://localhost:3000/tarefas/1
```

### `GET /usuarios/:id`

Consulta um usuário pelo identificador. Retorna `400` para um ID que não seja
um inteiro positivo e `404` quando não houver usuário com o ID informado:

```bash
curl http://localhost:3000/usuarios/1
```

### `POST /usuarios`

Cria um usuário com `nome` e `email`. Um e-mail já cadastrado, comparado sem
espaços externos e sem diferenciar maiúsculas de minúsculas, retorna `409`:

```bash
curl -X POST http://localhost:3000/usuarios `
  -H "Content-Type: application/json" `
  -d '{"nome":"Carlos","email":"carlos@email.com"}'
```

### `PATCH /tarefas/:id`

Atualiza parcialmente uma tarefa. Os campos aceitos são `titulo`, `descricao`,
`prioridade` (`baixa`, `media` ou `alta`) e `concluida` (booleano). Campos
omitidos permanecem inalterados:

```bash
curl -X PATCH http://localhost:3000/tarefas/1 `
  -H "Content-Type: application/json" `
  -d '{"concluida":true}'
```

### `DELETE /tarefas/:id`

Remove uma tarefa pelo identificador e retorna os dados removidos. Retorna
`404` quando não houver tarefa com o ID informado:

```bash
curl -X DELETE http://localhost:3000/tarefas/1
```

### `PATCH /tarefas/:id/concluir`

Marca a tarefa como concluída. A operação pode ser repetida sem criar novas
tarefas:

```bash
curl -X PATCH http://localhost:3000/tarefas/1/concluir
```

### `POST /tarefas`

Cria uma tarefa nova. Títulos existentes, comparados sem espaços externos e
sem diferenciar maiúsculas de minúsculas, retornam `409`:

```bash
curl -X POST http://localhost:3000/tarefas `
  -H "Content-Type: application/json" `
  -d '{"titulo":"Nova tarefa","descricao":"Descrição","prioridade":"media","concluida":false}'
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
- `src/controllers/usuarioController.js`: traduz consultas HTTP de usuários.
- `src/logic/tarefaLogic.js`: coordena o caso de uso.
- `src/logic/usuarioLogic.js`: coordena a consulta de usuários.
- `src/models/tarefa.js`: modelo disponível para as próximas atividades.
- `src/repositories/usuarioRepository.js`: executa o CRUD de usuários em JSON.
- `src/repositories/tarefaRepository.js`: executa o CRUD de tarefas em JSON.
- `src/exemplo-repository.js`: demonstra o repository no terminal.
- `data/tarefa.json`: coleção persistida de tarefas.
- `data/usuarios.json`: coleção persistida de usuários.

## Sugestões de atividades

- Criar `GET /tarefas/:id` para buscar uma tarefa.
- Criar `POST /tarefas` para cadastrar uma tarefa.
- Criar `PATCH /tarefas/:id` para atualizar uma tarefa.
- Criar `DELETE /tarefas/:id` para remover uma tarefa.
- Criar um `usuarioRepository` para a tabela `usuarios`.
- Adicionar testes automatizados para controller, logic e repository.
- Criar filtros por conclusão, prioridade ou usuário.
