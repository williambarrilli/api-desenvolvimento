import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { Tarefa } from "../models/tarefa.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas() {
  return tarefaRepository.listar();
}

export function buscarTarefa(id) {
  return tarefaRepository.buscarPorId(id);
}

export function cadastrarTarefa(body) {
  const novaTarefa={
    titulo:body.titulo,
    descricao:body.descricao,
    prioridade:body.prioridade,
    concluida:body.concluida,
  }
  return tarefaRepository.criar(novaTarefa);
}

export function atualizarTarefa(id, body) {
  return tarefaRepository.emTransacao(() => {
    const tarefaAtual = tarefaRepository.buscarPorId(id);
    if (!tarefaAtual) return null;

    const alteracoes = {};
    for (const campo of ["titulo", "descricao", "prioridade", "concluida"]) {
      if (Object.hasOwn(body, campo)) {
        alteracoes[campo] = body[campo];
      }
    }

    if (Object.keys(alteracoes).length === 0) return tarefaAtual;

    let tarefa;
    try {
      tarefa = new Tarefa({ titulo: tarefaAtual.titulo, ...alteracoes });
    } catch (error) {
      error.status = 400;
      throw error;
    }

    const enviouPrioridade = Object.hasOwn(alteracoes, "prioridade");
    if (tarefaAtual.concluida && enviouPrioridade && tarefa.prioridade !== tarefaAtual.prioridade) {
      const erro = new Error("Não é possível mudar a prioridade de uma tarefa concluída");
      erro.status = 409;
      throw erro;
    }

    if (Object.hasOwn(alteracoes, "titulo")) {
      alteracoes.titulo = tarefa.titulo;
    }

    return tarefaRepository.atualizar(id, alteracoes);
  });
}
