import * as usuarioRepository from "../repositories/usuarioRepository.js";

export class DadosUsuarioInvalidos extends Error {}

export async function cadastrarUsuario({ nome, email }) {
  if (typeof nome !== "string" || !nome.trim()) {
    throw new DadosUsuarioInvalidos("O campo nome é obrigatório");
  }
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    throw new DadosUsuarioInvalidos("Informe um email válido");
  }

  const usuario = await usuarioRepository.criar({ nome: nome.trim(), email: email.trim() });
  if (usuario === null) {
    const erro = new DadosUsuarioInvalidos("Email já cadastrado");
    erro.status = 409;
    throw erro;
  }

  return usuario;
}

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
