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

export function resumirTarefas() {
  const tarefas = listarTarefas();
  const porPrioridade = { baixa: 0, media: 0, alta: 0 };
  let concluidas = 0;

  for (const tarefa of tarefas) {
    if (tarefa.concluida === true) concluidas++;

    const { prioridade } = tarefa;
    if (typeof prioridade === "string" && Object.hasOwn(porPrioridade, prioridade)) {
      porPrioridade[prioridade]++;
    }
  }

  return {
    total: tarefas.length,
    concluidas,
    pendentes: tarefas.length - concluidas,
    porPrioridade,
  };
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
