import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas(concluida, prioridade, busca) {
  if (busca !== undefined) {
    return tarefaRepository.pesquisarPorTitulo(busca, concluida, prioridade);
  }

  if (prioridade !== undefined) {
    if (concluida !== undefined) {
      return tarefaRepository.listarPorConclusaoEPrioridade(concluida, prioridade);
    }
    return tarefaRepository.listarPorPrioridade(prioridade);
  }
 
  if (concluida === undefined) return tarefaRepository.listar();

  return tarefaRepository.listarPorConclusao(concluida);
}
export function cadastrarTarefa(body) {
  if (typeof body.titulo !== "string" || !body.titulo.trim()) {
    throw new Error("O campo titulo é obrigatório");
  }
  const tituloNormalizado = body.titulo.trim().toLowerCase();
  if (tarefaRepository.buscarPorTituloNormalizado(tituloNormalizado)) {
    const erro = new Error("Já existe uma tarefa com esse título");
    erro.status = 409;
    throw erro;
  }
  const novaTarefa={
    titulo:body.titulo,
    descricao:body.descricao,
    prioridade:body.prioridade,
    concluida:body.concluida,
  }
  return tarefaRepository.criar(novaTarefa);
}

export function obterResumo() {
  return tarefaRepository.obterResumo();
}

export function listarUsuarios() {
  return usuarioRepository.listarUsuarios();
}

import { validarId } from './validacoes.js';

export function filtrarTarefa({ usuarioId } = {}) {
  const idFiltro = usuarioId === undefined ? null : validarId(usuarioId, 'usuarioId');
  return tarefaRepository.listar({ usuarioId: idFiltro });
}