import * as usuarioLogic from "../logic/usuarioLogic.js";

export async function buscarUsuario(request, response) {
  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return response.status(400).json({ mensagem: "ID inválido" });
  }

  const usuario = await usuarioLogic.buscarUsuario(id);

  if (!usuario) {
    return response.status(404).json({ mensagem: "Usuário não encontrado" });
  }

  return response.status(200).json(usuario);
}

export async function criarUsuario(request, response) {
  try {
    const usuario = await usuarioLogic.criarUsuario(request.body ?? {});

    return response.status(201).json(usuario);
  } catch (error) {
    return response.status(error.status ?? 400).json({ mensagem: error.message });
  }
}

export async function listarTarefasDoUsuario(request, response) {
  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return response.status(400).json({ mensagem: "ID inválido" });
  }

  const usuario = await usuarioLogic.buscarUsuario(id);

  if (!usuario) {
    return response.status(404).json({ mensagem: "Usuário não encontrado" });
  }

  const tarefas = await usuarioLogic.listarTarefasDoUsuario(id);

  return response.status(200).json(tarefas);
}

export async function removerUsuario(request, response) {
  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return response.status(400).json({ mensagem: "ID inválido" });
  }

  try {
    const usuario = await usuarioLogic.removerUsuario(id);

    return response.status(200).json(usuario);
  } catch (error) {
    return response.status(error.status ?? 400).json({ mensagem: error.message });
  }
}

export async function obterResumoDoUsuario(request, response) {
  const id = Number(request.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return response.status(400).json({ mensagem: "ID inválido" });
  }

  const usuario = await usuarioLogic.buscarUsuario(id);

  if (!usuario) {
    return response.status(404).json({ mensagem: "Usuário não encontrado" });
  }

  const resumo = await usuarioLogic.obterResumoDoUsuario(id);

  return response.status(200).json(resumo);
}
