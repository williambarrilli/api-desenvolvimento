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

export function removerUsuario(request, response) {
  try {
    const usuario = usuarioLogic.removerUsuario(request.params.id);

    if (!usuario) {
      return response.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    return response.status(200).json(usuario);
  } catch (error) {
    if (error instanceof usuarioLogic.ErroUsuarioComTarefas) {
      return response.status(409).json({ mensagem: error.message });
    }

    console.error("Erro ao excluir usuário: " + error.message);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
