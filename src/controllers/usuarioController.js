import * as usuarioLogic from "../logic/usuarioLogic.js";

export async function listarUsuarios(request, response) {
  try {
    const usuarios = await usuarioLogic.listarUsuarios();

    return response.status(200).json(usuarios);
  } catch (error) {
    console.error(`Erro ao listar usuários: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function cadastrarUsuario(request, response) {
  try {
    const usuario = await usuarioLogic.cadastrarUsuario(request.body ?? {});

    return response.status(201).json(usuario);
  } catch (error) {
    return response.status(error.status ?? 400).json({ mensagem: error.message });
  }
}

export async function buscarUsuarioPorId(request, response) {
  try {
    const usuario = await usuarioLogic.buscarUsuarioPorId(request.params.id);

    return response.status(200).json(usuario);
  } catch (error) {
    return response.status(error.status ?? 400).json({ mensagem: error.message });
  }
}

export async function listarTarefasDoUsuario(request, response) {
  try {
    const tarefas = await usuarioLogic.listarTarefasDoUsuario(request.params.id);

    return response.status(200).json(tarefas);
  } catch (error) {
    return response.status(error.status ?? 400).json({ mensagem: error.message });
  }
}

export async function removerUsuario(request, response) {
  try {
    const usuario = await usuarioLogic.removerUsuario(request.params.id);

    return response.status(200).json(usuario);
  } catch (error) {
    return response.status(error.status ?? 400).json({ mensagem: error.message });
  }
}

export async function obterResumoDoUsuario(request, response) {
  try {
    const resumo = await usuarioLogic.obterResumoDoUsuario(request.params.id);

    return response.status(200).json(resumo);
  } catch (error) {
    return response.status(error.status ?? 400).json({ mensagem: error.message });
  }
}
