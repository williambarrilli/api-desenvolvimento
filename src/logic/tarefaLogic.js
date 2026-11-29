import { Tarefa } from "../models/tarefa.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";
import * as tarefaRepository from "../repositories/tarefaRepository.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas(concluida, prioridade, busca, usuarioId) {
  if (usuarioId !== undefined) {
    return tarefaRepository.filtrarPorUsuario(usuarioId, concluida, prioridade, busca);
  }
  if (busca !== undefined) {
    return tarefaRepository.pesquisarPorTitulo(busca, concluida, prioridade);
  }

  if (prioridade !== undefined) {
    if (concluida !== undefined) {
      return tarefaRepository.listarPorConclusaoEPrioridade(concluida, prioridade);
    }
    return tarefaRepository.listarPorPrioridade(prioridade);
  }

  if (concluida === undefined) return tarefaRepository.listar();

  return tarefaRepository.listarPorConclusao(concluida);
}
export function cadastrarTarefa(body) {
  if (typeof body.titulo !== "string" || !body.titulo.trim()) {
    throw new Error("O campo titulo é obrigatório");
  }
  if (!Number.isSafeInteger(body.usuarioId) || body.usuarioId <= 0) {
    throw new Error("O campo usuarioId deve ser um inteiro positivo");
  }
  if (!usuarioRepository.buscarPorId(body.usuarioId)) {
    const erro = new Error("Usuário não encontrado");
    erro.status = 404;
    throw erro;
  }
  const novaTarefa = new Tarefa({
    usuarioId:body.usuarioId,
    titulo:body.titulo,
    descricao:body.descricao,
    prioridade:body.prioridade,
    concluida:body.concluida,
  });
  const tituloNormalizado = body.titulo.trim().toLowerCase();
  if (tarefaRepository.buscarPorTituloNormalizado(tituloNormalizado)) {
    const erro = new Error("Já existe uma tarefa com esse título");
    erro.status = 409;
    throw erro;
  }
  return tarefaRepository.criar(novaTarefa);
}

export function obterResumo() {
  return tarefaRepository.obterResumo();
}

export function transferirUsuario(id, body) {
  if (typeof id !== "string" || !/^\d+$/.test(id) || !Number.isSafeInteger(Number(id)) || Number(id) <= 0) {
    throw Object.assign(new Error("ID da tarefa inválido"), { status: 400 });
  }
  const { usuarioId } = body ?? {};
  if (!Number.isSafeInteger(usuarioId) || usuarioId <= 0) {
    throw Object.assign(new Error("O campo usuarioId deve ser um inteiro positivo"), { status: 400 });
  }
  if (!tarefaRepository.buscarPorId(Number(id))) {
    throw Object.assign(new Error("Tarefa não encontrada"), { status: 404 });
  }
  if (!usuarioRepository.buscarPorId(usuarioId)) {
    throw Object.assign(new Error("Usuário não encontrado"), { status: 404 });
  }
  return tarefaRepository.transferirUsuario(Number(id), usuarioId);
}

// Atualização parcial: o mesmo model valida os campos antes de persistir.
export function atualizarTarefa(id, body) {
  if (typeof id !== "string" || !/^\d+$/.test(id) || !Number.isSafeInteger(Number(id)) || Number(id) <= 0) {
    throw Object.assign(new Error("ID da tarefa inválido"), { status: 400 });
  }
  const atual = tarefaRepository.buscarPorId(Number(id));
  if (!atual) throw Object.assign(new Error("Tarefa não encontrada"), { status: 404 });
  const dados = { ...atual };
  for (const campo of ["titulo", "descricao", "prioridade", "concluida"]) {
    if (Object.hasOwn(body, campo)) dados[campo] = body[campo];
  }
  let tarefa;
  try {
    tarefa = new Tarefa(dados);
    if (typeof tarefa.concluida !== "boolean") throw new Error("O campo concluida deve ser booleano");
  } catch (erro) {
    erro.status = 400;
    throw erro;
  }
  const duplicada = tarefaRepository.buscarPorTituloNormalizado(tarefa.titulo.toLowerCase());
  if (duplicada && duplicada.id !== atual.id) {
    throw Object.assign(new Error("Já existe uma tarefa com esse título"), { status: 409 });
  }
  return tarefaRepository.atualizar(atual.id, tarefa);
}
