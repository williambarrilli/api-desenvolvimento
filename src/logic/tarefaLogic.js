import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";
import { Tarefa } from "../models/tarefa.js";

const LIMITE_TAREFAS_ABERTAS = 3;

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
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

  if (tarefa.usuarioId === null) return tarefaRepository.criar(tarefa);

  return tarefaRepository.emTransacao(() => {
    if (!usuarioRepository.buscarPorId(tarefa.usuarioId)) {
      const erro = new Error("Usuário não encontrado");
      erro.status = 404;
      throw erro;
    }

    if (!tarefa.concluida && tarefaRepository.contarAbertasPorUsuario(tarefa.usuarioId) >= LIMITE_TAREFAS_ABERTAS) {
      const erro = new Error("O usuário já tem três tarefas abertas");
      erro.status = 409;
      throw erro;
    }

    return tarefaRepository.criar(tarefa);
  });
}
