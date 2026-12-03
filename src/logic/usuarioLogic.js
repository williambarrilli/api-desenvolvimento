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
