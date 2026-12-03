import * as tarefaRepository from "../repositories/tarefaRepository.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas() {
  return tarefaRepository.listar();
}
export function criarTarefa(body) {
  const novaTarefa={
    titulo:body.titulo,
    descricao:body.descricao,
    prioridade:body.prioridade,
    concluida:body.concluida,
  }
  return tarefaRepository.criar(novaTarefa);
}

export function obterTarefaPorId(id) {
  return tarefaRepository.buscarPorId(id);
}

export function atualizarTarefa(id, body) {
  const tarefaExistente = tarefaRepository.buscarPorId(id);

  if (!tarefaExistente) {
    throw new Error("Tarefa não encontrada");
  }

  const tarefaAtualizada = {
    ...tarefaExistente,
    ...body,
  };
  return tarefaRepository.atualizar(id, tarefaAtualizada);
}

export function removerTarefa(id) {
  const tarefaRemovida = Number.isInteger(id) ? tarefaRepository.remover(id) : null;

  if (!tarefaRemovida) {
    const erro = new Error('Tarefa não encontrada');
    erro.status = 404;
    throw erro;
  }

  return tarefaRemovida;
}

export function concluirTarefa(id) {
  const tarefaExistente = tarefaRepository.buscarPorId(id);

  if (!tarefaExistente) {
    throw new Error("Tarefa não encontrada");
  } 

  tarefaExistente.concluida = true;
  return tarefaRepository.concluirTarefa(id, tarefaExistente);
}