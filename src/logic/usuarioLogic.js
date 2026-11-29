import * as usuarioRepository from "../repositories/usuarioRepository.js";

export async function buscarUsuario(id) {
  id = Number(id);

  if (!Number.isInteger(id) || id <= 0) {
    const erro = new Error("ID inválido");
    erro.status = 400;
    throw erro;
  }

  const usuarios = await usuarioRepository.ler();

  for (const usuario of usuarios) {
    if (usuario.id === id) {
      return usuario;
    }
  }

  const erro = new Error("Usuário não encontrado");
  erro.status = 404;
  throw erro;
}