export function listarPorConclusao(concluida) {
  const tarefas = db
    .prepare("SELECT * FROM tarefas WHERE concluida = ? ORDER BY id")
    .all(concluida ? 1 : 0);

  return tarefas.map(mapearTarefa);
}