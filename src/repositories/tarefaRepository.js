export function listarPorConclusao(concluida) {
  const tarefas = db
    .prepare("SELECT * FROM tarefas WHERE concluida = ? ORDER BY id")
    .all(concluida ? 1 : 0);

  return tarefas.map(mapearTarefa);
}
export function listarComFiltros({ concluida, prioridade }) {
  const valorConcluida = concluida === undefined ? null : concluida ? 1 : 0;
  const valorPrioridade = prioridade ?? null;

  const tarefas = db
    .prepare(
      `
      SELECT * FROM tarefas
      WHERE (? IS NULL OR concluida = ?)
        AND (? IS NULL OR prioridade = ?)
      ORDER BY id
    `,
    )
    .all(valorConcluida, valorConcluida, valorPrioridade, valorPrioridade);

  return tarefas.map(mapearTarefa);
}