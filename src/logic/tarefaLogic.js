import * as repository from "../repositories/tarefaRepository.js";

export class ErroValidacao extends Error {}
export class ErroNaoEncontrado extends Error {}

const CAMPOS_ATUALIZAVEIS = ["titulo", "descricao", "prioridade", "concluida"];

function validarId(idRecebido) {
  // aceita apenas inteiro positivo: rejeita "abc", "0", "-1", "1.5"
  if (!/^[1-9]\d*$/.test(String(idRecebido))) {
    throw new ErroValidacao("ID inválido: informe um número inteiro positivo.");
  }
  return Number(idRecebido);
}

export function listarTarefas() {
  const tarefas = repository.listar();
  return Array.isArray(tarefas) ? tarefas : [];
}

export function buscarTarefaPorId(idRecebido) {
  const id = validarId(idRecebido);
  const tarefa = repository.buscarPorId(id);

  if (!tarefa) {
    throw new ErroNaoEncontrado("Tarefa não encontrada.");
  }
  return tarefa;
}

export function criarTarefa(dados) {}

export function atualizarTarefa(idRecebido, dados) {
  const id = validarId(idRecebido);

  if (dados === null || typeof dados !== "object" || Array.isArray(dados)) {
    throw new ErroValidacao("Corpo inválido: envie um objeto JSON.");
  }

  // pega só os campos permitidos que foram enviados
  const campos = {};
  for (const campo of CAMPOS_ATUALIZAVEIS) {
    if (dados[campo] !== undefined) campos[campo] = dados[campo];
  }

  if (campos.titulo !== undefined && (typeof campos.titulo !== "string" || !campos.titulo.trim())) {
    throw new ErroValidacao("titulo deve ser um texto não vazio.");
  }
  if (campos.descricao !== undefined && typeof campos.descricao !== "string") {
    throw new ErroValidacao("descricao deve ser um texto.");
  }
  if (campos.prioridade !== undefined && (typeof campos.prioridade !== "string" || !campos.prioridade.trim())) {
    throw new ErroValidacao("prioridade deve ser um texto não vazio.");
  }
  if (campos.concluida !== undefined && typeof campos.concluida !== "boolean") {
    throw new ErroValidacao("concluida deve ser true ou false.");
  }

  const atualizada = repository.atualizar(id, campos);
  if (!atualizada) {
    throw new ErroNaoEncontrado("Tarefa não encontrada.");
  }
  return atualizada;
}