import * as usuarioRepository from "../repositories/usuarioRepository.js";

export function listarUsuarios() {
  return usuarioRepository.listar();
}
