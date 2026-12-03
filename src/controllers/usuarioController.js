import * as usuarioLogic from "../logic/usuarioLogic.js";

export async function buscarUsuarioPorId(request, response) {
  const id = Number(request.params.id);

  if (!/^\d+$/.test(request.params.id) || !Number.isSafeInteger(id) || id <= 0) {
    return response.status(400).json({
      mensagem: "O id deve ser um número inteiro positivo",
    });
  }

  try {
    const usuario = await usuarioLogic.buscarUsuarioPorId(id);

    if (!usuario) {
      return response.status(404).json({
        mensagem: "Usuário não encontrado",
      });
    }

    return response.status(200).json(usuario);
  } catch (error) {
    console.error(`Erro ao buscar usuário: ${error.message}`);
    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}
