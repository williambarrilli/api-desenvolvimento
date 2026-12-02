import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";

// Mantém a rota inicial GET / retornando a tarefa de ID 1.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository acessa o arquivo.
export function listarTarefas() {
  return tarefaRepository.listar();
}

export function listarTarefasDoUsuario(usuarioId) {
  if (!usuarioRepository.buscarPorId(usuarioId)) return null;

  return tarefaRepository.listarPorUsuario(usuarioId);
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
