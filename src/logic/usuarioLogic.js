import * as usuarioRepository from "../repositories/usuarioRepository.js";
import * as tarefaRepository from "../repositories/tarefaRepository.js";

const formatoEmail = /^[^\s@]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;

export class DadosUsuarioInvalidos extends Error {}

export class EmailDuplicado extends Error {}

export class UsuarioComTarefas extends Error {}

export function listarUsuarios() {
  return usuarioRepository.listar();
}

function validarId(id) {
  const numeroId = Number(id);

  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numeroId) || numeroId < 1) {
    throw new DadosUsuarioInvalidos("O ID deve ser um inteiro positivo válido");
  }

  return numeroId;
}

export function buscarUsuarioPorId(id) {
  return usuarioRepository.buscarPorId(validarId(id));
}

export function excluirUsuario(id) {
  const numeroId = validarId(id);
  const excluido = usuarioRepository.removerSemTarefas(numeroId);

  if (excluido === null && usuarioRepository.buscarPorId(numeroId)) {
    throw new UsuarioComTarefas("O usuário possui tarefas vinculadas");
  }

  return excluido;
}

export function listarTarefasDoUsuario(id) {
  const usuario = buscarUsuarioPorId(id);

  return usuario === null ? null : tarefaRepository.listarPorUsuario(usuario.id);
}

export function resumirTarefasDoUsuario(id) {
  const usuario = buscarUsuarioPorId(id);

  return usuario === null ? null : tarefaRepository.resumir(usuario.id);
}

export function cadastrarUsuario({ nome, email }) {
  if (typeof nome !== "string" || nome.trim() === "") {
    throw new DadosUsuarioInvalidos("O campo nome é obrigatório");
  }

  if (typeof email !== "string" || !formatoEmail.test(email.trim())) {
    throw new DadosUsuarioInvalidos("Informe um email válido");
  }

  const emailSemEspacos = email.trim();
  const usuario = usuarioRepository.criar(
    { nome: nome.trim(), email: emailSemEspacos },
    emailSemEspacos.toLowerCase(),
  );

  if (usuario === null) {
    throw new EmailDuplicado("Email já cadastrado");
  }

  return usuario;
}
