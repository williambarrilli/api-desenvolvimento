import * as usuarioRepository from "../repositories/usuarioRepository.js";
import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { Usuario } from "../models/usuario.js";

export function listarUsuarios() {
  return usuarioRepository.listar();
}

// O model valida nome e email antes de salvar no banco.
export function cadastrarUsuario(body) {
  const usuario = new Usuario(body);

  // O email não pode ser repetido (ignora espaços e maiúsculas).
  if (usuarioRepository.buscarPorEmail(usuario.email)) {
    const erro = new Error("Já existe um usuário com esse email");
    erro.status = 409;
    throw erro;
  }

  return usuarioRepository.criar(usuario);
}

// Busca um usuário pelo id. Id inválido é 400, usuário que não existe é 404.
export function buscarUsuarioPorId(id) {
  const numero = Number(id);

  if (!Number.isInteger(numero) || numero <= 0) {
    const erro = new Error("O id deve ser um número inteiro positivo");
    erro.status = 400;
    throw erro;
  }

  const usuario = usuarioRepository.buscarPorId(numero);

  if (!usuario) {
    const erro = new Error("Usuário não encontrado");
    erro.status = 404;
    throw erro;
  }

  return usuario;
}

// Lista as tarefas de um usuário. Antes confere se o usuário existe (400/404).
export function listarTarefasDoUsuario(id) {
  const usuario = buscarUsuarioPorId(id);

  return tarefaRepository.listarPorUsuario(usuario.id);
}

// Só exclui usuário que não tem tarefas. Se tiver, é 409.
export function removerUsuario(id) {
  const usuario = buscarUsuarioPorId(id);
  const tarefas = tarefaRepository.listarPorUsuario(usuario.id);

  if (tarefas.length > 0) {
    const erro = new Error("O usuário tem tarefas e não pode ser excluído");
    erro.status = 409;
    throw erro;
  }

  usuarioRepository.remover(usuario.id);

  return usuario;
}

// Conta as tarefas de um usuário: total, concluídas, pendentes e por prioridade.
export function obterResumoDoUsuario(id) {
  const usuario = buscarUsuarioPorId(id);
  const tarefas = tarefaRepository.listarPorUsuario(usuario.id);
  const concluidas = tarefas.filter((tarefa) => tarefa.concluida).length;

  return {
    usuarioId: usuario.id,
    total: tarefas.length,
    concluidas,
    pendentes: tarefas.length - concluidas,
    porPrioridade: {
      baixa: tarefas.filter((tarefa) => tarefa.prioridade === "baixa").length,
      media: tarefas.filter((tarefa) => tarefa.prioridade === "media").length,
      alta: tarefas.filter((tarefa) => tarefa.prioridade === "alta").length,
    },
  };
}
