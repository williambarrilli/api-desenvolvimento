import * as usuarioRepository from "../repositories/usuarioRepository.js";

export class DadosUsuarioInvalidos extends Error {}

export function validarId(id) {
  const numeroId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numeroId) || numeroId < 1) {
    throw new DadosUsuarioInvalidos("O ID deve ser um inteiro positivo válido");
  }

  return numeroId;
}

export function buscarUsuarioPorId(id) {
  return usuarioRepository.buscarPorId(validarId(id));
}
