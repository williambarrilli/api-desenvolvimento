import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { Tarefa } from "../models/tarefa.js";

// Mantém a rota inicial GET / retornando a primeira tarefa salva.
export async function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; só o repository mexe no arquivo.
export async function listarTarefas() {
  return tarefaRepository.listar();
}

// O model valida os dados antes de salvar no arquivo.
export async function cadastrarTarefa(body) {
  const tarefa = new Tarefa(body);

  return tarefaRepository.criar(tarefa);
}
