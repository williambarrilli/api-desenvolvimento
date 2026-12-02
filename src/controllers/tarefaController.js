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

export function buscarTarefa(request, response) {
  const valor = request.params.id;
  const id = Number(valor);
  if (/\D/.test(valor) || !Number.isSafeInteger(id) || id < 1) {
    return response.status(400).json({ mensagem: "O id deve ser um inteiro positivo" });
  }

  try {
    const tarefa = tarefaLogic.buscarTarefa(id);
    if (!tarefa) {
      return response.status(404).json({ mensagem: "Tarefa não encontrada" });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    console.error(`Erro ao buscar tarefa: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function resumirTarefas(request, response) {
  try {
    const resumo = tarefaLogic.resumirTarefas();
    return response.status(200).json(resumo);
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
    if (error) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao cadastrar tarefa: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}
