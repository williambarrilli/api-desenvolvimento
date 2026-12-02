import * as usuarioRepository from "../repositories/usuarioRepository.js";
import * as tarefaRepository from "../repositories/tarefaRepository.js";

export function buscarUsuario(id) {
  return usuarioRepository.buscarPorId(id);
}

export function criarUsuario(body) {
  if (typeof body.nome !== "string" || body.nome.trim() === "") {
    throw new Error("O campo nome é obrigatório");
  }

  if (typeof body.email !== "string" || !/^\S+@\S+\.\S+$/.test(body.email.trim())) {
    throw new Error("O campo email deve ser um e-mail válido");
  }

  const email = body.email.trim().toLowerCase();

  const duplicado = usuarioRepository
    .listar()
    .some((usuario) => usuario.email.trim().toLowerCase() === email);

  if (duplicado) {
    const erro = new Error("Já existe um usuário com esse e-mail");
    erro.status = 409;
    throw erro;
  }

  return usuarioRepository.criar({ nome: body.nome.trim(), email });
}

export function listarTarefasDoUsuario(id) {
  return tarefaRepository.listar().filter((tarefa) => tarefa.usuarioId === id);
}
