import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { Tarefa } from "../models/tarefa.js";

// Mantém a rota inicial GET / retornando a primeira tarefa salva.
export async function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; só o repository mexe no arquivo.
export async function listarTarefas() {
  return tarefaRepository.listar();
}

// O model valida os dados antes de salvar no arquivo.
export async function cadastrarTarefa(body) {
  const tarefa = new Tarefa(body);

  return tarefaRepository.criar(tarefa);
}

// Busca uma tarefa pelo id. Id inválido é 400, tarefa que não existe é 404.
export async function buscarTarefaPorId(id) {
  const numero = Number(id);

  if (!Number.isInteger(numero) || numero <= 0) {
    const erro = new Error("O id deve ser um número inteiro positivo");
    erro.status = 400;
    throw erro;
  }

  const tarefa = await tarefaRepository.buscarPorId(numero);

  if (!tarefa) {
    const erro = new Error("Tarefa não encontrada");
    erro.status = 404;
    throw erro;
  }

  return tarefa;
}
