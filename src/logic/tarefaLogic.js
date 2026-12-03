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

export function removerTarefa(id) {
  return tarefaRepository.removerPorId(validarId(id));
}

export function atualizarTarefa(id, { titulo, descricao, prioridade, concluida }) {
  const numeroId = validarId(id);
  if (titulo !== undefined && (typeof titulo !== "string" || !titulo.trim())) {
    throw new DadosTarefaInvalidos("O campo titulo deve ser um texto não vazio");
  }
  if (descricao !== undefined && typeof descricao !== "string") {
    throw new DadosTarefaInvalidos("O campo descricao deve ser um texto");
  }
  if (prioridade !== undefined && !["baixa", "media", "alta"].includes(prioridade)) {
    throw new DadosTarefaInvalidos("Prioridade inválida");
  }
  if (concluida !== undefined && typeof concluida !== "boolean") {
    throw new DadosTarefaInvalidos("O campo concluida deve ser booleano");
  }

  return tarefaRepository.atualizar(numeroId, {
    titulo: titulo?.trim(), descricao, prioridade, concluida,
  });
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
