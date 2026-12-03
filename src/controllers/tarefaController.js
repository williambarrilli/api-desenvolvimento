import * as tarefaLogic from "../logic/tarefaLogic.js";

export async function cadastrarTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.cadastrarTarefa(request.body ?? {});
    return response.status(201).json(tarefa);
  } catch (error) {
    if (error instanceof tarefaLogic.DadosTarefaInvalidos) {
      return response.status(error.status ?? 400).json({ mensagem: error.message });
    }

    console.error(`Erro ao cadastrar tarefa: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function buscarTarefaPorId(request, response) {
  try {
    const tarefa = await tarefaLogic.buscarTarefaPorId(request.params.id);
    if (tarefa === null) {
      return response.status(404).json({ mensagem: "Tarefa não encontrada" });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error instanceof tarefaLogic.DadosTarefaInvalidos) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao buscar tarefa: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function atualizarTarefa(request, response) {
  return responderAtualizacao(request.params.id, request.body ?? {}, response);
}

export function concluirTarefa(request, response) {
  return responderAtualizacao(request.params.id, { concluida: true }, response);
}

export function transferirTarefa(request, response) {
  return responderAtualizacao(request.params.id, request.body ?? {}, response, tarefaLogic.transferirTarefa);
}

async function responderAtualizacao(id, campos, response, atualizar = tarefaLogic.atualizarTarefa) {
  try {
    const tarefa = await atualizar(id, campos);
    if (tarefa === null) {
      return response.status(404).json({ mensagem: "Tarefa não encontrada" });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error instanceof tarefaLogic.DadosTarefaInvalidos) {
      return response.status(error.status ?? 400).json({ mensagem: error.message });
    }

    console.error(`Erro ao atualizar tarefa: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function removerTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.removerTarefa(request.params.id);
    if (tarefa === null) {
      return response.status(404).json({ mensagem: "Tarefa não encontrada" });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error instanceof tarefaLogic.DadosTarefaInvalidos) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao remover tarefa: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function listarTarefas(request, response) {
  try {
    const { concluida, prioridade, busca, usuarioId } = request.query;
    const tarefas = await tarefaLogic.listarTarefas(concluida, prioridade, busca, usuarioId);
    return response.status(200).json(tarefas);
  } catch (error) {
    if (error instanceof tarefaLogic.DadosTarefaInvalidos) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao listar tarefas: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function resumirTarefas(request, response) {
  try {
    const resumo = await tarefaLogic.resumirTarefas();
    return response.status(200).json(resumo);
  } catch (error) {
    console.error(`Erro ao resumir tarefas: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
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
