// O repository é a única camada que conhece o banco e os comandos SQL.
// As outras camadas trabalham apenas com objetos JavaScript.
import db from "../database/conexao.js";

const colunaUsuario = db
  .prepare("SELECT 1 FROM pragma_table_info(?) WHERE name = ?")
  .get("tarefas", "usuarioId");

// Bancos existentes conservam as tarefas sem vínculo.
if (!colunaUsuario) {
  db.exec("ALTER TABLE tarefas ADD COLUMN usuarioId INTEGER REFERENCES usuarios(id)");
}

// O lower() nativo do SQLite só converte letras ASCII.
db.function("minusculas", { deterministic: true }, (texto) =>
  texto.toLowerCase(),
);

db.function("remover_espacos_extremos", { deterministic: true }, (texto) =>
  texto.trim(),
);

// O SQLite guarda booleanos como 0 e 1.
// A API devolve esses valores como false e true.
function mapearTarefa(linha) {
  if (!linha) return null;

  return {
    ...linha,
    concluida: linha.concluida === 1,
  };
}

// Retorna as tarefas ordenadas pelo id, aplicando os filtros informados.
export function listar(prioridade, busca, usuarioId) {
  const tarefas = db.prepare(
    `
    SELECT * FROM tarefas
    WHERE ($prioridade IS NULL OR prioridade = $prioridade)
      AND ($busca IS NULL OR instr(minusculas(titulo), $busca) > 0)
      AND ($usuarioId IS NULL OR usuarioId = $usuarioId)
    ORDER BY id
    `,
  ).all({
    $prioridade: prioridade ?? null,
    $busca: busca?.toLowerCase() ?? null,
    $usuarioId: usuarioId ?? null,
  });

  return tarefas.map(mapearTarefa);
}

export function listarPorUsuario(usuarioId) {
  const tarefas = db
    .prepare("SELECT * FROM tarefas WHERE usuarioId = ? ORDER BY id")
    .all(usuarioId);

  return tarefas.map(mapearTarefa);
}

export function resumir(usuarioId = null) {
  const { total, concluidas, pendentes, baixa, media, alta } = db.prepare(
    `
    SELECT
      COUNT(*) AS total,
      COUNT(CASE WHEN concluida = ? THEN 1 END) AS concluidas,
      COUNT(CASE WHEN concluida = ? THEN 1 END) AS pendentes,
      COUNT(CASE WHEN prioridade = ? THEN 1 END) AS baixa,
      COUNT(CASE WHEN prioridade = ? THEN 1 END) AS media,
      COUNT(CASE WHEN prioridade = ? THEN 1 END) AS alta
    FROM tarefas
    WHERE ($usuarioId IS NULL OR usuarioId = $usuarioId)
    `,
  ).get({ $usuarioId: usuarioId }, 1, 0, "baixa", "media", "alta");

  return { total, concluidas, pendentes, porPrioridade: { baixa, media, alta } };
}

// Retorna uma tarefa pelo id ou null quando ela não existe.
export function buscarPorId(id) {
  // O ? mantém o valor separado do SQL e evita montar a consulta com strings.
  const tarefa = db.prepare("SELECT * FROM tarefas WHERE id = ?").get(id);

  return mapearTarefa(tarefa);
}

export function contarAbertasPorUsuario(usuarioId) {
  return db.prepare(
    "SELECT COUNT(*) AS total FROM tarefas WHERE usuarioId = ? AND concluida = 0",
  ).get(usuarioId).total;
}

// Verifica o limite na inserção para proteger cadastros concorrentes.
export function criar(tarefa, tituloNormalizado = null, limiteAbertas = null) {
  const resultado = db
    .prepare(
      `
      INSERT INTO tarefas
        (titulo, descricao, prioridade, concluida, usuarioId)
      SELECT ?, ?, ?, $concluida, $usuarioId
      WHERE ($tituloNormalizado IS NULL OR NOT EXISTS (
        SELECT 1 FROM tarefas
        WHERE minusculas(remover_espacos_extremos(titulo)) = $tituloNormalizado
      ))
        AND ($limiteAbertas IS NULL OR $usuarioId IS NULL OR $concluida = 1 OR (
          SELECT COUNT(*) FROM tarefas WHERE usuarioId = $usuarioId AND concluida = 0
        ) < $limiteAbertas)
    `,
    )
    .run(
      {
        $tituloNormalizado: tituloNormalizado,
        $limiteAbertas: limiteAbertas,
        $concluida: tarefa.concluida ? 1 : 0,
        $usuarioId: tarefa.usuarioId ?? null,
      },
      tarefa.titulo,
      tarefa.descricao ?? null,
      tarefa.prioridade ?? null,
    );

  return resultado.changes === 0
    ? null
    : buscarPorId(Number(resultado.lastInsertRowid));
}

export function atualizarParcial(id, { titulo, tituloNormalizado, descricao, prioridade, concluida }) {
  const tarefa = db.prepare(
    `
    UPDATE tarefas
    SET titulo = COALESCE($titulo, titulo),
        descricao = CASE WHEN $alterarDescricao THEN $descricao ELSE descricao END,
        prioridade = CASE WHEN $alterarPrioridade THEN $prioridade ELSE prioridade END,
        concluida = COALESCE($concluida, concluida)
    WHERE id = $id
      AND (NOT $alterarPrioridade OR concluida = 0 OR prioridade IS $prioridade)
      AND ($tituloNormalizado IS NULL OR NOT EXISTS (
        SELECT 1 FROM tarefas
        WHERE id <> $id
          AND minusculas(remover_espacos_extremos(titulo)) = $tituloNormalizado
      ))
    RETURNING *
    `,
  ).get({
    $id: id,
    $titulo: titulo ?? null,
    $tituloNormalizado: tituloNormalizado,
    $alterarDescricao: Number(descricao !== undefined),
    $descricao: descricao ?? null,
    $alterarPrioridade: Number(prioridade !== undefined),
    $prioridade: prioridade ?? null,
    $concluida: concluida === undefined ? null : Number(concluida),
  });

  return mapearTarefa(tarefa);
}

export function transferirParaUsuario(id, usuarioId) {
  const tarefa = db.prepare(
    `
    UPDATE tarefas
    SET usuarioId = $usuarioId
    WHERE id = $id
      AND EXISTS (SELECT 1 FROM usuarios WHERE id = $usuarioId)
    RETURNING *
    `,
  ).get({ $id: id, $usuarioId: usuarioId });

  return mapearTarefa(tarefa);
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
