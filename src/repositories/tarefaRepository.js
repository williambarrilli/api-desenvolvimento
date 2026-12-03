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
  const tarefas = db.prepare("SELECT * FROM tarefas ORDER BY id").all();

  return tarefas.map(mapearTarefa);
}

// Retorna só as tarefas concluídas (true) ou só as pendentes (false).
export function listarPorConclusao(concluida) {
  const tarefas = db
    .prepare("SELECT * FROM tarefas WHERE concluida = ? ORDER BY id")
    .all(concluida ? 1 : 0);

  return tarefas.map(mapearTarefa);
}

// Retorna só as tarefas com a prioridade informada.
export function listarPorPrioridade(prioridade) {
  const tarefas = db
    .prepare("SELECT * FROM tarefas WHERE prioridade = ? ORDER BY id")
    .all(prioridade);

  return tarefas.map(mapearTarefa);
}

// Busca tarefas com o texto em qualquer parte do título, sem diferenciar
// maiúsculas de minúsculas. Os % ficam no valor, o SQL continua fixo.
export function buscarPorTitulo(texto) {
  const tarefas = db
    .prepare("SELECT * FROM tarefas WHERE LOWER(titulo) LIKE ? ORDER BY id")
    .all(`%${texto.toLowerCase()}%`);

  return tarefas.map(mapearTarefa);
}

// Procura uma tarefa com o mesmo título, sem contar os espaços das pontas
// e sem diferenciar maiúsculas de minúsculas. Retorna null se não achar.
export function buscarPorTituloIgual(titulo) {
  const tarefa = db
    .prepare("SELECT * FROM tarefas WHERE LOWER(TRIM(titulo)) = ?")
    .get(titulo.trim().toLowerCase());

  return mapearTarefa(tarefa);
}

// Retorna só as tarefas de um usuário.
export function listarPorUsuario(usuarioId) {
  const tarefas = db
    .prepare("SELECT * FROM tarefas WHERE usuarioId = ? ORDER BY id")
    .all(usuarioId);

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
        (titulo, descricao, prioridade, concluida, usuarioId)
      VALUES (?, ?, ?, ?, ?)
    `,
    )
    .run(
      tarefa.titulo,
      tarefa.descricao ?? null,
      tarefa.prioridade ?? null,
      tarefa.concluida ? 1 : 0,
      tarefa.usuarioId ?? null,
    );

  return buscarPorId(Number(resultado.lastInsertRowid));
}

// Atualiza uma tarefa e retorna o registro atualizado ou null se ela não existir.
export function atualizar(id, tarefa) {
  const tarefaAtual = buscarPorId(id);

  if (!tarefaAtual) return null;

  // O SQL é fixo: cada ? recebe um valor na mesma ordem dos campos.
  // A leitura anterior mantém compatibilidade com atualizações parciais.
  const dados = { ...tarefaAtual, ...tarefa };

  db.prepare(
    `
    UPDATE tarefas
    SET titulo = ?, descricao = ?, prioridade = ?, concluida = ?, usuarioId = ?
    WHERE id = ?
  `,
  ).run(
    dados.titulo,
    dados.descricao ?? null,
    dados.prioridade ?? null,
    dados.concluida ? 1 : 0,
    dados.usuarioId ?? null,
    id,
  );

  return buscarPorId(id);
}

// Remove uma tarefa e informa se alguma linha foi removida.
export function remover(id) {
  const resultado = db.prepare("DELETE FROM tarefas WHERE id = ?").run(id);

  return resultado.changes > 0;
}
