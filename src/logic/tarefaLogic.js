import * as tarefaRepository from "../repositories/tarefaRepository.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas(prioridade, busca) {
  return tarefaRepository.listar(prioridade, busca);
}

export function resumirTarefas() {
  return tarefaRepository.resumir();
}

export class DadosTarefaInvalidos extends Error {}

export class TarefaDuplicada extends Error {}

export function cadastrarTarefa({ titulo, descricao, prioridade, concluida }) {
  if (typeof titulo !== "string" || titulo.trim() === "") {
    throw new DadosTarefaInvalidos("O campo titulo é obrigatório");
  }

  if (descricao != null && typeof descricao !== "string") {
    throw new DadosTarefaInvalidos("O campo descricao deve ser um texto");
  }

  if (prioridade != null && !["baixa", "media", "alta"].includes(prioridade)) {
    throw new DadosTarefaInvalidos("Prioridade inválida");
  }

  if (concluida !== undefined && typeof concluida !== "boolean") {
    throw new DadosTarefaInvalidos("O campo concluida deve ser booleano");
  }

  const tituloNormalizado = titulo.trim().toLowerCase();
  const tarefa = tarefaRepository.criar(
    { titulo, descricao, prioridade, concluida },
    tituloNormalizado,
  );

  if (tarefa === null) {
    throw new TarefaDuplicada("Já existe uma tarefa com esse título");
  }

  return tarefa;
}
