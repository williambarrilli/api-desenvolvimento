import * as tarefaRepository from "../repositories/tarefaRepository.js";

export async function obterTarefa() {
  const tarefas = await tarefaRepository.ler();

  if (Array.isArray(tarefas)) {
    return tarefas;
  }

  return [tarefas];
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

  let tarefas = await tarefaRepository.ler();

  if (!Array.isArray(tarefas)) {
    tarefas = [tarefas];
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
    concluida: dados.concluida || false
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