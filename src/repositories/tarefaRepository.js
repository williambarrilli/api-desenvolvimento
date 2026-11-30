import db from "../database/conexao.js";

export function listar() {
  const tarefas = db.prepare("SELECT * FROM tarefas").all();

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

export function buscarPorId(id) {
  const tarefa = db.prepare(`
    SELECT * FROM tarefas WHERE id = ?
  `).get(id);

  if (tarefa) {
    tarefa.concluida = Boolean(tarefa.concluida);
  }

  return tarefa;
}

export function atualizarTarefa(tarefa) {
  db.prepare(`
    UPDATE tarefas
    SET titulo = ?, descricao = ?,
        prioridade = ?, concluida = ?
    WHERE id = ?
  `).run(
    tarefa.titulo,
    tarefa.descricao,
    tarefa.prioridade,
    Number(tarefa.concluida),
    tarefa.id
  );

  return buscarPorId(tarefa.id);
}

export function excluirTarefa(id) {
  const tarefa = buscarPorId(id);

  db.prepare(`
    DELETE FROM tarefas WHERE id = ?
  `).run(id);

  return tarefa;
}

export function concluirTarefa(id) {
  db.prepare(`
    UPDATE tarefas
    SET concluida = ?
    WHERE id = ?
  `).run(1, id);

  return buscarPorId(id);
}

export function filtrarConcluidas(concluida) {
  const tarefas = db.prepare(`
    SELECT * FROM tarefas WHERE concluida = ?
  `).all(Number(concluida));

  for (const tarefa of tarefas) {
    tarefa.concluida = Boolean(tarefa.concluida);
  }

  return tarefas;
}

export function filtrarPrioridade(prioridade) {
  const tarefas = db.prepare(`
    SELECT * FROM tarefas WHERE prioridade = ?
  `).all(prioridade);

  for (const tarefa of tarefas) {
    tarefa.concluida = Boolean(tarefa.concluida);
  }

  return tarefas;
}