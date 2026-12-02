export async function listarTarefas(request, response) {
  try {
    const tarefas = await tarefaLogic.listarTarefas(request.query.concluida);

    return response.status(200).json(tarefas);
  } catch (error) {
    if (error.status === 400) {
      return response.status(400).json({ mensagem: error.message });
    }

    console.error(`Erro ao listar tarefas: ${error.message}`);

    return response.status(500).json({
      mensagem: "Erro interno do servidor",
    });
  }
}