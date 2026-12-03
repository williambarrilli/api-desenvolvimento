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

Dá para filtrar pela conclusão com `?concluida=true` (só as concluídas) ou
`?concluida=false` (só as pendentes):

```bash
curl "http://localhost:3000/tarefas?concluida=true"
```

Também dá para filtrar pela prioridade com `?prioridade=baixa`, `media` ou
`alta`. Os dois filtros podem ser usados juntos:

```bash
curl "http://localhost:3000/tarefas?prioridade=alta"
curl "http://localhost:3000/tarefas?prioridade=media&concluida=false"
```

Para pesquisar pelo título use `?busca=texto`. Acha o texto em qualquer parte
do título e não diferencia maiúsculas de minúsculas:

```bash
curl "http://localhost:3000/tarefas?busca=sql"
```

Para ver só as tarefas de um usuário use `?usuarioId=1`. Também dá para
juntar com os outros filtros:

```bash
curl "http://localhost:3000/tarefas?usuarioId=1&concluida=false"
```

- `200`: array com as tarefas (vazio se nenhuma bater com o filtro).
- `400`: `concluida` diferente de `true`/`false`, `prioridade` diferente de
  `baixa`, `media` e `alta`, ou `usuarioId` que não é um número inteiro
  positivo.

Se o `usuarioId` não tiver nenhuma tarefa (ou o usuário não existir), a
resposta é `200` com `[]`.

### `GET /tarefas/resumo`

Mostra os números das tarefas salvas no banco naquele momento:

```bash
curl http://localhost:3000/tarefas/resumo
```

```json
{
  "total": 3,
  "concluidas": 1,
  "pendentes": 2,
  "porPrioridade": { "baixa": 1, "media": 1, "alta": 1 }
}
```

### `GET /tarefas/:id`

Busca uma tarefa pelo id:

```bash
curl http://localhost:3000/tarefas/1
```

- `200`: retorna a tarefa.
- `400`: o id não é um número inteiro positivo (ex.: `abc`, `0`, `1.5`).
- `404`: não existe tarefa com esse id.

### `POST /tarefas`

Cadastra uma tarefa nova. Só o `titulo` é obrigatório; `descricao`,
`prioridade` (`baixa`, `media` ou `alta`), `concluida` (`true` ou `false`) e
`usuarioId` são opcionais. Se vier `usuarioId`, o usuário precisa existir. O
`id` é gerado pelo banco.

O `titulo` não pode ser formado só por números (ex.: `"123"`); misturando
números e letras pode (ex.: `"Revisar 3 capítulos"`).

A `descricao` tem os espaços das pontas removidos e pode ter no máximo 200
caracteres. Se não for enviada, ou vier vazia/só com espaços, fica `null`.

```bash
curl -X POST http://localhost:3000/tarefas \
  -H "Content-Type: application/json" \
  -d '{"titulo": "Estudar POO", "prioridade": "alta", "usuarioId": 1}'
```

- `201`: tarefa criada, retorna a tarefa com o `id` e o `usuarioId`.
- `400`: título vazio ou só com números, prioridade inválida, `concluida` que não é booleano,
  `descricao` que não é texto ou com mais de 200 caracteres, ou `usuarioId`
  que não é um número inteiro positivo.
- `404`: não existe usuário com esse `usuarioId`.
- `409`: o usuário já tem 3 tarefas abertas (`concluida: false`). Tarefas
  concluídas não contam, então criar uma tarefa já concluída continua
  permitido. Tarefas sem `usuarioId` não entram nessa regra.
- `409`: já existe uma tarefa com esse título. A comparação ignora os espaços
  do começo e do fim e não diferencia maiúsculas de minúsculas.

### `PATCH /tarefas/:id`

Atualiza só os campos enviados (`titulo`, `descricao`, `prioridade` e
`concluida`). O que não for enviado continua igual.

```bash
curl -X PATCH http://localhost:3000/tarefas/1 \
  -H "Content-Type: application/json" \
  -d '{"prioridade": "alta"}'
```

- `200`: retorna a tarefa atualizada.
- `400`: id inválido ou algum campo com tipo/valor errado.
- `404`: não existe tarefa com esse id.
- `409`: o título novo já é de outra tarefa (ignora espaços das pontas e
  maiúsculas). Manter o próprio título não conta como repetição.
- `409`: a tarefa já está concluída e o PATCH tenta mudar a prioridade. Mandar
  a mesma prioridade, ou mudar outros campos como o título, continua valendo.

### `DELETE /tarefas/:id`

Remove uma tarefa e retorna os dados dela:

```bash
curl -X DELETE http://localhost:3000/tarefas/3
```

