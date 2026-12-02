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

export function transferirTarefa(request, response) {
  const { id } = request.params;

  if (!/^0*[1-9]\d*$/.test(id)) {
    return response.status(400).json({ mensagem: "O id da tarefa deve ser um inteiro positivo" });
  }

  try {
    const tarefa = tarefaLogic.transferirTarefa(id, request.body?.usuarioId);

    if (!tarefa) {
      return response.status(404).json({ mensagem: "Tarefa ou usuário não encontrado" });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error instanceof tarefaLogic.ErroUsuarioId) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error("Erro ao transferir tarefa: " + error.message);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
