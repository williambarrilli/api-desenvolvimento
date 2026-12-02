import * as tarefaLogic from "../logic/tarefaLogic.js";


export async function obterTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.obterTarefa();

    return response.status(200).json(tarefa);
  } catch (error) {
    console.error(`Erro ao obter tarefa: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function listarTarefas(request, response) {
  const { concluida, prioridade, busca, usuarioId } = request.query;

  if (usuarioId !== undefined && !/^[1-9]\d*$/.test(usuarioId)) {
    return response.status(400).json({ mensagem: "O parâmetro usuarioId deve ser um número inteiro positivo" });
  }

  if (concluida !== undefined && concluida !== "true" && concluida !== "false") {
    return response.status(400).json({ mensagem: "O parâmetro concluida deve ser true ou false" });
  }

  if (prioridade !== undefined && !["baixa", "media", "alta"].includes(prioridade)) {
    return response.status(400).json({ mensagem: "O parâmetro prioridade deve ser baixa, media ou alta" });
  }

  try {
    const tarefas = await tarefaLogic.listarTarefas(concluida, prioridade, busca, usuarioId);

    return response.status(200).json(tarefas);
  } catch (error) {
    console.error(`Erro ao listar tarefas: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function buscarTarefa(request, response) {
  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return response.status(400).json({ mensagem: "ID inválido" });
  }

  const tarefa = await tarefaLogic.buscarTarefa(id);

  if (!tarefa) {
    return response.status(404).json({ mensagem: "Tarefa não encontrada" });
  }

  return response.status(200).json(tarefa);
}

export async function atualizarTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.atualizarTarefa(
      Number(request.params.id),
      request.body ?? {},
    );

    if (!tarefa) {
      return response.status(404).json({ mensagem: "Tarefa não encontrada" });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    return response.status(400).json({ mensagem: error.message });
  }
}

export async function removerTarefa(request, response) {
  const tarefa = await tarefaLogic.removerTarefa(Number(request.params.id));

  if (!tarefa) {
    return response.status(404).json({ mensagem: "Tarefa não encontrada" });
  }

  return response.status(200).json(tarefa);
}

export async function concluirTarefa(request, response) {
  const tarefa = await tarefaLogic.concluirTarefa(Number(request.params.id));

  if (!tarefa) {
    return response.status(404).json({ mensagem: "Tarefa não encontrada" });
  }

  return response.status(200).json(tarefa);
}

export async function obterResumo(request, response) {
  const resumo = await tarefaLogic.obterResumo();

  return response.status(200).json(resumo);
}

export async function cadastrarTarefa(request, response) {
  try {
    const novaTarefa = await tarefaLogic.cadastrarTarefa(request.body ?? {});

    return response.status(201).json(novaTarefa);
  } catch (error) {
    return response.status(error.status ?? 400).json({ mensagem: error.message });
  }
}

export async function transferirTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.transferirTarefa(
      Number(request.params.id),
      request.body?.usuarioId,
    );

    return response.status(200).json(tarefa);
  } catch (error) {
    return response.status(error.status ?? 400).json({ mensagem: error.message });
  }
}
