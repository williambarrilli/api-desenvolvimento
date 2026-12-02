import * as usuarioLogic from "../logic/usuarioLogic.js";

export function buscarUsuarioPorId(request, response) {
  try {
    const usuario = usuarioLogic.buscarUsuarioPorId(request.params.id);

    if (!usuario) {
      return response.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    return response.status(200).json(usuario);
  } catch (error) {
    console.error("Erro ao buscar usuário: " + error.message);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
