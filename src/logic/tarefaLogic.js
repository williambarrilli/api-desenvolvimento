import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";

// Mantém a rota inicial GET / retornando a tarefa de ID 1.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository acessa o arquivo.
export function listarTarefas() {
  return tarefaRepository.listar();
}

export function resumirTarefasDoUsuario(usuarioId) {
  if (!usuarioRepository.buscarPorId(usuarioId)) return null;

  const tarefas = tarefaRepository.listarPorUsuario(usuarioId);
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
    usuarioId,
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
