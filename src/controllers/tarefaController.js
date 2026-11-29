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
    const { concluida, prioridade, busca, usuarioId } = request.query;

    if (concluida !== undefined && concluida !== "true" && concluida !== "false") {
      return response.status(400).json({
        mensagem: "O parâmetro concluida deve ser true ou false",
      });
    }

    if (prioridade !== undefined && !["baixa", "media", "alta"].includes(prioridade)) {
      return response.status(400).json({
        mensagem: "O parâmetro prioridade deve ser baixa, media ou alta",
      });
    }

    if (busca !== undefined && typeof busca !== "string") {
      return response.status(400).json({ mensagem: "O parâmetro busca deve ser um texto" });
    }

    if (usuarioId !== undefined && (typeof usuarioId !== "string" || !/^\d+$/.test(usuarioId) || !Number.isSafeInteger(Number(usuarioId)) || Number(usuarioId) <= 0)) {
      return response.status(400).json({ mensagem: "O parâmetro usuarioId deve ser um inteiro positivo" });
    }

    const filtro = concluida === undefined ? undefined : concluida === "true";
    const tarefas = await tarefaLogic.listarTarefas(filtro, prioridade, busca, usuarioId === undefined ? undefined : Number(usuarioId));

    return response.status(200).json(tarefas);
  } catch (error) {
    console.error(`Erro ao listar tarefas: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function cadastrarTarefa(request, response) {
  try {
    const novaTarefa = await tarefaLogic.cadastrarTarefa(request.body ?? {});

    return response.status(201).json(novaTarefa);
  } catch (error) {
    if ([404, 409].includes(error.status)) {
      return response.status(error.status).json({ mensagem: error.message });
    }
    if (error) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao cadastrar tarefa: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function obterResumo(request, response) {
  try {
    const resumo = await tarefaLogic.obterResumo();
    return response.status(200).json(resumo);
  } catch (error) {
    console.error(`Erro ao consultar resumo: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function transferirUsuario(request, response) {
  try {
    const tarefa = await tarefaLogic.transferirUsuario(request.params.id, request.body ?? {});
    return response.status(200).json(tarefa);
  } catch (error) {
    if ([400, 404].includes(error.status)) {
      return response.status(error.status).json({ mensagem: error.message });
    }
    console.error(`Erro ao transferir tarefa: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function atualizarTarefa(request, response) {
  try {
    const tarefa = await tarefaLogic.atualizarTarefa(request.params.id, request.body ?? {});
    return response.status(200).json(tarefa);
  } catch (error) {
    if ([400, 404, 409].includes(error.status)) {
      return response.status(error.status).json({ mensagem: error.message });
    }
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
