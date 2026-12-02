import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";

// Mantém a rota inicial GET / retornando a tarefa de ID 1.
export function obterTarefa() {
  return buscarTarefa(1);
}

export function buscarTarefa(id) {
  return tarefaRepository.buscarPorId(id);
}

export function transferirTarefa(tarefaId, usuarioId) {
  if (!usuarioRepository.buscarPorId(usuarioId)) {
    const erro = new Error("Usuário não encontrado");
    erro.status = 404;
    throw erro;
  }

  return tarefaRepository.atualizar(tarefaId, { usuarioId });
}

// A logic coordena a consulta; somente o repository acessa o arquivo.
export function listarTarefas() {
  return tarefaRepository.listar();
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
