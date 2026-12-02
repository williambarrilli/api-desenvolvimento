import * as tarefaRepository from "../repositories/tarefaRepository.js";

// Mantém a rota inicial GET / retornando a tarefa de ID 1.
export function obterTarefa() {
  return buscarTarefa(1);
}

export function buscarTarefa(id) {
  return tarefaRepository.buscarPorId(id);
}

export function concluirTarefa(id) {
  const tarefa = buscarTarefa(id);
  if (!tarefa || tarefa.concluida === true) return tarefa;

  return tarefaRepository.atualizar(id, { concluida: true });
}

// A logic coordena a consulta; somente o repository acessa o arquivo.
export function listarTarefas() {
  return tarefaRepository.listar();
}
export function cadastrarTarefa(body) {
  const novaTarefa={
    titulo:body.titulo,
    descricao:body.descricao,
    prioridade:body.prioridade,
    concluida:body.concluida,
  }
  return tarefaRepository.criar(novaTarefa);
}
