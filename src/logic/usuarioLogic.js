import * as usuarioRepository from "../repositories/usuarioRepository.js";

function normalizarEmail(email) {
  return email.trim().toLowerCase();
}

function erroCadastro(status, mensagem) {
  const erro = new Error(mensagem);
  erro.status = status;
  return erro;
}

export function cadastrarUsuario({ nome, email }) {
  if (typeof nome !== "string" || nome.trim() === "") {
    throw erroCadastro(400, "O campo nome deve ser um texto não vazio");
  }

  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+$/.test(email.trim())) {
    throw erroCadastro(400, "O campo email deve conter um e-mail válido");
  }

  const emailNormalizado = normalizarEmail(email);
  const duplicado = usuarioRepository.listar().some((usuario) =>
    typeof usuario.email === "string" && normalizarEmail(usuario.email) === emailNormalizado,
  );
  if (duplicado) {
    throw erroCadastro(409, "Já existe um usuário com esse e-mail");
  }

  return usuarioRepository.criar({ nome: nome.trim(), email: emailNormalizado });
}

export function buscarUsuarioPorId(id) {
  const usuario = usuarioRepository.buscarPorId(id);
  if (!usuario) return null;

  const { nome, email } = usuario;
  return { id: usuario.id, nome, email };
}
