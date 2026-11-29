import * as tarefaLogic from "../logic/tarefaLogic.js";


export async function obterTarefa(request, response) {
  try {
    const concluida = request.query.concluida;
    const prioridade = request.query.prioridade;
    const busca = request.query.busca;

    if (concluida !== undefined) {
      if (concluida !== "true" && concluida !== "false") {
        return response.status(400).json({
          mensagem: "Valor de concluida inválido",
        });
      }
    }

    if (prioridade !== undefined) {
      if (prioridade !== "baixa" && prioridade !== "media" && prioridade !== "alta") {
        return response.status(400).json({
          mensagem: "Prioridade inválida",
        });
      }
    }

    if (busca !== undefined && typeof busca !== "string") {
      return response.status(400).json({
        mensagem: "Busca inválida",
      });
    }

    const tarefas = await tarefaLogic.obterTarefa(concluida, prioridade, busca);

    return response.status(200).json(tarefas);
  } catch (error) {
    console.error(`Erro ao obter tarefa: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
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

    if (dados.concluida !== undefined) {
      if (typeof dados.concluida !== "boolean") {
        return response.status(400).json({
          mensagem: "Conclusão deve ser true ou false",
        });
      }
    }

    const tarefa = await tarefaLogic.atualizarTarefa(
      request.params.id,
      dados
    );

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