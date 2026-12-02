# API de desenvolvimento

API em Express para os alunos praticarem desenvolvimento por User Stories.
O projeto usa um arquivo JSON e mantém o fluxo em camadas.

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
    repository <-->|"JSON"| arquivo[("data/tarefa.json")]
```

O controller traduz HTTP, a logic coordena o caso de uso e o repository
lê e grava o arquivo de tarefas.

## Pré-requisito

Use Node.js **22.13 ou superior**.

```bash
node --version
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

## Arquivo de tarefas

O arquivo `data/tarefa.json` guarda as tarefas como um array JSON. O repository
também lê arquivos antigos que contêm uma única tarefa como objeto e os converte
ao gravar.

## Endpoints de exemplo

### `GET /`

Retorna a tarefa de ID 1.

```bash
curl http://localhost:3000/
```

### `GET /tarefas`

Lista as tarefas:

```bash
curl http://localhost:3000/tarefas
```

Use `busca` para encontrar tarefas por trecho do título, sem diferenciar
maiúsculas de minúsculas.

### `POST /tarefas`

Cria uma tarefa e retorna HTTP 201 com o registro salvo e o ID gerado pela API.
Envie `titulo` no JSON. Os campos `descricao`, `prioridade` e `concluida` são
opcionais. Seus valores padrão são texto vazio, `media` e `false`. Título ausente
ou vazio e campos inválidos retornam HTTP 400.
Se já existir uma tarefa com o mesmo título, ignorando maiúsculas, minúsculas
e espaços nas pontas, o cadastro retorna HTTP 409 e preserva o registro original.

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
- `src/models/tarefa.js`: valida os dados da tarefa.
- `src/repositories/tarefaRepository.js`: lê e grava o JSON no CRUD de tarefas.
- `src/exemplo-repository.js`: demonstra o repository no terminal.
- `data/tarefa.json`: guarda as tarefas.

## Sugestões de atividades

- Criar `GET /tarefas/:id` para buscar uma tarefa.
- Criar `PATCH /tarefas/:id` para atualizar uma tarefa.
- Criar `DELETE /tarefas/:id` para remover uma tarefa.
- Adicionar testes automatizados para controller, logic e repository.
- Criar filtros por conclusão, prioridade ou usuário.
