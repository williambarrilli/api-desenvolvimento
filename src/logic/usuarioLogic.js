import * as usuarioRepository from "../repositories/usuarioRepository.js";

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
