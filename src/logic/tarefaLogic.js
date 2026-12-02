import * as tarefaRepository from "../repositories/tarefaRepository.js";

export class DadosTarefaInvalidos extends Error {}

export function buscarTarefaPorId(id) {
  const numeroId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numeroId) || numeroId < 1) {
    throw new DadosTarefaInvalidos("O ID deve ser um inteiro positivo válido");
  }

  return tarefaRepository.buscarPorId(numeroId);
}

export function cadastrarTarefa({ titulo, descricao = "", prioridade = "media" }) {
  if (typeof titulo !== "string" || titulo.trim() === "") {
    throw new DadosTarefaInvalidos("O campo titulo é obrigatório");
  }

  if (typeof descricao !== "string") {
    throw new DadosTarefaInvalidos("O campo descricao deve ser um texto");
  }

  if (!["baixa", "media", "alta"].includes(prioridade)) {
    throw new DadosTarefaInvalidos("Prioridade inválida");
  }

  return tarefaRepository.criar({
    titulo: titulo.trim(), descricao, prioridade, concluida: false,
  });
}

export async function obterTarefa() {
  return tarefaRepository.ler();
}
