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
