import { Tarefa } from "../models/tarefa.js";
import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas(concluida, prioridade, busca, usuarioId) {
  let tarefas = tarefaRepository.listar();

  if (concluida !== undefined) {
    tarefas = tarefas.filter((tarefa) => tarefa.concluida === (concluida === "true"));
  }

  if (prioridade !== undefined) {
    tarefas = tarefas.filter((tarefa) => tarefa.prioridade === prioridade);
  }

  if (busca !== undefined) {
    tarefas = tarefas.filter((tarefa) =>
      tarefa.titulo.toLowerCase().includes(String(busca).toLowerCase()),
    );
  }

  if (usuarioId !== undefined) {
    tarefas = tarefas.filter((tarefa) => tarefa.usuarioId === Number(usuarioId));
  }

  return tarefas;
}
export function buscarTarefa(id) {
  return tarefaRepository.buscarPorId(id);
}

export function atualizarTarefa(id, body) {
  const dados = {};

  if (body.titulo !== undefined) {
    if (typeof body.titulo !== "string" || body.titulo.trim() === "") {
      throw new Error("O campo titulo deve ser um texto não vazio");
    }
    dados.titulo = body.titulo.trim();
  }

  if (body.descricao !== undefined) {
    if (typeof body.descricao !== "string") {
      throw new Error("O campo descricao deve ser um texto");
    }
    dados.descricao = body.descricao;
  }

  if (body.prioridade !== undefined) {
    if (!["baixa", "media", "alta"].includes(body.prioridade)) {
      throw new Error("O campo prioridade deve ser baixa, media ou alta");
    }
    dados.prioridade = body.prioridade;
  }

  if (body.concluida !== undefined) {
    if (typeof body.concluida !== "boolean") {
      throw new Error("O campo concluida deve ser true ou false");
    }
    dados.concluida = body.concluida;
  }

  return tarefaRepository.atualizar(id, dados);
}

export function removerTarefa(id) {
  const tarefa = tarefaRepository.buscarPorId(id);

  if (tarefa) {
    tarefaRepository.remover(id);
  }

  return tarefa;
}

export function concluirTarefa(id) {
  return tarefaRepository.atualizar(id, { concluida: true });
}

export function obterResumo() {
  const tarefas = tarefaRepository.listar();
  const concluidas = tarefas.filter((tarefa) => tarefa.concluida).length;

  return {
    total: tarefas.length,
    concluidas,
    pendentes: tarefas.length - concluidas,
    porPrioridade: {
      baixa: tarefas.filter((tarefa) => tarefa.prioridade === "baixa").length,
      media: tarefas.filter((tarefa) => tarefa.prioridade === "media").length,
      alta: tarefas.filter((tarefa) => tarefa.prioridade === "alta").length,
    },
  };
}

export function cadastrarTarefa(body) {
  const novaTarefa = new Tarefa(body);

  if (!Number.isInteger(body.usuarioId) || body.usuarioId <= 0) {
    throw new Error("O campo usuarioId é obrigatório e deve ser um número inteiro positivo");
  }

  if (!usuarioRepository.buscarPorId(body.usuarioId)) {
    const erro = new Error("Usuário não encontrado");
    erro.status = 404;
    throw erro;
  }

  const duplicada = tarefaRepository
    .listar()
    .some((tarefa) => tarefa.titulo.trim().toLowerCase() === novaTarefa.titulo.toLowerCase());

  if (duplicada) {
    const erro = new Error("Já existe uma tarefa com esse título");
    erro.status = 409;
    throw erro;
  }

  return tarefaRepository.criar({ ...novaTarefa, usuarioId: body.usuarioId });
}

export function transferirTarefa(id, usuarioId) {
  if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
    throw new Error("O campo usuarioId é obrigatório e deve ser um número inteiro positivo");
  }

  if (!tarefaRepository.buscarPorId(id)) {
    const erro = new Error("Tarefa não encontrada");
    erro.status = 404;
    throw erro;
  }

  if (!usuarioRepository.buscarPorId(usuarioId)) {
    const erro = new Error("Usuário não encontrado");
    erro.status = 404;
    throw erro;
  }

  return tarefaRepository.atualizar(id, { usuarioId });
}
