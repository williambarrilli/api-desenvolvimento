import * as tarefaLogic from "../logic/tarefaLogic.js";

function lerId(valor) {
  const id = Number(valor);
  if (!/^\d+$/.test(valor) || !Number.isSafeInteger(id) || id < 1) return null;
  return id;
}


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
  try {
    const tarefas = await tarefaLogic.listarTarefas();

    return response.status(200).json(tarefas);
  } catch (error) {
    console.error(`Erro ao listar tarefas: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export function buscarTarefa(request, response) {
  const id = lerId(request.params.id);
  if (id === null) {
    return response.status(400).json({ mensagem: "O id deve ser um inteiro positivo" });
  }

  try {
    const tarefa = tarefaLogic.buscarTarefa(id);
    if (!tarefa) {
      return response.status(404).json({ mensagem: "Tarefa não encontrada" });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    console.error(`Erro ao buscar tarefa: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function atualizarTarefa(request, response) {
  const id = lerId(request.params.id);
  if (id === null) {
    return response.status(400).json({ mensagem: "O id deve ser um inteiro positivo" });
  }

  const body = request.body ?? {};
  if (Array.isArray(body)) {
    return response.status(400).json({ mensagem: "O corpo deve ser um objeto JSON" });
  }

  try {
    const tarefa = tarefaLogic.atualizarTarefa(id, body);
    if (!tarefa) {
      return response.status(404).json({ mensagem: "Tarefa não encontrada" });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error.status === 400 || error.status === 409) {
      return response.status(error.status ?? 400).json({ mensagem: error.message });
    }

    console.error(`Erro ao atualizar tarefa: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function cadastrarTarefa(request, response) {
  try {
    const novaTarefa = await tarefaLogic.cadastrarTarefa(request.body ?? {});

    return response.status(201).json(novaTarefa);
  } catch (error) {
    if (error) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao cadastrar tarefa: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}
