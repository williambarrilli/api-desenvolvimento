import * as tarefaLogic from "../logic/tarefaLogic.js";

function lerId(valor) {
  const id = Number(valor);
  if (/\D/.test(valor) || !Number.isSafeInteger(id) || id < 1) return null;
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

export function transferirTarefa(request, response) {
  const id = lerId(request.params.id);
  if (id === null) {
    return response.status(400).json({ mensagem: "O id da tarefa deve ser um inteiro positivo" });
  }

  const { usuarioId } = request.body ?? {};
  if (!Number.isSafeInteger(usuarioId) || usuarioId < 1) {
    return response.status(400).json({ mensagem: "O campo usuarioId deve ser um inteiro positivo" });
  }

  try {
    const tarefa = tarefaLogic.transferirTarefa(id, usuarioId);
    if (!tarefa) {
      return response.status(404).json({ mensagem: "Tarefa não encontrada" });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error.status === 404) {
      return response.status(404).json({ mensagem: error.message });
    }

    console.error(`Erro ao transferir tarefa: ${error.message}`);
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
