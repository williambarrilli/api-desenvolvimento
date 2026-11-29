import * as usuarioLogic from "../logic/usuarioLogic.js";

export async function buscarUsuario(request, response) {
  try {
    const usuario = await usuarioLogic.buscarUsuario(request.params.id);

    return response.status(200).json(usuario);
  } catch (error) {
    if (error.status === 400 || error.status === 404) {
      return response.status(error.status).json({
        mensagem: error.message,
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function criarUsuario(request, response) {
  try {
    const usuario = await usuarioLogic.criarUsuario(request.body);

    return response.status(201).json(usuario);
  } catch (error) {
    if (error.status === 400 || error.status === 409) {
      return response.status(error.status).json({
        mensagem: error.message,
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}

export async function excluirUsuario(request, response) {
  try {
    const usuario = await usuarioLogic.excluirUsuario(request.params.id);

    return response.status(200).json(usuario);
  } catch (error) {
    if (error.status === 400 || error.status === 404 || error.status === 409) {
      return response.status(error.status).json({
        mensagem: error.message
      });
    }

    return response.status(500).json({
      mensagem: "Erro interno do servidor"
    });
  }
}