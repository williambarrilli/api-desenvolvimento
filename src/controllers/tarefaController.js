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

export function buscarTarefaPorId(request, response) {
  try {
    const tarefa = tarefaLogic.buscarTarefaPorId(request.params.id);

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

export async function listarTarefas(request, response) {
  try {
    const { prioridade, busca, usuarioId } = request.query;

    if (
      prioridade !== undefined &&
      !["baixa", "media", "alta"].includes(prioridade)
    ) {
      return response.status(400).json({
        mensagem: "Prioridade inválida",
      });
    }

    if (busca !== undefined && typeof busca !== "string") {
      return response.status(400).json({
        mensagem: "Informe o parâmetro busca uma única vez",
      });
    }

    const numeroUsuarioId = typeof usuarioId === "string" ? Number(usuarioId) : undefined;
    if (
      usuarioId !== undefined &&
      (typeof usuarioId !== "string" ||
        !/^\d+$/.test(usuarioId) ||
        !Number.isSafeInteger(numeroUsuarioId) ||
        numeroUsuarioId < 1)
    ) {
      return response.status(400).json({
        mensagem: "O parâmetro usuarioId deve ser um inteiro positivo válido",
      });
    }

    const tarefas = await tarefaLogic.listarTarefas(prioridade, busca, numeroUsuarioId);

    return response.status(200).json(tarefas);
  } catch (error) {
    console.error(error);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}
export function resumirTarefas(request, response) {
  try {
    return response.status(200).json(tarefaLogic.resumirTarefas());
  } catch (error) {
    console.error(`Erro ao resumir tarefas: ${error.message}`);

    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function cadastrarTarefa(request, response) {
  try {
    const novaTarefa = await tarefaLogic.cadastrarTarefa(request.body ?? {});

    return response.status(201).json(novaTarefa);
  } catch (error) {
    if (error instanceof tarefaLogic.TarefaDuplicada) {
      return response.status(409).json({ mensagem: error.message });
    }

    if (error instanceof tarefaLogic.DadosTarefaInvalidos) {
      return response.status(error.status ?? 400).json({ mensagem: error.message });
    }

    if (error instanceof tarefaLogic.UsuarioDaTarefaNaoEncontrado) {
      return response.status(404).json({ mensagem: error.message });
    }

    console.error(`Erro ao cadastrar tarefa: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export function atualizarTarefa(request, response) {
  try {
    const tarefa = tarefaLogic.atualizarTarefa(request.params.id, request.body ?? {});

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

export function transferirTarefa(request, response) {
  try {
    const tarefa = tarefaLogic.transferirTarefa(
      request.params.id,
      request.body?.usuarioId,
    );

    if (tarefa === null) {
      return response.status(404).json({ mensagem: "Tarefa ou usuário não encontrado" });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error instanceof tarefaLogic.DadosTarefaInvalidos) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao transferir tarefa: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
