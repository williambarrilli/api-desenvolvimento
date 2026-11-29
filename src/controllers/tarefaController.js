import * as tarefaLogic from "../logic/tarefaLogic.js";


export async function obterTarefa(request, response) {
  try {
    const concluida = request.query.concluida;
    const prioridade = request.query.prioridade;
    const busca = request.query.busca;
    const usuarioId = request.query.usuarioId;

    if (concluida !== undefined && concluida !== "true" && concluida !== "false") {
      return response.status(400).json({
        mensagem: "Filtro concluida inválido"
      });
    }

    if (prioridade !== undefined && prioridade !== "baixa" && prioridade !== "media" && prioridade !== "alta") {
      return response.status(400).json({
        mensagem: "Prioridade inválida"
      });
    }

    if (busca !== undefined && typeof busca !== "string") {
      return response.status(400).json({
        mensagem: "Busca inválida"
      });
    }

    if (usuarioId !== undefined) {
      if (typeof usuarioId !== "string" || !Number.isInteger(Number(usuarioId)) || Number(usuarioId) <= 0) {
        return response.status(400).json({
          mensagem: "usuarioId inválido"
        });
      }
    }

    const tarefas = await tarefaLogic.obterTarefa(
      concluida,
      prioridade,
      busca,
      usuarioId
    );

    return response.status(200).json(tarefas);
  } catch (error) {
    console.error(error.message);

    return response.status(500).json({
      mensagem: "Erro interno do servidor"
    });
  }
}

export async function criarTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.criarTarefa(request.body);

    return response.status(201).json(tarefa);
  } catch (error) {
    if (error.status === 400 || error.status === 404 || error.status === 409) {
      return response.status(error.status).json({
        mensagem: error.message,
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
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
        mensagem: error.message,
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function atualizarTarefa(request, response) {
  try {
    const dados = request.body;

    if (dados.concluida !== undefined && typeof dados.concluida !== "boolean") {
      return response.status(400).json({
        mensagem: "Campo concluida inválido"
      });
    }

    const tarefa = await tarefaLogic.atualizarTarefa(
      request.params.id,
      dados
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
    const tarefa = await tarefaLogic.excluirTarefa(request.params.id);

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      return response.status(error.status).json({
        mensagem: error.message,
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function concluirTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.concluirTarefa(request.params.id);

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      return response.status(error.status).json({
        mensagem: error.message,
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function resumoTarefas(request, response) {
  try {
    const resumo = await tarefaLogic.resumoTarefas();

    return response.status(200).json(resumo);
  } catch (error) {
    console.error(error.message);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function obterTarefasUsuario(request, response) {
  try {
    const tarefas = await tarefaLogic.obterTarefasUsuario(request.params.id);

    return response.status(200).json(tarefas);
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      return response.status(error.status).json({
        mensagem: error.message,
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function transferirTarefa(request, response) {
  try {
    const dados = request.body;

    if (!dados || dados.usuarioId === undefined) {
      return response.status(400).json({
        mensagem: "O usuarioId é obrigatório"
      });
    }

    const tarefa = await tarefaLogic.atualizarTarefa(
      request.params.id,
      { usuarioId: dados.usuarioId }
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

export async function resumoTarefasUsuario(request, response) {
  try {
    const resumo = await tarefaLogic.resumoTarefasUsuario(request.params.id);

    return response.status(200).json(resumo);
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

export async function listarTarefas(request, response) {
  try {
    const tarefas = await tarefaLogic.listarTarefas();

    return response.status(200).json(tarefas);
  } catch (error) {
    console.error(error.message);

    return response.status(500).json({
      mensagem: "Erro interno do servidor"
    });
  }
}