import * as usuarioRepository from "../repositories/usuarioRepository.js";
import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { resumir } from "./tarefaLogic.js";

export class DadosUsuarioInvalidos extends Error {}

export async function cadastrarUsuario({ nome, email }) {
  if (typeof nome !== "string" || !nome.trim()) {
    throw new DadosUsuarioInvalidos("O campo nome é obrigatório");
  }
  if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    throw new DadosUsuarioInvalidos("Informe um email válido");
  }

  const usuario = await usuarioRepository.criar({ nome: nome.trim(), email: email.trim() });
  if (usuario === null) {
    const erro = new DadosUsuarioInvalidos("Email já cadastrado");
    erro.status = 409;
    throw erro;
  }

  return usuario;
}

export function validarId(id) {
  const numeroId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numeroId) || numeroId < 1) {
    throw new DadosUsuarioInvalidos("O ID deve ser um inteiro positivo válido");
  }

  return numeroId;
}

export function buscarUsuarioPorId(id) {
  return usuarioRepository.buscarPorId(validarId(id));
}

export async function listarTarefasDoUsuario(id) {
  const usuario = await buscarUsuarioPorId(id);
  if (usuario === null) return null;

  const tarefas = await tarefaRepository.ler();
  return tarefas.filter((tarefa) => tarefa.usuarioId === usuario.id);
}

export function excluirUsuario(id) {
  return usuarioRepository.remover(validarId(id), verificarVinculos);
}

export async function resumirTarefasDoUsuario(id) {
  const tarefas = await listarTarefasDoUsuario(id);
  return tarefas === null ? null : resumir(tarefas);
}

async function verificarVinculos(id) {
  const tarefas = await tarefaRepository.ler();
  if (tarefas.some((tarefa) => tarefa.usuarioId === id)) {
    const erro = new DadosUsuarioInvalidos("O usuário possui tarefas vinculadas");
    erro.status = 409;
    throw erro;
  }
}
