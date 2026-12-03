import * as usuarioLogic from "../logic/usuarioLogic.js";

export async function buscarUsuarioPorId(request, response) {
  try {
    const usuario = await usuarioLogic.buscarUsuarioPorId(request.params.id);

    return response.status(200).json(usuario);
  } catch (error) {
    return response.status(error.status ?? 400).json({ mensagem: error.message });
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
