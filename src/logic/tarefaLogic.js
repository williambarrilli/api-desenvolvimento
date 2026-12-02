import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { Tarefa } from "../models/tarefa.js";

function normalizarTitulo(titulo) {
  return titulo.trim().toLowerCase();
}

// Mantém a rota inicial GET / retornando a tarefa de ID 1.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository acessa o arquivo.
export function listarTarefas(busca = "") {
  const tarefas = tarefaRepository.listar();
  const termo = normalizarTitulo(busca);
  if (termo === "") return tarefas;

  return tarefas.filter((tarefa) =>
    typeof tarefa.titulo === "string" && normalizarTitulo(tarefa.titulo).includes(termo),
  );
}

export function cadastrarTarefa(body) {
  let novaTarefa;
  try {
    novaTarefa = new Tarefa(body);
  } catch (error) {
    error.status = 400;
    throw error;
  }

  const titulo = normalizarTitulo(novaTarefa.titulo);
  const duplicada = tarefaRepository.listar().some((tarefa) =>
    typeof tarefa.titulo === "string" && normalizarTitulo(tarefa.titulo) === titulo,
  );
  if (duplicada) {
    const erro = new Error("Já existe uma tarefa com esse título");
    erro.status = 409;
    throw erro;
  }

  return tarefaRepository.criar(novaTarefa);
}
