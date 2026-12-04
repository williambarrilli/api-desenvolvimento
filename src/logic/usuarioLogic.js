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

function criarErro(status, mensagem) {
  const erro = new Error(mensagem);
  erro.status = status;
  return erro;
}

export function buscarUsuarioPorId(idParam) {
  // Valida a string original: Number('1e0') ou Number('') passariam como números.
  if (!idParam || !Number.isSafeInteger(Number(idParam)) || Number(idParam) < 1) {
    throw criarErro(400, 'ID inválido');
  }

  const usuario = usuarioRepository.buscarPorId(Number(idParam));

  if (!usuario) {
    throw criarErro('Usuário não encontrado');
  }

  return usuario;
}
