import db from "../database/conexao.js";

export function listar() {
  const tarefas = db.prepare(`
    SELECT id, titulo, descricao, prioridade, concluida,
           usuarioID AS usuarioId
    FROM tarefas
  `).all();

  for (const tarefa of tarefas) {
    tarefa.concluida = Boolean(tarefa.concluida);
  }

  return tarefas;
}

export function cadastrarTarefa(tarefa) {
  const resultado = db.prepare(`
    INSERT INTO tarefas
      (titulo, descricao, prioridade, concluida, usuarioID)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    tarefa.titulo,
    tarefa.descricao,
    tarefa.prioridade,
    Number(tarefa.concluida),
    tarefa.usuarioID
  );

  return {
    id: Number(resultado.lastInsertRowid),
    titulo: tarefa.titulo,
    descricao: tarefa.descricao,
    prioridade: tarefa.prioridade,
    concluida: tarefa.concluida,
    usuarioId: tarefa.usuarioID
  };
}