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

export async function criarTarefa(request, response) {
  try {
    const novaTarefa = await tarefaLogic.criarTarefa(request.body ?? {});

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

export async function obterTarefaPorId(id) {
  try {
    const tarefa = await tarefaLogic.obterTarefaPorId(id);
    return tarefa;
  } catch (error) {
    console.error(`Erro ao obter tarefa por ID: ${error.message}`);
    throw error;
  }
}

export async function atualizarTarefa(id, body) {
  try {
    const tarefaAtualizada = await tarefaLogic.atualizarTarefa(id, body);
    return tarefaAtualizada;
  } catch (error) {
    console.error(`Erro ao atualizar tarefa: ${error.message}`);
    throw error;
  }
}