- `200`: tarefa removida, retorna a tarefa que foi apagada.
- `400`: id inválido.
- `404`: não existe tarefa com esse id.

### `PATCH /tarefas/:id/concluir`

Marca a tarefa como concluída (`concluida: true`). Pode chamar mais de uma
vez: a tarefa continua concluída e nenhum registro novo é criado.

```bash
curl -X PATCH http://localhost:3000/tarefas/1/concluir
```

- `200`: retorna a tarefa concluída.
- `400`: id inválido.
- `404`: não existe tarefa com esse id.

### `PATCH /tarefas/:id/usuario`

Transfere a tarefa para outro usuário. Manda o `usuarioId` novo no body:

```bash
curl -X PATCH http://localhost:3000/tarefas/1/usuario \
  -H "Content-Type: application/json" \
  -d '{"usuarioId": 2}'
```

- `200`: retorna a tarefa com o `usuarioId` novo.
- `400`: id da tarefa inválido, ou `usuarioId` faltando ou que não é um número
  inteiro positivo.
- `404`: a tarefa ou o usuário não existe.

### `GET /usuarios`

Lista os usuários cadastrados, com `id`, `nome` e `email`:

```bash
curl http://localhost:3000/usuarios
```

- `200`: array com os usuários.

### `POST /usuarios`

Cadastra um usuário. `nome` e `email` são obrigatórios e o email precisa ter
um formato válido (tipo `nome@dominio.com`). O `id` é gerado pelo banco.

```bash
curl -X POST http://localhost:3000/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome": "Carla", "email": "carla@email.com"}'
```

- `201`: usuário criado, retorna `id`, `nome` e `email`.
- `400`: nome ou email faltando, ou email inválido.
- `409`: já existe um usuário com esse email. A comparação ignora os espaços
  do começo e do fim e não diferencia maiúsculas de minúsculas.

### `GET /usuarios/:id`

Busca um usuário pelo id:

```bash
curl http://localhost:3000/usuarios/1
```

- `200`: retorna o usuário.
- `400`: o id não é um número inteiro positivo.
- `404`: não existe usuário com esse id.

### `DELETE /usuarios/:id`

Exclui um usuário, mas só se ele não tiver nenhuma tarefa:

```bash
curl -X DELETE http://localhost:3000/usuarios/3
```

- `200`: usuário excluído, retorna os dados dele.
- `400`: o id não é um número inteiro positivo.
- `404`: não existe usuário com esse id.
- `409`: o usuário ainda tem tarefas. Transfira ou apague as tarefas antes.

### `GET /usuarios/:id/tarefas`

Lista só as tarefas do usuário informado:

```bash
curl http://localhost:3000/usuarios/1/tarefas
```

- `200`: array com as tarefas do usuário (vazio se ele não tiver nenhuma).
- `400`: o id não é um número inteiro positivo.
- `404`: não existe usuário com esse id.

### `GET /usuarios/:id/resumo`

Mostra quantas tarefas o usuário tem, quantas estão concluídas, quantas
estão pendentes e quantas tem de cada prioridade:

```bash
curl http://localhost:3000/usuarios/1/resumo
```

```json
{
  "usuarioId": 1,
  "total": 2,
  "concluidas": 1,
  "pendentes": 1,
  "porPrioridade": { "baixa": 0, "media": 1, "alta": 1 }
}
```

- `200`: retorna o resumo (tudo `0` se o usuário não tiver tarefas).
- `400`: o id não é um número inteiro positivo.
- `404`: não existe usuário com esse id.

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
- `src/models/usuario.js`: regras para cadastrar um usuário.
- `src/controllers/usuarioController.js`, `src/logic/usuarioLogic.js` e
  `src/repositories/usuarioRepository.js`: mesmas camadas, para usuários.
- `src/database/conexao.js`: abre o banco e executa `data/banco.sql`.
- `src/repositories/tarefaRepository.js`: executa o SQL do CRUD de tarefas.
- `src/exemplo-repository.js`: demonstra o repository no terminal.
- `data/banco.sql`: define tabelas e dados iniciais.

## Sugestões de atividades

- Criar `GET /tarefas/:id` para buscar uma tarefa.
- Criar `POST /tarefas` para cadastrar uma tarefa.
- Criar `PATCH /tarefas/:id` para atualizar uma tarefa.
- Criar `DELETE /tarefas/:id` para remover uma tarefa.
- Criar um `usuarioRepository` para a tabela `usuarios`.
- Adicionar testes automatizados para controller, logic e repository.
- Criar filtros por conclusão, prioridade ou usuário.
