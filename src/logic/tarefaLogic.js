import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { Tarefa } from "../models/tarefa.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas() {
  return tarefaRepository.listar();
}
function validarTarefa(dados) {
  try {
    return new Tarefa(dados);
  } catch (error) {
    error.status = 400;
    throw error;
  }
}

export function cadastrarTarefa(body) {
  return tarefaRepository.criar(validarTarefa(body));
}

export function atualizarTarefa(id, body) {
  const tarefaAtual = tarefaRepository.buscarPorId(id);
  if (!tarefaAtual) return null;

  const alteracoes = {};

  for (const campo of ["titulo", "descricao", "prioridade", "concluida"]) {
    if (Object.hasOwn(body, campo)) {
      alteracoes[campo] = body[campo];
    }
  }

  if (Object.keys(alteracoes).length === 0) return tarefaAtual;

  const tarefa = validarTarefa({ titulo: tarefaAtual.titulo, ...alteracoes });
  if (Object.hasOwn(alteracoes, "titulo")) {
    alteracoes.titulo = tarefa.titulo;
  }

  return tarefaRepository.atualizar(id, alteracoes);
}
