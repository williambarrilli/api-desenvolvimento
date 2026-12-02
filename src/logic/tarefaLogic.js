import * as tarefaRepository from "../repositories/tarefaRepository.js";

// Mantém a rota inicial GET / retornando a tarefa de ID 1.
export function obterTarefa() {
  return buscarTarefa(1);
}

export function buscarTarefa(id) {
  return tarefaRepository.buscarPorId(id);
}

// A logic coordena a consulta; somente o repository acessa o arquivo.
export function listarTarefas() {
  return tarefaRepository.listar();
}

function erroDeValidacao(mensagem) {
  const erro = new Error(mensagem);
  erro.status = 400;
  return erro;
}

export function atualizarTarefa(id, dados) {
  const { titulo, descricao, prioridade, concluida } = dados;
  const alteracoes = {};

  if (titulo !== undefined) {
    if (typeof titulo !== "string" || titulo.trim() === "") {
      throw erroDeValidacao("O campo titulo deve ser um texto não vazio");
    }
    alteracoes.titulo = titulo.trim();
  }

  if (descricao !== undefined) {
    if (typeof descricao !== "string") {
      throw erroDeValidacao("O campo descricao deve ser um texto");
    }
    alteracoes.descricao = descricao;
  }

  if (prioridade !== undefined) {
    if (!["baixa", "media", "alta"].includes(prioridade)) {
      throw erroDeValidacao("O campo prioridade deve ser baixa, media ou alta");
    }
    alteracoes.prioridade = prioridade;
  }

  if (concluida !== undefined) {
    if (typeof concluida !== "boolean") {
      throw erroDeValidacao("O campo concluida deve ser true ou false");
    }
    alteracoes.concluida = concluida;
  }

  if (Object.keys(alteracoes).length === 0) return buscarTarefa(id);

  return tarefaRepository.atualizar(id, alteracoes);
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
