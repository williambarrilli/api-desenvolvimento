import * as tarefaRepository from "../repositories/tarefaRepository.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas() {
  return tarefaRepository.listar();
}

export function resumirTarefasDoUsuario(id) {
  const contagem = tarefaRepository.contarTarefasDoUsuario(id);
  if (!contagem) return null;

  const { usuarioId, total, concluidas, pendentes, baixa, media, alta } = contagem;
  return { usuarioId, total, concluidas, pendentes, porPrioridade: { baixa, media, alta } };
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