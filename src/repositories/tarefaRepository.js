// O repository é a única camada que conhece o banco e os comandos SQL.
// As outras camadas trabalham apenas com objetos JavaScript.
import db from "../database/conexao.js";

db.function("minusculas", { deterministic: true }, texto => texto.toLowerCase());

db.function("normalizarTitulo", { deterministic: true }, texto => texto.trim().toLowerCase());

export function buscarPorTituloNormalizado(titulo) {
  return mapearTarefa(db.prepare("SELECT * FROM tarefas WHERE normalizarTitulo(titulo) = ? LIMIT 1").get(titulo));
}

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

// Filtra por conclusão usando um parâmetro SQLite (0 ou 1).
export function listarPorConclusao(concluida) {
  const tarefas = db
    .prepare("SELECT * FROM tarefas WHERE concluida = ? ORDER BY id")
    .all(concluida ? 1 : 0);

  return tarefas.map(mapearTarefa);
}

// Filtra por prioridade sem interpolar valores no SQL.
export function listarPorPrioridade(prioridade) {
  return db.prepare("SELECT * FROM tarefas WHERE prioridade = ? ORDER BY id")
    .all(prioridade).map(mapearTarefa);
}

// Permite combinar os dois filtros existentes.
export function listarPorConclusaoEPrioridade(concluida, prioridade) {
  return db.prepare("SELECT * FROM tarefas WHERE concluida = ? AND prioridade = ? ORDER BY id")
    .all(concluida ? 1 : 0, prioridade).map(mapearTarefa);
}

// Busca literal parcial, inclusive para letras acentuadas, sem alterar os dados.
export function pesquisarPorTitulo(busca, concluida, prioridade) {
  return db.prepare(`
    SELECT * FROM tarefas
    WHERE instr(minusculas(titulo), minusculas(?)) > 0
      AND (? IS NULL OR concluida = ?)
      AND (? IS NULL OR prioridade = ?)
    ORDER BY id
  `).all(
    busca,
    concluida === undefined ? null : Number(concluida),
    concluida === undefined ? null : Number(concluida),
    prioridade ?? null, prioridade ?? null,
  ).map(mapearTarefa);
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
      tarefa.usuarioId,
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

// Consulta somente de leitura, com contagens calculadas no momento da chamada.
export function obterResumo() {
  const linha = db.prepare(`
    SELECT COUNT(*) AS total,
           COUNT(CASE WHEN concluida = ? THEN 1 END) AS concluidas,
           COUNT(CASE WHEN concluida = ? THEN 1 END) AS pendentes,
           COUNT(CASE WHEN prioridade = ? THEN 1 END) AS baixa,
           COUNT(CASE WHEN prioridade = ? THEN 1 END) AS media,
           COUNT(CASE WHEN prioridade = ? THEN 1 END) AS alta
    FROM tarefas
  `).get(1, 0, "baixa", "media", "alta");

  return {
    total: linha.total,
    concluidas: linha.concluidas,
    pendentes: linha.pendentes,
    porPrioridade: { baixa: linha.baixa, media: linha.media, alta: linha.alta },
  };
}

// Lista somente as tarefas vinculadas ao usuário informado.
export function listarPorUsuario(usuarioId) {
  return db.prepare("SELECT * FROM tarefas WHERE usuarioId = ? ORDER BY id")
    .all(usuarioId).map(mapearTarefa);
}

// Combina o vínculo com os filtros anteriores, usando SQL fixo e parâmetros.
export function filtrarPorUsuario(usuarioId, concluida, prioridade, busca) {
  const conclusao = concluida === undefined ? null : Number(concluida);
  return db.prepare(`
    SELECT * FROM tarefas
    WHERE usuarioId = ?
      AND (? IS NULL OR concluida = ?)
      AND (? IS NULL OR prioridade = ?)
      AND (? IS NULL OR instr(minusculas(titulo), minusculas(?)) > 0)
    ORDER BY id
  `).all(usuarioId, conclusao, conclusao, prioridade ?? null, prioridade ?? null,
    busca ?? null, busca ?? "").map(mapearTarefa);
}

// Altera somente o vínculo, preservando todos os outros campos.
export function transferirUsuario(id, usuarioId) {
  db.prepare("UPDATE tarefas SET usuarioId = ? WHERE id = ?").run(usuarioId, id);
  return buscarPorId(id);
}

export function obterResumoPorUsuario(usuarioId) {
  const linha = db.prepare(`
    SELECT COUNT(*) AS total,
           COUNT(CASE WHEN concluida = ? THEN 1 END) AS concluidas,
           COUNT(CASE WHEN concluida = ? THEN 1 END) AS pendentes,
           COUNT(CASE WHEN prioridade = ? THEN 1 END) AS baixa,
           COUNT(CASE WHEN prioridade = ? THEN 1 END) AS media,
           COUNT(CASE WHEN prioridade = ? THEN 1 END) AS alta
    FROM tarefas
    WHERE usuarioId = ?
  `).get(1, 0, "baixa", "media", "alta", usuarioId);

  return {
    total: linha.total,
    concluidas: linha.concluidas,
    pendentes: linha.pendentes,
    porPrioridade: { baixa: linha.baixa, media: linha.media, alta: linha.alta },
  };
}

