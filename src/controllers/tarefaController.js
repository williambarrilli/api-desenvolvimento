import * as tarefaLogic from "../logic/tarefaLogic.js";
import {
  ErroConflito,
  ErroNaoEncontrado,
  ErroValidacao,
} from "../logic/erros.js";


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
    const tarefas = await tarefaLogic.listarTarefas(
      request.query.concluida,
      request.query.prioridade,
      request.query.busca,
    );

    return response.status(200).json(tarefas);
  } catch (error) {
    if (error instanceof ErroValidacao) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao listar  as tarefas: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servido",
    });
  }
}

export async function obterResumoTarefas(request, response) {
  try {
    const resumo = await tarefaLogic.obterResumoTarefas();

    return response.status(200).json(resumo);
  } catch (error) {
    console.error(`Erro ao obter resumo das tarefas: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function buscarTarefaPorId(request, response) {
  const id = Number(request.params.id);

  if (!/^\d+$/.test(request.params.id) || !Number.isSafeInteger(id) || id <= 0) {
    return response.status(400).json({
      mensagem: "O id deve ser um número inteiro positivo",
    });
  }

  try {
    const tarefa = await tarefaLogic.buscarTarefaPorId(id);

    if (!tarefa) {
      return response.status(404).json({
        mensagem: "Tarefa não encontrada",
      });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    console.error(`Erro ao buscar tarefa: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function atualizarTarefa(request, response) {
  const id = Number(request.params.id);

  if (!/^\d+$/.test(request.params.id) || !Number.isSafeInteger(id) || id <= 0) {
    return response.status(400).json({
      mensagem: "O id deve ser um número inteiro positivo",
    });
  }

  try {
    const tarefa = await tarefaLogic.atualizarTarefa(id, request.body);

    if (!tarefa) {
      return response.status(404).json({
        mensagem: "Tarefa não encontrada",
      });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    if (error instanceof ErroValidacao) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao atualizar tarefa: ${error.message}`);
    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function removerTarefa(request, response) {
  const id = Number(request.params.id);

  if (!/^\d+$/.test(request.params.id) || !Number.isSafeInteger(id) || id <= 0) {
    return response.status(400).json({
      mensagem: "O id deve ser um número inteiro positivo",
    });
  }

  try {
    const tarefa = await tarefaLogic.removerTarefa(id);

    if (!tarefa) {
      return response.status(404).json({
        mensagem: "Tarefa não encontrada",
      });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    console.error(`Erro ao remover tarefa: ${error.message}`);
    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function concluirTarefa(request, response) {
  const id = Number(request.params.id);

  if (!/^\d+$/.test(request.params.id) || !Number.isSafeInteger(id) || id <= 0) {
    return response.status(400).json({
      mensagem: "O id deve ser um número inteiro positivo",
    });
  }

  try {
    const tarefa = await tarefaLogic.concluirTarefa(id);

    if (!tarefa) {
      return response.status(404).json({
        mensagem: "Tarefa não encontrada",
      });
    }

    return response.status(200).json(tarefa);
  } catch (error) {
    console.error(`Erro ao concluir tarefa: ${error.message}`);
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
    if (error instanceof ErroConflito) {
      return response.status(409).json({ mensagem: error.message });
    }

    if (error instanceof ErroNaoEncontrado) {
      return response.status(404).json({ mensagem: error.message });
    }

    if (error instanceof ErroValidacao) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao cadastrar tarefa: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}
