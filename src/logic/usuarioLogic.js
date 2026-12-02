import * as usuarioRepository from "../repositories/usuarioRepository.js";

export function buscarUsuarioPorId(id) {
  return usuarioRepository.buscarPorId(id);
}
