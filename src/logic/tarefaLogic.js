import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { Tarefa } from "../models/tarefa.js";

export function listarTarefas(concluida, prioridade) {
  if (prioridade !== undefined) {
    if (!["baixa", "media", "alta"].includes(prioridade)) {
      const erro = new Error("Prioridade inválida");
      erro.status = 400;
      throw erro;
    }
  }

  if (concluida !== undefined) {
    if (concluida !== "true" && concluida !== "false") {
      const erro = new Error("Filtro concluida inválido");
      erro.status = 400;
      throw erro;
    }
  }

  if (prioridade !== undefined) {
    const tarefas = tarefaRepository.filtrarPrioridade(prioridade);

    if (concluida !== undefined) {
      return tarefas.filter(
        tarefa => tarefa.concluida === (concluida === "true")
      );
    }

    return tarefas;
  }

  if (concluida !== undefined) {
    return tarefaRepository.filtrarConcluidas(concluida === "true");
  }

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

export function buscarTarefa(id) {
  id = Number(id);

  if (!Number.isInteger(id) || id <= 0) {
    const erro = new Error("ID inválido");
    erro.status = 400;
    throw erro;
  }

  const tarefa = tarefaRepository.buscarPorId(id);

  if (!tarefa) {
    const erro = new Error("Tarefa não encontrada");
    erro.status = 404;
    throw erro;
  }

  return tarefa;
}

export function atualizarTarefa(id, dados) {
  const tarefa = buscarTarefa(id);

  if (dados.titulo !== undefined) {
    if (typeof dados.titulo !== "string" ||
        dados.titulo.trim() === "") {
      const erro = new Error("Título inválido");
      erro.status = 400;
      throw erro;
    }

    tarefa.titulo = dados.titulo.trim();
  }

  if (dados.descricao !== undefined) {
    if (typeof dados.descricao !== "string") {
      const erro = new Error("Descrição inválida");
      erro.status = 400;
      throw erro;
    }

    tarefa.descricao = dados.descricao;
  }

  if (dados.prioridade !== undefined) {
    if (!["baixa", "media", "alta"].includes(dados.prioridade)) {
      const erro = new Error("Prioridade inválida");
      erro.status = 400;
      throw erro;
    }

    tarefa.prioridade = dados.prioridade;
  }

  if (dados.concluida !== undefined) {
    if (typeof dados.concluida !== "boolean") {
      const erro = new Error("Conclusão inválida");
      erro.status = 400;
      throw erro;
    }

    tarefa.concluida = dados.concluida;
  }

  return tarefaRepository.atualizarTarefa(tarefa);
}

export function excluirTarefa(id) {
  const tarefa = buscarTarefa(id);

  return tarefaRepository.excluirTarefa(tarefa.id);
}

export function concluirTarefa(id) {
  const tarefa = buscarTarefa(id);

  return tarefaRepository.concluirTarefa(tarefa.id);
}

