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

export function buscarTarefa(id) {
  id = Number(id);

  if (!Number.isInteger(id) || id <= 0) {
    const erro = new Error("ID inválido");
    erro.status = 400;
    throw erro;
  }

  const tarefa = tarefaRepository.buscarPorId(id);

  if (!tarefa) {
    const erro = new Error("Tarefa não encontrada");
    erro.status = 404;
    throw erro;
  }

  return tarefa;
}