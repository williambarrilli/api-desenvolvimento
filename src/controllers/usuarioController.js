import * as usuarioLogic from "../logic/usuarioLogic.js";

export function listarUsuarios(request, response) {
  try {
    const usuarios = usuarioLogic.listarUsuarios();

    return response.status(200).json(usuarios);
  } catch (error) {
    console.error("Erro ao listar usuários: " + error.message);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
