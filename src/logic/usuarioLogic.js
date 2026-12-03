import * as usuarioRepository from "../repositories/usuarioRepository.js";
import { ErroConflito, ErroValidacao } from "./erros.js";

export function buscarUsuarioPorId(id) {
  return usuarioRepository.buscarPorId(id);
}

export function cadastrarUsuario(dados) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    throw new ErroValidacao("O corpo da requisição deve ser um objeto");
  }

  if (typeof dados.nome !== "string" || dados.nome.trim() === "") {
    throw new ErroValidacao("O campo nome é obrigatório");
  }

  if (typeof dados.email !== "string" || dados.email.trim() === "") {
    throw new ErroValidacao("O campo email é obrigatório");
  }

  const emailNormalizado = dados.email.trim().toLowerCase();
  const duplicado = usuarioRepository
    .listar()
    .some((usuario) => usuario.email.trim().toLowerCase() === emailNormalizado);

  if (duplicado) {
    throw new ErroConflito("Já existe um usuário com esse e-mail");
  }

  return usuarioRepository.criar({
    nome: dados.nome.trim(),
    email: dados.email.trim(),
  });
}
