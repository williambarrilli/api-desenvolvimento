// O repository é a única camada que conhece o banco e os comandos SQL.
// As outras camadas trabalham apenas com objetos JavaScript.
import db from "../database/conexao.js";

// O SQLite guarda booleanos como 0 e 1.
// A API devolve esses valores como false e true.
function mapearTarefa(linha) {
  if (!linha) return null;

  return {
    ...linha,
    concluida: linha.concluida === 1,
  };
}

// Retorna todas as tarefas ordenadas pelo id.
export function listar() {
  const tarefas = db.prepare(
    "SELECT id, titulo, descricao, prioridade, concluida FROM tarefas ORDER BY id",
  ).all();

  return tarefas.map(mapearTarefa);
}

// Retorna uma tarefa pelo id ou null quando ela não existe.
export function buscarPorId(id) {
  // O ? mantém o valor separado do SQL e evita montar a consulta com strings.
  const tarefa = db.prepare("SELECT * FROM tarefas WHERE id = ?").get(id);

  return mapearTarefa(tarefa);
}

// Cria uma tarefa e retorna o registro completo com o id gerado pelo banco.
export function criar(tarefa) {
  const resultado = db
    .prepare(
      `
      INSERT INTO tarefas
        (titulo, descricao, prioridade, concluida)
      VALUES (?, ?, ?, ?)
    `,
    )
    .run(
      tarefa.titulo,
      tarefa.descricao ?? null,
      tarefa.prioridade ?? null,
      tarefa.concluida ? 1 : 0,
    );

  return buscarPorId(Number(resultado.lastInsertRowid));
}

// Atualiza uma tarefa e retorna o registro atualizado ou null se ela não existir.
export function atualizar(id, { titulo, descricao, prioridade, concluida }) {
  const tarefa = db.prepare(
    `
    UPDATE tarefas
    SET titulo = COALESCE($titulo, titulo),
        descricao = CASE WHEN $alterarDescricao THEN $descricao ELSE descricao END,
        prioridade = CASE WHEN $alterarPrioridade THEN $prioridade ELSE prioridade END,
        concluida = COALESCE($concluida, concluida)
    WHERE id = $id
    RETURNING *
    `,
  ).get({
    $id: id,
    $titulo: titulo ?? null,
    $alterarDescricao: Number(descricao !== undefined),
    $descricao: descricao ?? null,
    $alterarPrioridade: Number(prioridade !== undefined),
    $prioridade: prioridade ?? null,
    $concluida: concluida === undefined ? null : Number(concluida),
  });

  return mapearTarefa(tarefa);
}

// Remove uma tarefa e informa se alguma linha foi removida.
export function remover(id) {
  return removerPorId(id) !== null;
}

export function removerPorId(id) {
  const tarefa = db.prepare("DELETE FROM tarefas WHERE id = ? RETURNING *").get(id);
  return mapearTarefa(tarefa);
}
