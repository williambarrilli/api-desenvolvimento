import * as usuarioRepository from "../repositories/usuarioRepository.js";

export function buscarUsuarioPorId(id) {
  const usuario = usuarioRepository.buscarPorId(id);
  if (!usuario) return null;

  const { nome, email } = usuario;
  return { id: usuario.id, nome, email };
}
