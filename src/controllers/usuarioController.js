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