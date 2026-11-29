import * as usuarioLogic from "../logic/usuarioLogic.js";

export async function cadastrarUsuario(request, response) {
  try {
    const usuario = await usuarioLogic.cadastrarUsuario(request.body);
    return response.status(201).json(usuario);
  } catch (error) {
    if (error.status === 400 || error.status === 409) {
      return response.status(error.status).json({ mensagem: error.message });
    }
    console.error(`Erro ao cadastrar usuário: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function listarUsuarios(request, response) {
  try {
    const usuarios = await usuarioLogic.listarUsuarios();
    return response.status(200).json(usuarios);
  } catch (error) {
    console.error(`Erro ao listar usuários: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function buscarUsuarioPorId(request, response) {
  try {
    const usuario = await usuarioLogic.buscarUsuarioPorId(request.params.id);
    return response.status(200).json(usuario);
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      return response.status(error.status).json({ mensagem: error.message });
    }
    console.error(`Erro ao buscar usuário: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function listarTarefasDoUsuario(request, response) {
  try {
    const tarefas = await usuarioLogic.listarTarefasDoUsuario(request.params.id);
    return response.status(200).json(tarefas);
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      return response.status(error.status).json({ mensagem: error.message });
    }
    console.error(`Erro ao listar tarefas do usuário: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function excluirUsuario(request, response) {
  try {
    const resultado = await usuarioLogic.excluirUsuario(request.params.id);
    return response.status(200).json(resultado);
  } catch (error) {
    if ([400, 404, 409].includes(error.status)) {
      return response.status(error.status).json({ mensagem: error.message });
    }
    console.error(`Erro ao excluir usuário: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export async function obterResumoDoUsuario(request, response) {
  try {
    const resumo = await usuarioLogic.obterResumoDoUsuario(request.params.id);
    return response.status(200).json(resumo);
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      return response.status(error.status).json({ mensagem: error.message });
    }
    console.error(`Erro ao consultar resumo do usuário: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
