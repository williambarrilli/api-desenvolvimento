// O repository é a única camada que conhece o banco e os comandos SQL.
// As outras camadas trabalham apenas com objetos JavaScript.
import db from "../database/conexao.js";
import { normalizarTitulo } from "../models/tarefa.js";

db.function("normalizar_titulo", normalizarTitulo);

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
  const tarefas = db.prepare("SELECT * FROM tarefas ORDER BY id").all();

  return tarefas.map(mapearTarefa);
}

// Retorna uma tarefa pelo id ou null quando ela não existe.
export function buscarPorId(id) {
  // O ? mantém o valor separado do SQL e evita montar a consulta com strings.
  const tarefa = db.prepare("SELECT * FROM tarefas WHERE id = ?").get(id);

  return mapearTarefa(tarefa);
}

export function existeOutroTitulo(id, titulo) {
  const resultado = db.prepare(
    "SELECT 1 FROM tarefas WHERE id <> ? AND normalizar_titulo(titulo) = ? LIMIT 1",
  ).get(id, normalizarTitulo(titulo));

  return resultado !== undefined;
}

export function emTransacao(operacao) {
  db.exec("BEGIN IMMEDIATE");

  try {
    const resultado = operacao();
    db.exec("COMMIT");
    return resultado;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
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
export function atualizar(id, tarefa) {
  const concluida = tarefa.concluida == null ? null : Number(tarefa.concluida);
  const atualizada = db.prepare(
    `
    UPDATE tarefas
    SET titulo = COALESCE(:titulo, titulo),
        descricao = CASE WHEN :enviouDescricao THEN :descricao ELSE descricao END,
        prioridade = CASE WHEN :enviouPrioridade THEN :prioridade ELSE prioridade END,
        concluida = COALESCE(:concluida, concluida)
    WHERE id = :id
    RETURNING *
  `,
  ).get({
    titulo: tarefa.titulo ?? null,
    enviouDescricao: Number(Object.hasOwn(tarefa, "descricao")),
    descricao: tarefa.descricao ?? null,
    enviouPrioridade: Number(Object.hasOwn(tarefa, "prioridade")),
    prioridade: tarefa.prioridade ?? null,
    concluida,
    id,
  });

  return mapearTarefa(atualizada);
}

// Remove uma tarefa e informa se alguma linha foi removida.
export function remover(id) {
  const resultado = db.prepare("DELETE FROM tarefas WHERE id = ?").run(id);

  return resultado.changes > 0;
}
