import * as tarefaLogic from "../logic/tarefaLogic.js";

export async function listarTarefas(request, response) {
  try {
    const tarefas = await tarefaLogic.listarTarefas(
      request.query.concluida,
      request.query.prioridade
    );

    return response.status(200).json(tarefas);
  } catch (error) {
    if (error.status === 400) {
      return response.status(400).json({
        mensagem: error.message
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor"
    });
  }
}

export async function cadastrarTarefa(request, response) {
  try {
    const { titulo, descricao, prioridade, concluida, usuarioID } = request.body;

    if (typeof titulo !== "string" || titulo.trim() === "") {
      return response.status(400).json({
        mensagem: "Título inválido"
      });
    }

    const tarefa = await tarefaLogic.cadastrarTarefa(
      titulo,
      descricao,
      prioridade,
      concluida,
      usuarioID
    );

    return response.status(201).json(tarefa);
  } catch (error) {
    console.error(error.message);

    return response.status(500).json({
      mensagem: "Erro interno do servidor"
    });
  }
}

export async function buscarTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.buscarTarefa(request.params.id);

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      return response.status(error.status).json({
        mensagem: error.message
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor"
    });
  }
}

export async function atualizarTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.atualizarTarefa(
      request.params.id,
      request.body
    );

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      return response.status(error.status).json({
        mensagem: error.message
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor"
    });
  }
}

export async function excluirTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.excluirTarefa(
      request.params.id
    );

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      return response.status(error.status).json({
        mensagem: error.message
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor"
    });
  }
}

export async function concluirTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.concluirTarefa(
      request.params.id
    );

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      return response.status(error.status).json({
        mensagem: error.message
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor"
    });
  }
}
