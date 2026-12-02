import * as usuarioLogic from "../logic/usuarioLogic.js";

export function listarUsuarios(request, response) {
  try {
    return response.status(200).json(usuarioLogic.listarUsuarios());
  } catch {
    console.error("Erro ao listar usuários.");
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function buscarUsuarioPorId(request, response) {
  try {
    const usuario = usuarioLogic.buscarUsuarioPorId(request.params.id);

    if (usuario === null) {
      return response.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    return response.status(200).json(usuario);
  } catch (error) {
    if (error instanceof usuarioLogic.DadosUsuarioInvalidos) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error("Erro ao buscar usuário.");
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function listarTarefasDoUsuario(request, response) {
  try {
    const tarefas = usuarioLogic.listarTarefasDoUsuario(request.params.id);

    if (tarefas === null) {
      return response.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    return response.status(200).json(tarefas);
  } catch (error) {
    if (error instanceof usuarioLogic.DadosUsuarioInvalidos) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error("Erro ao listar tarefas do usuário.");
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function resumirTarefasDoUsuario(request, response) {
  try {
    const resumo = usuarioLogic.resumirTarefasDoUsuario(request.params.id);

    if (resumo === null) {
      return response.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    return response.status(200).json(resumo);
  } catch (error) {
    if (error instanceof usuarioLogic.DadosUsuarioInvalidos) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error("Erro ao consultar resumo do usuário.");
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function excluirUsuario(request, response) {
  try {
    const usuario = usuarioLogic.excluirUsuario(request.params.id);

    if (usuario === null) {
      return response.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    return response.status(200).json(usuario);
  } catch (error) {
    if (error instanceof usuarioLogic.DadosUsuarioInvalidos) {
      return response.status(400).json({ mensagem: error.message });
    }

    if (error instanceof usuarioLogic.UsuarioComTarefas) {
      return response.status(409).json({ mensagem: error.message });
    }

    console.error("Erro ao excluir usuário.");
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function cadastrarUsuario(request, response) {
  try {
    const usuario = usuarioLogic.cadastrarUsuario(request.body ?? {});
    return response.status(201).json(usuario);
  } catch (error) {
    if (error instanceof usuarioLogic.EmailDuplicado) {
      return response.status(409).json({ mensagem: error.message });
    }

    if (error instanceof usuarioLogic.DadosUsuarioInvalidos) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error("Erro ao cadastrar usuário.");
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
