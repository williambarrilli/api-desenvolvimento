import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";
import { Tarefa } from "../models/tarefa.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas() {
  return tarefaRepository.listar();
}

export class ErroDadosTarefa extends Error {}

export function cadastrarTarefa(body) {
  const { usuarioId } = body;
  if (!Number.isSafeInteger(usuarioId) || usuarioId < 1) {
    throw new ErroDadosTarefa("O campo usuarioId deve ser um inteiro positivo");
  }

  if (!usuarioRepository.buscarPorId(usuarioId)) return null;

  let tarefa;
  try {
    tarefa = new Tarefa(body);
  } catch (error) {
    throw new ErroDadosTarefa(error.message);
  }

  if (tarefa.descricao !== null && typeof tarefa.descricao !== "string") {
    throw new ErroDadosTarefa("O campo descricao deve ser um texto");
  }

  if (typeof tarefa.concluida !== "boolean") {
    throw new ErroDadosTarefa("O campo concluida deve ser um booleano");
  }

  return tarefaRepository.criar({ ...tarefa, usuarioId });
}
