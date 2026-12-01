import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";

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

  if (!usuarioRepository.buscarPorId(usuarioId)) {
    throw new UsuarioDaTarefaNaoEncontrado("Usuário não encontrado");
  }

  const tituloNormalizado = titulo.trim().toLowerCase();
  const tarefa = tarefaRepository.criar(
    { titulo, descricao, prioridade, concluida, usuarioId },
    tituloNormalizado,
  );

  if (tarefa === null) {
    throw new TarefaDuplicada("Já existe uma tarefa com esse título");
  }

  return tarefa;
}
