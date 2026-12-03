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

export async function obterTarefaPorId(request, response) {
  try {
    const tarefa = await tarefaLogic.obterTarefaPorId(request.params.id);
    return response.status(200).json(tarefa);
  } catch (error) {
    console.error(`Erro ao obter tarefa por ID: ${error.message}`);
    throw error;
  }
}

export async function atualizarTarefa(request, response) {
  try {
    const tarefaAtualizada = await tarefaLogic.atualizarTarefa(request.params.id, request.body);
    if (!tarefaAtualizada) {
      return response.status(404).json({ mensagem: "Tarefa não encontrada" });
    }

    return response.status(200).json(tarefaAtualizada);
  } catch (error) {
    return response.status(400).json({ mensagem: error.message });
  }
}


  export function remover(request, response) {
  try {
    const tarefa = tarefaLogic.removerTarefa(Number(request.params.id));
    return response.status(200).json(tarefa);
  } catch (error) {
    if (error.status === 404) {
      return response.status(404).json({ mensagem: error.message });
    }
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function concluirTarefa(request, response) {
  try {
    const tarefaConcluida = await tarefaLogic.concluirTarefa(request.params.id);
    if (!tarefaConcluida) {
      return response.status(404).json({ mensagem: "Tarefa não encontrada" });
    }
  } catch (error) {
    console.error(`Erro ao concluir tarefa: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}