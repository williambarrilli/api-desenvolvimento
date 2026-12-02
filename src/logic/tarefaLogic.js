import * as tarefaRepository from "../repositories/tarefaRepository.js";
import {
  ErroValidacaoTarefa,
  validarPrioridade,
  validarTitulo,
} from "../models/tarefa.js";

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

export function atualizarTarefa(id, body) {
  if (!Number.isSafeInteger(id) || id < 1) {
    throw new ErroValidacaoTarefa("O id deve ser um número inteiro positivo");
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new ErroValidacaoTarefa("O corpo deve ser um objeto JSON");
  }

  const alteracoes = {};

  if (Object.hasOwn(body, "titulo")) {
    alteracoes.titulo = validarTitulo(body.titulo);
  }

  if (Object.hasOwn(body, "descricao")) {
    if (typeof body.descricao !== "string") {
      throw new ErroValidacaoTarefa("O campo descricao deve ser um texto");
    }
    alteracoes.descricao = body.descricao;
  }

  if (Object.hasOwn(body, "prioridade")) {
    alteracoes.prioridade = validarPrioridade(body.prioridade);
  }

  if (Object.hasOwn(body, "concluida")) {
    if (typeof body.concluida !== "boolean") {
      throw new ErroValidacaoTarefa("O campo concluida deve ser um booleano");
    }
    alteracoes.concluida = body.concluida;
  }

  if (Object.keys(alteracoes).length === 0) {
    return tarefaRepository.buscarPorId(id);
  }

  return tarefaRepository.atualizar(id, alteracoes);
}
