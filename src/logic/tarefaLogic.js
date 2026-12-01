import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";
import { Tarefa } from "../models/tarefa.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas(prioridade, busca, usuarioId) {
  return tarefaRepository.listar(prioridade, busca, usuarioId);
}

export function resumirTarefas() {
  return tarefaRepository.resumir();
}

export class DadosTarefaInvalidos extends Error {}

export class TarefaDuplicada extends Error {}

export class UsuarioDaTarefaNaoEncontrado extends Error {}

function validarUsuarioId(usuarioId) {
  if (!Number.isSafeInteger(usuarioId) || usuarioId <= 0) {
    throw new DadosTarefaInvalidos("O campo usuarioId deve ser um inteiro positivo");
  }
}

export function transferirTarefa(id, usuarioId) {
  const numeroId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numeroId) || numeroId < 1) {
    throw new DadosTarefaInvalidos("O ID da tarefa deve ser um inteiro positivo válido");
  }

  validarUsuarioId(usuarioId);
  return tarefaRepository.transferirParaUsuario(numeroId, usuarioId);
}

export function cadastrarTarefa({
  titulo, descricao, prioridade, concluida, usuarioId,
}) {
  validarUsuarioId(usuarioId);

  let dadosTarefa;
  try {
    dadosTarefa = new Tarefa({ titulo, descricao, prioridade: prioridade ?? null, concluida });
  } catch (error) {
    throw new DadosTarefaInvalidos(error.message);
  }

  if (!usuarioRepository.buscarPorId(usuarioId)) {
    throw new UsuarioDaTarefaNaoEncontrado("Usuário não encontrado");
  }

  const tituloNormalizado = dadosTarefa.titulo.toLowerCase();
  // O cadastro mantém o título original na resposta e no banco.
  const tarefa = tarefaRepository.criar(
    { ...dadosTarefa, titulo, usuarioId },
    tituloNormalizado,
  );

  if (tarefa === null) {
    throw new TarefaDuplicada("Já existe uma tarefa com esse título");
  }

  return tarefa;
}
