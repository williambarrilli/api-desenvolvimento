import { Tarefa } from "../models/tarefa.js";
import * as tarefaRepository from "../repositories/tarefaRepository.js";

// Mantém a rota inicial GET / retornando a primeira tarefa.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece a persistência.
export function listarTarefas() {
  return tarefaRepository.listar();
}
export function cadastrarTarefa(body) {
  let tarefa;
  try {
    tarefa = new Tarefa(body);
  } catch (error) {
    error.status = 400;
    throw error;
  }
  return tarefaRepository.criar(tarefa);
}
