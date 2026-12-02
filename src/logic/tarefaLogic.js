import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";
import { Tarefa } from "../models/tarefa.js";

// Mantém a rota inicial GET / retornando a tarefa de ID 1.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository acessa o arquivo.
export function listarTarefas() {
  return tarefaRepository.listar();
}

export function cadastrarTarefa(body) {
  const { usuarioId } = body;
  if (!Number.isSafeInteger(usuarioId) || usuarioId < 1) {
    const erro = new Error("O campo usuarioId deve ser um inteiro positivo");
    erro.status = 400;
    throw erro;
  }

  let novaTarefa;
  try {
    novaTarefa = new Tarefa(body);
  } catch (error) {
    error.status = 400;
    throw error;
  }

  if (!usuarioRepository.buscarPorId(usuarioId)) {
    const erro = new Error("Usuário não encontrado");
    erro.status = 404;
    throw erro;
  }

  return tarefaRepository.criar({ ...novaTarefa, usuarioId });
}
