import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";

function erroValidacao(mensagem) {
  return Object.assign(new Error(mensagem), { status: 400 });
}

export function cadastrarUsuario(body) {
  const { nome, email } = body ?? {};
  if (typeof nome !== "string" || !nome.trim()) {
    throw erroValidacao("O campo nome é obrigatório");
  }
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    throw erroValidacao("Informe um email válido");
  }
  if (usuarioRepository.buscarPorEmail(email.trim())) {
    throw Object.assign(new Error("Email já cadastrado"), { status: 409 });
  }
  return usuarioRepository.criar(nome.trim(), email.trim());
}

export function listarUsuarios() {
  return usuarioRepository.listar();
}

export function buscarUsuarioPorId(id) {
  if (typeof id !== "string" || !/^\d+$/.test(id) || !Number.isSafeInteger(Number(id)) || Number(id) <= 0) {
    throw erroValidacao("ID inválido");
  }
  const usuario = usuarioRepository.buscarPorId(Number(id));
  if (!usuario) {
    throw Object.assign(new Error("Usuário não encontrado"), { status: 404 });
  }
  return usuario;
}

export function listarTarefasDoUsuario(id) {
  const usuario = buscarUsuarioPorId(id);
  return tarefaRepository.listarPorUsuario(usuario.id);
}

export function excluirUsuario(id) {
  const usuario = buscarUsuarioPorId(id);
  if (tarefaRepository.listarPorUsuario(usuario.id).length > 0) {
    throw Object.assign(new Error("Usuário possui tarefas vinculadas"), { status: 409 });
  }
  usuarioRepository.remover(usuario.id);
  return { mensagem: "Usuário excluído com sucesso" };
}

export function obterResumoDoUsuario(id) {
  const usuario = buscarUsuarioPorId(id);
  return tarefaRepository.obterResumoPorUsuario(usuario.id);
}
