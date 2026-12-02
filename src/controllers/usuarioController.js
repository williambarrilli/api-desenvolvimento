import * as usuarioLogic from "../logic/usuarioLogic.js";

function lerId(valor) {
  const id = Number(valor);
  if (/\D/.test(valor) || !Number.isSafeInteger(id) || id < 1) return null;
  return id;
}

export function cadastrarUsuario(request, response) {
  try {
    const usuario = usuarioLogic.cadastrarUsuario(request.body ?? {});
    return response.status(201).json(usuario);
  } catch (error) {
    if (error.status === 400) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao cadastrar usuário: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function buscarUsuarioPorId(request, response) {
  const id = lerId(request.params.id);
  if (id === null) {
    return response.status(400).json({ mensagem: "O id deve ser um inteiro positivo" });
  }

  try {
    const usuario = usuarioLogic.buscarUsuarioPorId(id);
    if (!usuario) {
      return response.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    return response.status(200).json(usuario);
  } catch (error) {
    console.error(`Erro ao buscar usuário: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function removerUsuario(request, response) {
  const id = lerId(request.params.id);
  if (id === null) {
    return response.status(400).json({ mensagem: "O id deve ser um inteiro positivo" });
  }

  try {
    const usuario = usuarioLogic.removerUsuario(id);
    if (!usuario) {
      return response.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    return response.status(200).json(usuario);
  } catch (error) {
    if (error.status === 409) {
      return response.status(409).json({ mensagem: error.message });
    }

    console.error(`Erro ao remover usuário: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
