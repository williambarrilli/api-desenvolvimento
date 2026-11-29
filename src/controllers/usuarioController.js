import * as usuarioLogic from "../logic/usuarioLogic.js";

export function listarUsuarios(request, response) {
  try {
    return response.status(200).json(usuarioLogic.listarUsuarios());
  } catch {
    console.error("Erro ao listar usuários.");
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function cadastrarUsuario(request, response) {
  try {
    const usuario = usuarioLogic.cadastrarUsuario(request.body ?? {});
    return response.status(201).json(usuario);
  } catch (error) {
    if (error instanceof usuarioLogic.DadosUsuarioInvalidos) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error("Erro ao cadastrar usuário.");
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
