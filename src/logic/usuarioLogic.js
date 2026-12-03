import * as usuarioRepository from "../repositories/usuarioRepository.js";

// Busca um usuário pelo id. Id inválido é 400, usuário que não existe é 404.
export async function buscarUsuarioPorId(id) {
  const numero = Number(id);

  if (!Number.isInteger(numero) || numero <= 0) {
    const erro = new Error("O id deve ser um número inteiro positivo");
    erro.status = 400;
    throw erro;
  }

  const usuario = await usuarioRepository.buscarPorId(numero);

  if (!usuario) {
    const erro = new Error("Usuário não encontrado");
    erro.status = 404;
    throw erro;
  }

  return usuario;
}
