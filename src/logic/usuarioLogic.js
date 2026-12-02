import * as usuarioRepository from "../repositories/usuarioRepository.js";
import * as tarefaRepository from "../repositories/tarefaRepository.js";

export class ErroDadosUsuario extends Error {}

export function cadastrarUsuario({ nome, email }) {
  if (typeof nome !== "string" || nome.trim() === "") {
    throw new ErroDadosUsuario("O campo nome deve ser um texto não vazio");
  }

  if (typeof email !== "string" || email.trim() === "") {
    throw new ErroDadosUsuario("O campo email deve ser um texto não vazio");
  }

  return usuarioRepository.criar({ nome: nome.trim(), email: email.trim() });
}

export function buscarUsuarioPorId(id) {
  return usuarioRepository.buscarPorId(id);
}

export class ErroUsuarioComTarefas extends Error {}

export function removerUsuario(id) {
  return usuarioRepository.emTransacao(() => {
    const usuario = usuarioRepository.buscarPorId(id);
    if (!usuario) return null;

    if (tarefaRepository.existeTarefaDoUsuario(id)) {
      throw new ErroUsuarioComTarefas("O usuário possui tarefas vinculadas");
    }

    usuarioRepository.remover(id);
    return usuario;
  });
}
