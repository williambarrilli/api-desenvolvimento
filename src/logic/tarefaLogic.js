import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioLogic from "./usuarioLogic.js";
import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { Tarefa } from "../models/Tarefa.js";

export async function obterTarefa(concluida, prioridade, busca, usuarioId) {
  let tarefas = await tarefaRepository.ler();

  if (!Array.isArray(tarefas)) {
    tarefas = [tarefas];
  }

  const tarefasFiltradas = [];

  for (const tarefa of tarefas) {
    if (concluida === "true" && tarefa.concluida !== true) {
      continue;
    }

    if (concluida === "false" && tarefa.concluida !== false) {
      continue;
    }

    if (prioridade !== undefined && tarefa.prioridade !== prioridade) {
      continue;
    }

    if (busca !== undefined) {
      const titulo = tarefa.titulo.toLowerCase();
      const texto = busca.toLowerCase().trim();

      if (!titulo.includes(texto)) {
        continue;
      }
    }

    if (usuarioId !== undefined && tarefa.usuarioId !== Number(usuarioId)) {
      continue;
    }

    tarefasFiltradas.push(tarefa);
  }

  return tarefasFiltradas;
}

export async function criarTarefa(dados) {
  if (!dados || typeof dados.titulo !== "string") {
    const erro = new Error("O título é obrigatório");
    erro.status = 400;
    throw erro;
  }

  if (dados.titulo.trim() === "") {
    const erro = new Error("O título não pode ser vazio");
    erro.status = 400;
    throw erro;
  }

  if (dados.usuarioId === undefined) {
    const erro = new Error("O usuarioId é obrigatório");
    erro.status = 400;
    throw erro;
  }

  await usuarioLogic.buscarUsuario(dados.usuarioId);

  const tarefas = await obterTarefa();
  const titulo = dados.titulo.trim().toLowerCase();

  for (const tarefa of tarefas) {
    if (tarefa.titulo.trim().toLowerCase() === titulo) {
      const erro = new Error("Já existe uma tarefa com esse título");
      erro.status = 409;
      throw erro;
    }
  }

  let id = 1;

  for (const tarefa of tarefas) {
    if (tarefa.id >= id) {
      id = tarefa.id + 1;
    }
  }

  const novaTarefa = {
    id: id,
    titulo: dados.titulo.trim(),
    descricao: dados.descricao || "",
    prioridade: dados.prioridade || "media",
    concluida: dados.concluida || false,
    usuarioId: Number(dados.usuarioId)
  };

  tarefas.push(novaTarefa);

  await tarefaRepository.salvar(tarefas);

  return novaTarefa;
}

export async function buscarTarefa(id) {
  id = Number(id);

  if (!Number.isInteger(id) || id <= 0) {
    const erro = new Error("ID inválido");
    erro.status = 400;
    throw erro;
  }

  const tarefas = await obterTarefa();

  for (const tarefa of tarefas) {
    if (tarefa.id === id) {
      return tarefa;
    }
  }

  const erro = new Error("Tarefa não encontrada");
  erro.status = 404;
  throw erro;
}

export async function atualizarTarefa(id, dados) {
  const tarefa = await buscarTarefa(id);
  const tarefas = await obterTarefa();

  if (dados.titulo !== undefined) {
    if (typeof dados.titulo !== "string" || dados.titulo.trim() === "") {
      const erro = new Error("Título inválido");
      erro.status = 400;
      throw erro;
    }

    tarefa.titulo = dados.titulo.trim();
  }

  if (dados.descricao !== undefined) {
    tarefa.descricao = dados.descricao;
  }

  if (dados.prioridade !== undefined) {
    tarefa.prioridade = dados.prioridade;
  }

  if (dados.concluida !== undefined) {
    tarefa.concluida = dados.concluida;
  }

  if (dados.usuarioId !== undefined) {
    const usuario = await usuarioLogic.buscarUsuario(dados.usuarioId);

    tarefa.usuarioId = usuario.id;
  }

  for (let i = 0; i < tarefas.length; i++) {
    if (tarefas[i].id === tarefa.id) {
      tarefas[i] = tarefa;
    }
  }

  await tarefaRepository.salvar(tarefas);

  return tarefa;
}

export async function excluirTarefa(id) {
  const tarefa = await buscarTarefa(id);
  const tarefas = await obterTarefa();
  const tarefasRestantes = [];

  for (const item of tarefas) {
    if (item.id !== tarefa.id) {
      tarefasRestantes.push(item);
    }
  }

  await tarefaRepository.salvar(tarefasRestantes);

  return tarefa;
}

export async function concluirTarefa(id) {
  return atualizarTarefa(id, { concluida: true });
}

export async function resumoTarefas() {
  const tarefas = await obterTarefa();

  const resumo = {
    total: tarefas.length,
    concluidas: 0,
    pendentes: 0,
    porPrioridade: {
      baixa: 0,
      media: 0,
      alta: 0
    }
  };

  for (const tarefa of tarefas) {
    if (tarefa.concluida === true) {
      resumo.concluidas++;
    } else {
      resumo.pendentes++;
    }

    if (tarefa.prioridade === "baixa") {
      resumo.porPrioridade.baixa++;
    }

    if (tarefa.prioridade === "media") {
      resumo.porPrioridade.media++;
    }

    if (tarefa.prioridade === "alta") {
      resumo.porPrioridade.alta++;
    }
  }

  return resumo;
}

export async function obterTarefasUsuario(id) {
  const usuario = await usuarioLogic.buscarUsuario(id);
  const tarefas = await obterTarefa();
  const tarefasUsuario = [];

  for (const tarefa of tarefas) {
    if (tarefa.usuarioId === usuario.id) {
      tarefasUsuario.push(tarefa);
    }
  }

  return tarefasUsuario;
}

export async function resumoTarefasUsuario(id) {
  const tarefas = await obterTarefasUsuario(id);

  const resumo = {
    usuarioId: Number(id),
    total: tarefas.length,
    concluidas: 0,
    pendentes: 0,
    porPrioridade: {
      baixa: 0,
      media: 0,
      alta: 0
    }
  };

  for (const tarefa of tarefas) {
    if (tarefa.concluida === true) {
      resumo.concluidas++;
    } else {
      resumo.pendentes++;
    }

    if (tarefa.prioridade === "baixa") {
      resumo.porPrioridade.baixa++;
    }

    if (tarefa.prioridade === "media") {
      resumo.porPrioridade.media++;
    }

    if (tarefa.prioridade === "alta") {
      resumo.porPrioridade.alta++;
    }
  }

  return resumo;
}

export function listarTarefas() {
  return tarefaRepository.listar();
}

export function cadastrarTarefa(titulo, descricao, prioridade, concluida, usuarioID) {
  const novaTarefa = new Tarefa(
    titulo,
    descricao,
    prioridade,
    concluida,
    usuarioID
  );

  return tarefaRepository.cadastrarTarefa(novaTarefa);
}