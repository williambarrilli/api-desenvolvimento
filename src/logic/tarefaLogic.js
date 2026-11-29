import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { Tarefa } from "../models/tarefa.js";

export function listarTarefas() {
  return tarefaRepository.listar();
}

export function cadastrarTarefa(titulo, descricao, prioridade, concluida, usuarioID) {
  const novaTarefa = new Tarefa(
    titulo,
    descricao,
    prioridade,
    concluida,
    usuarioID
  );

  return tarefaRepository.cadastrarTarefa(novaTarefa);
}