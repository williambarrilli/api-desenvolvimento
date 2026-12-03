# API de desenvolvimento

API mínima em Express para os alunos praticarem desenvolvimento por issues.
O projeto começa retornando uma tarefa e separa o código em três camadas:

```text
controller -> logic -> repository -> data/tarefa.json
```

## Fluxo visual

```mermaid
flowchart LR
    cliente["Aluno ou curl"] -->|"GET /"| servidor["src/server.js"]
    servidor --> controller["Controller: tarefaController"]
    controller --> logic["Logic: tarefaLogic"]
    logic --> repository["Repository: tarefaRepository"]
    repository <-->|"Lê e salva"| arquivo[("data/tarefa.json")]
    repository --> resultado["Tarefa encontrada"]
    resultado --> resposta["Resposta JSON 200"]
```

Em resumo: o aluno faz uma requisição, o `server.js` encaminha para o
controller, a logic coordena o caso de uso e o repository acessa o arquivo.

## Como executar

Pré-requisito: Node.js instalado.

Na pasta do projeto, instale as dependências:

```bash
npm install
```

Inicie a API:

```bash
npm start
```

Durante o desenvolvimento, use o Nodemon:

```bash
npm run dev
```

Para verificar a qualidade do código sem executar testes unitários:

```bash
npm run lint
```

A API ficará disponível em `http://localhost:3000`.

## Endpoint inicial

### `GET /tarefas`

Retorna HTTP 200 com um array JSON de tarefas na ordem em que foram salvas.
Se ainda não houver tarefas, retorna `[]`.
Use `?concluida=true` para listar as tarefas concluídas ou
`?concluida=false` para listar as pendentes. Sem o parâmetro, a rota lista
todas as tarefas. Um valor inválido ou um parâmetro repetido retorna HTTP 400.

Use `?prioridade=baixa`, `?prioridade=media` ou `?prioridade=alta` para
filtrar por prioridade. Os filtros podem ser combinados, por exemplo
`?prioridade=alta&concluida=false`. Uma prioridade inválida ou repetida
retorna HTTP 400.

Use `?busca=express` para encontrar um trecho literal do título, ignorando
maiúsculas, minúsculas e espaços nas extremidades da busca. O parâmetro pode
ser combinado com os demais filtros. Uma busca vazia mantém os demais filtros,
e repetir `busca` retorna HTTP 400.

Use `?usuarioId=1` para filtrar pelo vínculo com um usuário. Um ID válido sem
resultados retorna `[]`. Um ID inválido ou repetido retorna HTTP 400.

### `GET /tarefas/resumo`

Retorna HTTP 200 com `total`, `concluidas`, `pendentes` e `porPrioridade`
(`baixa`, `media` e `alta`). Quando não há tarefas, os contadores são zero.

### `GET /tarefas/:id`

Retorna HTTP 200 com a tarefa encontrada. Um ID inválido retorna HTTP 400
e um ID válido sem tarefa correspondente retorna HTTP 404.

### `POST /tarefas`

Cria uma tarefa em `data/tarefa.json` e retorna HTTP 201 com o registro e seu
ID. Envie `titulo` como texto obrigatório. A descrição padrão é vazia, a
prioridade padrão é `media` e a tarefa começa com `concluida: false`.
As prioridades disponíveis são `baixa`, `media` e `alta`. Envie também
`usuarioId` como inteiro positivo. Dados inválidos retornam HTTP 400 e um
usuário inexistente retorna HTTP 404. O vínculo é salvo e retornado na resposta.

Se já houver uma tarefa com o mesmo título, ignorando espaços nas extremidades
e diferenças entre maiúsculas e minúsculas, o cadastro retorna HTTP 409.

### `PATCH /tarefas/:id`

Atualiza os campos enviados entre `titulo`, `descricao`, `prioridade` e
`concluida`. Envie pelo menos um deles. Os campos omitidos e o ID são
preservados. Retorna HTTP 200 com a tarefa atualizada, HTTP 400 para dados
inválidos ou HTTP 404 quando a tarefa não existe.

### `PATCH /tarefas/:id/concluir`

Marca a tarefa como concluída e retorna HTTP 200 com o registro atualizado.
A rota dispensa corpo e preserva os demais campos. Repetir a operação mantém
a tarefa concluída. Um ID inválido retorna HTTP 400 e uma tarefa inexistente
retorna HTTP 404.

### `PATCH /tarefas/:id/usuario`

Recebe `usuarioId` no corpo JSON e retorna HTTP 200 com a tarefa transferida.
Os demais campos são preservados. Dados inválidos retornam HTTP 400 e
tarefa ou usuário inexistente retorna HTTP 404.

### `DELETE /tarefas/:id`

Remove uma tarefa e retorna HTTP 200 com o registro removido. Um ID inválido
retorna HTTP 400 e uma tarefa inexistente retorna HTTP 404.

### `POST /usuarios`

Cria um usuário com `nome` e `email` válidos. Retorna HTTP 201 com o
registro criado, HTTP 400 para dados inválidos e HTTP 409 se o e-mail já
estiver cadastrado. A comparação ignora espaços nas pontas e diferenças de caixa.

### `GET /usuarios/:id`

Busca um usuário em `data/usuarios.json`. Retorna HTTP 200 com o registro,
HTTP 400 para ID inválido e HTTP 404 para usuário inexistente.

### `GET /usuarios/:id/tarefas`

Retorna HTTP 200 com as tarefas do usuário, ou `[]` se não houver nenhuma.
Um ID inválido retorna HTTP 400 e um usuário inexistente retorna HTTP 404.

### `GET /usuarios/:id/resumo`

Retorna HTTP 200 com `total`, `concluidas`, `pendentes` e `porPrioridade`
para as tarefas do usuário. Um usuário sem tarefas recebe contadores zerados.
Um ID inválido retorna HTTP 400 e um usuário inexistente retorna HTTP 404.

### `DELETE /usuarios/:id`

Exclui um usuário sem tarefas vinculadas e retorna HTTP 200 com o registro
removido. Um ID inválido retorna HTTP 400. Um usuário inexistente retorna
HTTP 404 e a presença de tarefas vinculadas retorna HTTP 409.

### `GET /`

Retorna a tarefa persistida no arquivo `data/tarefa.json`:

```json
{
  "id": 1,
  "titulo": "Aprender Express",
  "descricao": "Implementar a primeira tarefa da API",
  "prioridade": "media",
  "concluida": false
}
```

Teste com:

```bash
curl http://localhost:3000/
```

## Organização do código

- `src/server.js`: configura o Express e registra a rota.
- `src/controllers/tarefaController.js`: recebe a requisição e monta a resposta HTTP.
- `src/logic/tarefaLogic.js`: representa a regra de negócio do caso de uso.
- `src/repositories/tarefaRepository.js`: lê e grava diretamente o arquivo JSON.
- `data/tarefa.json`: armazenamento inicial da tarefa.

O repository recria o arquivo com a tarefa padrão se ele ainda não existir.

## Sugestões de issues para os alunos

- Permitir cadastrar uma tarefa usando `POST`.
- Permitir alterar uma tarefa usando `PUT` ou `PATCH`.
- Validar o formato do corpo das requisições.
- Criar tratamento centralizado de erros. 
- Adicionar testes automatizados para controller, logic e repository.
- Substituir o arquivo JSON por outro mecanismo de persistência.
- Documentar a API com exemplos de requisições e respostas. 
