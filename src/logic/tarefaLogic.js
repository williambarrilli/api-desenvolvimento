import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";
import { Tarefa } from "../models/tarefa.js";

const LIMITE_TAREFAS_ABERTAS = 3;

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

function validarIdTarefa(id) {
  const numeroId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numeroId) || numeroId < 1) {
    throw new DadosTarefaInvalidos("O ID da tarefa deve ser um inteiro positivo válido");
  }

  return numeroId;
}

export function transferirTarefa(id, usuarioId) {
  const numeroId = validarIdTarefa(id);
  validarUsuarioId(usuarioId);
  return tarefaRepository.transferirParaUsuario(numeroId, usuarioId);
}

export function buscarTarefaPorId(id) {
  return tarefaRepository.buscarPorId(validarIdTarefa(id));
}

function validarTarefa(dados) {
  try {
    return new Tarefa(dados);
  } catch (error) {
    throw new DadosTarefaInvalidos(error.message);
  }
}

export function atualizarTarefa(id, { titulo, descricao, prioridade, concluida }) {
  const numeroId = validarIdTarefa(id);
  const atual = tarefaRepository.buscarPorId(numeroId);
  if (atual === null) return null;

  if ([titulo, descricao, prioridade, concluida].every((valor) => valor === undefined)) {
    throw new DadosTarefaInvalidos("Informe ao menos um campo para atualizar");
  }

  const dados = validarTarefa({
    titulo: titulo === undefined ? "Tarefa" : titulo,
    descricao,
    prioridade,
    concluida,
  });

  verificarAlteracaoDePrioridade(atual, prioridade);
  const atualizada = tarefaRepository.atualizarParcial(numeroId, {
    titulo,
    tituloNormalizado: titulo === undefined ? null : dados.titulo.toLowerCase(),
    descricao: descricao === undefined ? undefined : dados.descricao,
    prioridade,
    concluida,
  });

  if (atualizada === null) {
    const tarefa = tarefaRepository.buscarPorId(numeroId);
    if (tarefa === null) return null;
    verificarAlteracaoDePrioridade(tarefa, prioridade);

    const erro = new DadosTarefaInvalidos("Já existe uma tarefa com esse título");
    erro.status = 409;
    throw erro;
  }

  return atualizada;
}

function verificarAlteracaoDePrioridade(tarefa, prioridade) {
  if (tarefa.concluida && prioridade !== undefined && prioridade !== tarefa.prioridade) {
    const erro = new DadosTarefaInvalidos("A prioridade de uma tarefa concluída não pode ser alterada");
    erro.status = 409;
    throw erro;
  }
}

function verificarLimiteDeTarefasAbertas(usuarioId, concluida) {
  if (!concluida && tarefaRepository.contarAbertasPorUsuario(usuarioId) >= LIMITE_TAREFAS_ABERTAS) {
    const erro = new DadosTarefaInvalidos("O usuário já possui 3 tarefas abertas");
    erro.status = 409;
    throw erro;
  }
}

export function cadastrarTarefa({
  titulo, descricao, prioridade, concluida, usuarioId,
}) {
  validarUsuarioId(usuarioId);

  const dadosTarefa = validarTarefa({ titulo, descricao, prioridade: prioridade ?? null, concluida });

  if (!usuarioRepository.buscarPorId(usuarioId)) {
    throw new UsuarioDaTarefaNaoEncontrado("Usuário não encontrado");
  }

  verificarLimiteDeTarefasAbertas(usuarioId, dadosTarefa.concluida);
  const tituloNormalizado = dadosTarefa.titulo.toLowerCase();
  // O cadastro mantém o título original na resposta e no banco.
  const tarefa = tarefaRepository.criar(
    { ...dadosTarefa, titulo, usuarioId },
    tituloNormalizado,
    LIMITE_TAREFAS_ABERTAS,
  );

  if (tarefa === null) {
    verificarLimiteDeTarefasAbertas(usuarioId, dadosTarefa.concluida);
    throw new TarefaDuplicada("Já existe uma tarefa com esse título");
  }

  return tarefa;
}
