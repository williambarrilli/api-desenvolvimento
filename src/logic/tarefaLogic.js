import * as tarefaRepository from "../repositories/tarefaRepository.js";

// Mantém a rota inicial GET / retornando a tarefa de ID 1.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository acessa o arquivo.
export function listarTarefas(busca = "") {
  const tarefas = tarefaRepository.listar();
  const termo = busca.trim().toLowerCase();
  if (termo === "") return tarefas;

  return tarefas.filter((tarefa) =>
    typeof tarefa.titulo === "string" && tarefa.titulo.toLowerCase().includes(termo),
  );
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
