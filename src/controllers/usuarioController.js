import * as usuarioLogic from "../logic/usuarioLogic.js";

export async function cadastrarUsuario(request, response) {
  try {
    const usuario = await usuarioLogic.cadastrarUsuario(request.body ?? {});
    return response.status(201).json(usuario);
  } catch (error) {
    if (error instanceof usuarioLogic.DadosUsuarioInvalidos) {
      return response.status(error.status ?? 400).json({ mensagem: error.message });
    }

    console.error(`Erro ao cadastrar usuário: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function buscarUsuarioPorId(request, response) {
  return responderConsulta(request.params.id, response, usuarioLogic.buscarUsuarioPorId);
}

export function listarTarefasDoUsuario(request, response) {
  return responderConsulta(request.params.id, response, usuarioLogic.listarTarefasDoUsuario);
}

export function excluirUsuario(request, response) {
  return responderConsulta(request.params.id, response, usuarioLogic.excluirUsuario);
}

export function resumirTarefasDoUsuario(request, response) {
  return responderConsulta(request.params.id, response, usuarioLogic.resumirTarefasDoUsuario);
}

async function responderConsulta(id, response, consultar) {
  try {
    const resultado = await consultar(id);
    if (resultado === null) {
      return response.status(404).json({ mensagem: "Usuário não encontrado" });
    }

    return response.status(200).json(resultado);
  } catch (error) {
    if (error instanceof usuarioLogic.DadosUsuarioInvalidos) {
      return response.status(error.status ?? 400).json({ mensagem: error.message });
    }

    console.error(`Erro na operação de usuário: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}
