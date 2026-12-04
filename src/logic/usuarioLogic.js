import * as usuarioRepository from "../repositories/usuarioRepository.js";
import * as tarefaRepository from "../repositories/tarefaRepository.js";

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



export function criarUsuario(dados) {
  const nome = typeof dados?.nome === 'string' ? dados.nome.trim() : '';
  const email = typeof dados?.email === 'string' ? dados.email.trim() : '';

  if (!nome) {
    throw criarErro(400, 'Nome é obrigatório');
  }
  
  if (usuarioRepository.buscarPorEmail(email)) {
    throw criarErro(409, 'E-mail já cadastrado');
  }

  try {
    return usuarioRepository.criar({ nome, email });
  } catch (erro) {
    // Rede de segurança: a constraint UNIQUE do banco também barra duplicados.
    if (String(erro.message).includes('UNIQUE constraint failed')) {
      throw criarErro(409, 'E-mail já cadastrado');
    }
    throw erro;
  }
}

function validarId(idParam) {
  if (!/^\d+$/.test(idParam) || !Number.isSafeInteger(Number(idParam)) || Number(idParam) < 1) {
    throw criarErro(400, 'ID inválido');
  }
  return Number(idParam);
}

export function buscarUsuarioPorId(idParam) {
  const usuario = usuarioRepository.buscarPorId(validarId(idParam));
  if (!usuario) {
    throw criarErro(404, 'Usuário não encontrado');
  }
  return usuario;
}

export function resumoDoUsuario(idParam) {
  const id = validarId(idParam);

  const usuario = usuarioRepository.buscarPorId(id);
  if (!usuario) {
    throw criarErro(404, 'Usuário não encontrado');
  }

  return { usuario, ...tarefaRepository.contarPorUsuario(id) };
}
