import * as usuarioLogic from "../logic/usuarioLogic.js";

export function cadastrarUsuario(request, response) {
  try {
    const usuario = usuarioLogic.cadastrarUsuario(request.body ?? {});

    if (!usuario) {
      return response.status(409).json({ mensagem: "Já existe um usuário com esse email" });
    }

    return response.status(201).json(usuario);
  } catch (error) {
    if (error instanceof usuarioLogic.ErroDadosUsuario) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error("Erro ao cadastrar usuário: " + error.message);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
