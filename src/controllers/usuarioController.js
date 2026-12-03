import * as usuarioLogic from "../logic/usuarioLogic.js";

export async function cadastrarUsuario(request, response) {
  try {
    const usuario = await usuarioLogic.cadastrarUsuario(request.body ?? {});

    return response.status(201).json(usuario);
  } catch (error) {
    return response.status(error.status ?? 400).json({ mensagem: error.message });
  }
}
