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

export async function criarUsuario(dados) {
  if (typeof dados.nome !== "string" || dados.nome.trim() === "") {
    const erro = new Error("Nome inválido");
    erro.status = 400;
    throw erro;
  }

  if (typeof dados.email !== "string" || dados.email.trim() === "") {
    const erro = new Error("E-mail inválido");
    erro.status = 400;
    throw erro;
  }

  const usuarios = await usuarioRepository.ler();
  const email = dados.email.trim().toLowerCase();

  for (const usuario of usuarios) {
    if (usuario.email.trim().toLowerCase() === email) {
      const erro = new Error("E-mail já cadastrado");
      erro.status = 409;
      throw erro;
    }
  }

  let id = 1;

  for (const usuario of usuarios) {
    if (usuario.id >= id) {
      id = usuario.id + 1;
    }
  }

  const novoUsuario = {
    id: id,
    nome: dados.nome.trim(),
    email: email
  };

  usuarios.push(novoUsuario);

  await usuarioRepository.salvar(usuarios);

  return novoUsuario;
}