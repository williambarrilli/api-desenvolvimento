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

Sem filtro, retorna todas as tarefas. Use `prioridade=baixa`,
`prioridade=media` ou `prioridade=alta` para retornar somente as tarefas
com a prioridade escolhida. Consultas válidas retornam HTTP 200 e um array
(vazio quando não há resultados). Um valor inválido retorna HTTP 400.

```bash
curl http://localhost:3000/tarefas
curl "http://localhost:3000/tarefas?prioridade=alta"
```

Use `busca` para pesquisar um trecho literal do título sem diferenciar
maiúsculas de minúsculas. A busca pode ser combinada com a prioridade.
Uma busca vazia mantém os demais filtros. Repetir o parâmetro `busca`
retorna HTTP 400.

```bash
curl "http://localhost:3000/tarefas?busca=SQL"
curl "http://localhost:3000/tarefas?busca=sql&prioridade=alta"
```

Use `usuarioId` para listar somente as tarefas vinculadas ao usuário informado.
O parâmetro pode ser combinado com `prioridade` e `busca`. Informe um inteiro
positivo dentro do intervalo seguro do JavaScript, uma única vez. Um valor
inválido ou repetido retorna HTTP 400. Quando não houver tarefas vinculadas
ao ID informado, a API retorna HTTP 200 com `[]`.

```bash
curl "http://localhost:3000/tarefas?usuarioId=1&prioridade=alta"
```

### `GET /tarefas/resumo`

Retorna HTTP 200 com a contagem de tarefas registradas no momento da consulta.

```json
{
  "total": 3,
  "concluidas": 1,
  "pendentes": 2,
  "porPrioridade": { "baixa": 1, "media": 1, "alta": 1 }
}
```

Tarefas sem prioridade entram no total e na contagem por situação de conclusão.
Quando o banco estiver vazio, todos os contadores retornam zero.

### `POST /tarefas`

Cria uma tarefa vinculada a um usuário e retorna HTTP 201 com o registro criado,
incluindo `usuarioId`. Os campos `titulo` e `usuarioId` são obrigatórios.
Envie `usuarioId` como um número inteiro positivo dentro do intervalo seguro
do JavaScript. Se o usuário não existir, a API retorna HTTP 404.
Os campos `descricao`, `prioridade` e `concluida` são opcionais.
A descrição, quando enviada, deve ser um texto com até 200 caracteres após
remover os espaços das extremidades. Uma descrição omitida, vazia ou composta
apenas por espaços é salva como `null`. Valores enviados que não sejam texto
retornam HTTP 400.
Se já existir um título igual após ignorar espaços nas extremidades e
diferenças entre maiúsculas e minúsculas, retorna HTTP 409 e preserva o
registro original. Dados inválidos retornam HTTP 400.

Títulos compostos apenas por dígitos, após remover os espaços das extremidades,
retornam HTTP 400.

O cadastro da quarta tarefa aberta para o mesmo usuário retorna HTTP 409.
Tarefas concluídas e tarefas sem vínculo ficam fora da contagem.

### `GET /tarefas/:id`

Retorna HTTP 200 com a tarefa. Um ID inválido retorna HTTP 400 e uma tarefa
inexistente retorna HTTP 404.

### `PATCH /tarefas/:id`

Atualiza os campos enviados no corpo JSON e retorna HTTP 200 com a tarefa.
Envie ao menos um campo entre `titulo`, `descricao`, `prioridade` e
`concluida`. Campos omitidos são preservados. Dados inválidos retornam HTTP 400.
Uma tarefa inexistente retorna HTTP 404. Se outra tarefa já tiver o título,
ignorando espaços nas extremidades e diferenças entre maiúsculas e minúsculas,
retorna HTTP 409 e preserva a tarefa original. Manter o próprio título retorna
HTTP 200.

Se a tarefa já estiver concluída, trocar a prioridade retorna HTTP 409 sem
salvar nenhuma alteração da requisição. Reenviar a mesma prioridade ou editar
outros campos continua permitido.

### `PATCH /tarefas/:id/usuario`

Transfere a tarefa para o usuário informado no corpo JSON, por exemplo
`{"usuarioId": 2}`. Retorna HTTP 200 com a tarefa atualizada e preserva
todos os demais campos. O ID da tarefa e `usuarioId` devem ser inteiros
positivos dentro do intervalo seguro do JavaScript. IDs inválidos ou a
ausência de `usuarioId` retornam HTTP 400. Se a tarefa ou o usuário de
destino não existir, retorna HTTP 404.

### `GET /usuarios`

Retorna HTTP 200 com todos os usuários cadastrados, ordenados pelo ID.
Cada item contém apenas `id`, `nome` e `email`. Se não houver usuários,
retorna um array vazio.

### `GET /usuarios/:id`

Retorna HTTP 200 com `id`, `nome` e `email` do usuário. O ID deve ser um
inteiro positivo dentro do intervalo seguro do JavaScript. IDs inválidos
retornam HTTP 400. Um ID válido sem usuário correspondente retorna HTTP 404.

### `GET /usuarios/:id/tarefas`

Retorna HTTP 200 com as tarefas vinculadas ao usuário, ordenadas pelo ID da
tarefa. Se o usuário existir e não tiver tarefas, retorna um array vazio.
Um ID inválido retorna HTTP 400. Um ID válido sem usuário correspondente
retorna HTTP 404.

### `GET /usuarios/:id/resumo`

Retorna HTTP 200 com `total`, `concluidas`, `pendentes` e `porPrioridade`
(`baixa`, `media` e `alta`), considerando apenas as tarefas do usuário.
Tarefas sem prioridade entram no total e na contagem por situação de conclusão.
Para um usuário sem tarefas, todos os contadores são zero. Um ID inválido
retorna HTTP 400 e um usuário inexistente retorna HTTP 404.

### POST /usuarios

Recebe um objeto JSON com os campos obrigatórios nome e email.
Retorna HTTP 201 com id gerado pelo SQLite, nome e email.
Dados inválidos retornam HTTP 400. Um email já cadastrado retorna HTTP 409.
A comparação ignora espaços nas extremidades e diferenças entre maiúsculas
e minúsculas. O cadastro original é preservado.

### `DELETE /usuarios/:id`

Exclui um usuário sem tarefas vinculadas e retorna HTTP 200 com seu `id`,
`nome` e `email`. Se o usuário tiver tarefas vinculadas, retorna HTTP 409.
Um ID inválido retorna HTTP 400 e um usuário inexistente retorna HTTP 404.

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
- `src/models/tarefa.js`: valida os dados da tarefa e normaliza a descrição.
- `src/database/conexao.js`: abre o banco e executa `data/banco.sql`.
- `src/repositories/tarefaRepository.js`: executa o SQL do CRUD de tarefas.
- `src/exemplo-repository.js`: demonstra o repository no terminal.
- `data/banco.sql`: define tabelas e dados iniciais.

## Sugestões de atividades

- Criar `DELETE /tarefas/:id` para remover uma tarefa.
- Adicionar testes automatizados para controller, logic e repository.
- Criar filtro por conclusão.
