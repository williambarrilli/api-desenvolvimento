import * as usuarioRepository from "../repositories/usuarioRepository.js";
import { Usuario } from "../models/usuario.js";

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

// O model valida nome e email. A logic não deixa repetir email.
export async function cadastrarUsuario(body) {
  const usuario = new Usuario(body);

  // Compara sem os espaços das pontas e sem diferenciar maiúsculas.
  const emailNovo = usuario.email.trim().toLowerCase();
  const usuarios = await usuarioRepository.listar();
  const repetido = usuarios.find(
    (existente) => existente.email.trim().toLowerCase() === emailNovo,
  );

  if (repetido) {
    const erro = new Error("Já existe um usuário com esse email");
    erro.status = 409;
    throw erro;
  }

  return usuarioRepository.criar(usuario);
}
