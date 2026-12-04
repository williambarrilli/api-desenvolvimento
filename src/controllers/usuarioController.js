import * as usuarioLogic from "../logic/usuarioLogic.js";

export async function cadastrarUsuario(request, response) {
  try {
    const usuario = await usuarioLogic.cadastrarUsuario(request.body);
    return response.status(201).json(usuario);
  } catch (error) {
    if (error.status === 400) {
      return response.status(400).json({ mensagem: error.message });
    }
    console.error(`Erro ao cadastrar usuário: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
} 

export async function listarUsuarios(request, response) {
  try {
    const usuarios = await usuarioLogic.listarUsuarios();
    return response.status(200).json(usuarios);
  } catch (error) {
    console.error(`Erro ao listar usuários: ${error.message}`);
    return response.status(500).json({ mensagem: "Erro interno do servidor" });
  }
}

export function listar(req, res) {
  try {
    const usuarios = usuarioLogic.listarUsuarios();
    return res.status(200).json(usuarios);
  } catch (error)  {
    return res.status(500).json(error)({ error: 'Erro interno do servidor' });
  }
}