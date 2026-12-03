import * as tarefaRepository from "../repositories/tarefaRepository.js";

export class DadosTarefaInvalidos extends Error {}

function validarId(id) {
  const numeroId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numeroId) || numeroId < 1) {
    throw new DadosTarefaInvalidos("O ID deve ser um inteiro positivo válido");
  }
  return numeroId;
}

export function buscarTarefaPorId(id) {
  return tarefaRepository.buscarPorId(validarId(id));
}

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas() {
  return tarefaRepository.listar();
}
export function cadastrarTarefa(body) {
  const novaTarefa={
    titulo:body.titulo,
    descricao:body.descricao,
    prioridade:body.prioridade,
    concluida:body.concluida,
  }
  return tarefaRepository.criar(novaTarefa);
}
