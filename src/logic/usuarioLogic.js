import * as usuarioRepository from "../repositories/usuarioRepository.js";
import * as tarefaRepository from "../repositories/tarefaRepository.js";

function erroComStatus(status, mensagem) {
  const erro = new Error(mensagem);
  erro.status = status;
  return erro;
}

export function cadastrarUsuario({ nome, email }) {
  if (typeof nome !== "string" || nome.trim() === "") {
    throw erroComStatus(400, "O campo nome deve ser um texto não vazio");
  }

  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+$/.test(email.trim())) {
    throw erroComStatus(400, "O campo email deve conter um e-mail válido");
  }

  return usuarioRepository.criar({ nome: nome.trim(), email: email.trim() });
}

function dadosPublicos(usuario) {
  if (!usuario) return null;

  const { nome, email } = usuario;
  return { id: usuario.id, nome, email };
}

export function buscarUsuarioPorId(id) {
  return dadosPublicos(usuarioRepository.buscarPorId(id));
}

export function removerUsuario(id) {
  if (!usuarioRepository.buscarPorId(id)) return null;

  if (tarefaRepository.listarPorUsuario(id).length > 0) {
    throw erroComStatus(409, "O usuário possui tarefas vinculadas");
  }

  return dadosPublicos(usuarioRepository.remover(id));
}
