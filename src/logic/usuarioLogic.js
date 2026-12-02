import * as usuarioRepository from "../repositories/usuarioRepository.js";

export class ErroDadosUsuario extends Error {}

export function cadastrarUsuario({ nome, email }) {
  if (typeof nome !== "string" || nome.trim() === "") {
    throw new ErroDadosUsuario("O campo nome deve ser um texto não vazio");
  }

  if (typeof email !== "string" || email.trim() === "") {
    throw new ErroDadosUsuario("O campo email deve ser um texto não vazio");
  }

  const emailCadastro = email.trim();
  const emailNormalizado = emailCadastro.toLowerCase();

  return usuarioRepository.emTransacao(() => {
    if (usuarioRepository.existeEmail(emailNormalizado)) return null;

    return usuarioRepository.criar({ nome: nome.trim(), email: emailCadastro });
  });
}

export function buscarUsuarioPorId(id) {
  return usuarioRepository.buscarPorId(id);
}
