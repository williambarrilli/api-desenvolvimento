import * as usuarioRepository from "../repositories/usuarioRepository.js";

export function buscarUsuario(id) {
  return usuarioRepository.buscarPorId(id);
}
