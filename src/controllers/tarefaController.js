import * as tarefaLogic from "../logic/tarefaLogic.js";

export function buscarTarefaPorId(request, response) {
  return responderTarefa(response, () => tarefaLogic.buscarTarefaPorId(request.params.id));
}

export function removerTarefa(request, response) {
  return responderTarefa(response, () => tarefaLogic.removerTarefa(request.params.id));
}

export function atualizarTarefa(request, response) {
  return responderTarefa(response, () =>
    tarefaLogic.atualizarTarefa(request.params.id, request.body ?? {}),
  );
}

export function concluirTarefa(request, response) {
  return responderTarefa(response, () =>
    tarefaLogic.atualizarTarefa(request.params.id, { concluida: true }),
  );
}

function responderTarefa(response, executar) {
  try {
    const tarefa = executar();
    if (tarefa === null) {
      return response.status(404).json({ mensagem: "Tarefa não encontrada" });
    }
    return response.status(200).json(tarefa);
  } catch (error) {
    if (error instanceof tarefaLogic.DadosTarefaInvalidos) {
      return response.status(400).json({ mensagem: error.message });
    }
    console.error(`Erro na operação de tarefa: ${error.message}`);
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
