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
    throw erroValidacao("Email já cadastrado");
  }
  return usuarioRepository.criar(nome.trim(), email.trim());
}

export function listarUsuarios() {
  return usuarioRepository.listar();
}
