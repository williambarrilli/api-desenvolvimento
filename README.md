# API de desenvolvimento

API em Express para os alunos praticarem desenvolvimento por User Stories.
As rotas de tarefas usam SQLite. As rotas de usuários usam
`data/usuarios.json`. Ambos os fluxos seguem as mesmas camadas.

```text
server -> controller -> logic -> repository -> dados
```

## Fluxo visual

```mermaid
flowchart LR
    cliente["Aluno ou curl"] -->|"HTTP"| servidor["src/server.js"]
    servidor --> controller["Controller"]
    controller --> logic["Logic"]
    logic --> repository["Repository"]
    repository <-->|"SQL"| banco[("data/banco.db")]
    repository <-->|"JSON"| arquivo[("data/usuarios.json")]
```

O controller traduz HTTP, a logic coordena o caso de uso e o repository
acessa os dados.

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

## Banco de dados

O arquivo `data/banco.sql` cria as tabelas e os dados iniciais. A conexão
(`src/database/conexao.js`) executa esse script sempre que a API inicia.

- `CREATE TABLE IF NOT EXISTS` não recria tabelas existentes.
- `INSERT OR IGNORE` não duplica os dados iniciais.
- `data/banco.db` é criado automaticamente e não deve ser versionado.

Para voltar aos dados iniciais, pare a API, remova `data/banco.db` e inicie
novamente.

## Endpoints de exemplo

### `GET /`

Retorna a primeira tarefa do banco:

```bash
curl http://localhost:3000/
```

### `GET /tarefas`

Lista as tarefas:

```bash
curl http://localhost:3000/tarefas
```

### `GET /usuarios/:id`

Lê `data/usuarios.json` e retorna `id`, `nome` e `email` com HTTP 200.
Um ID inválido retorna HTTP 400 e um usuário inexistente retorna HTTP 404.

```bash
curl http://localhost:3000/usuarios/1
```

### `POST /usuarios`

Cria um usuário com `nome` e `email` e retorna os dados gravados com HTTP 201.
O e-mail é salvo em minúsculas e sem espaços nas pontas. Um e-mail duplicado,
mesmo com outra caixa ou espaços nas pontas, retorna HTTP 409 e preserva o
cadastro original. Entradas inválidas retornam HTTP 400.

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
- `src/repositories/tarefaRepository.js`: executa o SQL do CRUD de tarefas.
- `src/repositories/usuarioRepository.js`: lê e grava usuários no arquivo JSON.
- `src/exemplo-repository.js`: demonstra o repository no terminal.
- `data/banco.sql`: define tabelas e dados iniciais.

## Sugestões de atividades

- Criar `GET /tarefas/:id` para buscar uma tarefa.
- Criar `POST /tarefas` para cadastrar uma tarefa.
- Criar `PATCH /tarefas/:id` para atualizar uma tarefa.
- Criar `DELETE /tarefas/:id` para remover uma tarefa.
- Adicionar testes automatizados para controller, logic e repository.
- Criar filtros por conclusão, prioridade ou usuário.
