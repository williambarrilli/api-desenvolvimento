import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { Tarefa } from "../models/tarefa.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository acessa o arquivo.
export function listarTarefas() {
  return tarefaRepository.listar();
}

export function cadastrarTarefa(body) {
  let novaTarefa;
  try {
    novaTarefa = new Tarefa(body);
  } catch (error) {
    error.status = 400;
    throw error;
  }

  return tarefaRepository.criar(novaTarefa);
}
