import * as tarefaRepository from "../repositories/tarefaRepository.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export async function listarTarefas(request, response) {
  try {
    const { prioridade } = request.query;

    if (
      prioridade !== undefined &&
      !["baixa", "media", "alta"].includes(prioridade)
    ) {
      return response.status(400).json({
        mensagem: "Prioridade inválida",
      });
    }

    const tarefas = await tarefaLogic.listarTarefas(prioridade);

    return response.status(200).json(tarefas);
  } catch (error) {
    console.error(error);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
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