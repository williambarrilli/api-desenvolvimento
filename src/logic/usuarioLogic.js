import * as usuarioRepository from "../repositories/usuarioRepository.js";
import { Usuario } from "../models/usuario.js";

export function listarUsuarios() {
  return usuarioRepository.listar();
}

// O model valida nome e email antes de salvar no banco.
export function cadastrarUsuario(body) {
  const usuario = new Usuario(body);

  return usuarioRepository.criar(usuario);
}
