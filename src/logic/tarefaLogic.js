import * as tarefaRepository from "../repositories/tarefaRepository.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas(concluida) {
  if (concluida === undefined) {
    return tarefaRepository.listar();
  }

  if (concluida !== "true" && concluida !== "false") {
    const error = new Error("O parâmetro concluida deve ser true ou false");
    error.status = 400;
    throw error;
  }

  return tarefaRepository.listarPorConclusao(concluida === "true");
}

export function cadastrarTarefa(body) {
  const novaTarefa = {
    titulo: body.titulo,
    descricao: body.descricao,
    prioridade: body.prioridade,
    concluida: body.concluida,
  };
  return tarefaRepository.criar(novaTarefa);
}