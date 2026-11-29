# API de desenvolvimento

API em Express para os alunos praticarem desenvolvimento por User Stories.
O projeto usa SQLite e mantém o fluxo em camadas:

```text
server -> controller -> logic -> repository -> data/banco.db
```

## Fluxo visual

```mermaid
flowchart LR
    cliente["Aluno ou curl"] -->|"HTTP"| servidor["src/server.js"]
    servidor --> controller["Controller"]
    controller --> logic["Logic"]
    logic --> repository["Repository"]
    repository <-->|"SQL"| banco[("data/banco.db")]
```

O controller traduz HTTP, a logic coordena o caso de uso e o repository
executa os comandos SQL. Cada camada tem uma responsabilidade clara.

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

### Filtro por conclusão (atividade 2766)

```bash
curl "http://localhost:3000/tarefas?concluida=true"
curl "http://localhost:3000/tarefas?concluida=false"
curl "http://localhost:3000/tarefas?concluida=abc"
```

`true` lista somente tarefas concluídas e `false` somente pendentes.
Ambos retornam HTTP 200 e um array (vazio quando não há resultados).
Outros valores retornam HTTP 400. Sem o parâmetro, todas as tarefas são listadas.
O filtro é somente de leitura e retorna `concluida` como booleano.

## Atividade 2767 — Filtro por prioridade

- `GET /tarefas?prioridade=baixa`
- `GET /tarefas?prioridade=media`
- `GET /tarefas?prioridade=alta`

Valores válidos retornam HTTP 200 e um array; outros retornam HTTP 400.
Também é possível combinar os filtros, por exemplo `GET /tarefas?concluida=false&prioridade=baixa`.
As consultas são parametrizadas e não alteram os dados.

## Atividade 2768 — Pesquisa por título

`GET /tarefas?busca=texto` pesquisa parcialmente no título, sem distinguir maiúsculas e minúsculas. Retorna HTTP 200 e um array, inclusive vazio quando não há correspondência. A busca é literal, parametrizada e pode ser combinada com conclusão e prioridade.

## Atividade 2769 — Impedir tarefas duplicadas

`POST /tarefas` retorna HTTP 201 para um título novo e HTTP 409 para um título já existente, ignorando maiúsculas, minúsculas e espaços nas extremidades. A tarefa original permanece intacta. A regra está na logic e a consulta parametrizada no repository.

## Atividade 2770 — Consultar resumo das tarefas

`GET /tarefas/resumo` retorna HTTP 200 com as contagens atuais do banco, sem alterar os dados. Exemplo com os registros iniciais:

```json
{"total":3,"concluidas":1,"pendentes":2,"porPrioridade":{"baixa":1,"media":1,"alta":1}}
```

A rota está registrada antes de eventuais rotas parametrizadas por ID. As contagens são calculadas no repository com SQL fixo e parâmetros. Em um banco sem tarefas, todas as contagens são zero.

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
- `src/exemplo-repository.js`: demonstra o repository no terminal.
- `data/banco.sql`: define tabelas e dados iniciais.

## Sugestões de atividades

- Criar `GET /tarefas/:id` para buscar uma tarefa.
- Criar `PATCH /tarefas/:id` para atualizar uma tarefa.
- Criar `DELETE /tarefas/:id` para remover uma tarefa.
- Criar um `usuarioRepository` para a tabela `usuarios`.
- Adicionar testes automatizados para controller, logic e repository.
- Criar filtros por conclusão, prioridade ou usuário.

## Atividade 2771 — Criar usuário

`POST /usuarios` recebe `nome` e `email` obrigatórios. Exemplo:

```json
{"nome":"Maria","email":"maria@email.com"}
```

Retorna HTTP 201 com `id` gerado pelo SQLite, `nome` e `email`.
Dados inválidos retornam HTTP 400; e-mail já cadastrado retorna HTTP 409 (atividade 2774). A validação fica
na logic e o SQL parametrizado no repository, utilizando a tabela `usuarios`.

## Atividade 2772 — Listar usuários

`GET /usuarios` retorna HTTP 200 e um array JSON com todos os usuários
persistidos, contendo somente `id`, `nome` e `email`. Sem registros, retorna
`[]`. A leitura usa uma consulta SQL fixa no repository, sem entrada externa
ou montagem dinâmica de SQL.

### Atividade 2773 — Buscar usuário por ID

`GET /usuarios/:id` retorna HTTP 200 com `id`, `nome` e `email` para um usuário existente. IDs que não representam inteiros positivos seguros retornam HTTP 400; IDs válidos sem registro retornam HTTP 404. A consulta é somente leitura e utiliza SQL parametrizado no repository.

## Atividade 2774 — Impedir e-mail de usuário duplicado

`POST /usuarios` retorna HTTP 409 quando o e-mail já existe, ignorando espaços nas extremidades e diferenças entre maiúsculas e minúsculas. O usuário original permanece preservado. A regra fica na logic, com consulta SQL parametrizada no repository. E-mails novos continuam retornando HTTP 201.

### Atividade 2775
`POST /tarefas` exige `usuarioId` inteiro positivo. Ausente ou inválido: 400; usuário inexistente: 404; criação válida: 201 com `usuarioId`. Tarefas antigas são preservadas, com vínculo inicialmente nulo.

## Atividade 2776 — Listar tarefas de um usuário

`GET /usuarios/:id/tarefas` retorna HTTP 200 com um array contendo somente as tarefas do usuário existente (ou `[]` se não possuir tarefas). ID inválido retorna HTTP 400; usuário inexistente retorna HTTP 404. A consulta parametrizada é somente leitura e converte `concluida` para booleano.

## Atividade 2778 — Transferir tarefa para outro usuário

`PATCH /tarefas/:id/usuario` recebe `{"usuarioId":2}` e retorna HTTP 200 com a tarefa atualizada. ID inválido ou usuarioId ausente/inválido retorna 400; tarefa ou usuário inexistente retorna 404. Somente o vínculo é alterado, com SQL parametrizado no repository.

### Atividade 2779 — Excluir usuário com regras

`DELETE /usuarios/:id`: retorna 200 quando o usuário sem tarefas é excluído, 409 se possui tarefas, 404 se não existe e 400 se o ID é inválido. As tarefas não são removidas.

## Atividade 2780 — Consultar resumo do usuário

`GET /usuarios/:id/resumo` retorna HTTP 200 com `total`, `concluidas`, `pendentes` e `porPrioridade` (`baixa`, `media`, `alta`), considerando somente as tarefas do usuário. Usuário sem tarefas recebe contagens zeradas. ID inválido retorna 400; usuário inexistente retorna 404. A consulta é parametrizada e somente leitura.

## Atividade 2894 — Limitar a descrição da tarefa no model

`POST /tarefas` instancia `new Tarefa` na logic. A descrição opcional (ausente, nula, vazia ou só espaços) é persistida como `null`. Textos são aparados e limitados a 200 caracteres após remover espaços das extremidades. Valores não textuais (exceto `null`) e textos acima do limite retornam HTTP 400 por validação no model.

## Atividade 2895 — Recusar título só com números

O model `Tarefa` rejeita títulos compostos exclusivamente por dígitos após `trim()`. POST e PATCH `/tarefas/:id` utilizam o mesmo construtor e retornam HTTP 400 para esses títulos. Títulos com letras e números continuam válidos. PATCH preserva campos não enviados; o vínculo continua sendo alterado pela rota específica `/tarefas/:id/usuario`.
