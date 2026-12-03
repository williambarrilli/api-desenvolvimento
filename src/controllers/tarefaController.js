import * as logic from "../logic/tarefaLogic.js";

function tratarErro(res, erro) {
  if (erro instanceof logic.ErroValidacao) {
    return res.status(400).json({ erro: erro.message });
  }
  if (erro instanceof logic.ErroNaoEncontrado) {
    return res.status(404).json({ erro: erro.message });
  }
  return res.status(500).json({ erro: "Erro interno" });
}

export function listarTarefas(req, res) {
  try {
    return res.status(200).json(logic.listarTarefas());
  } catch (erro) {
    return tratarErro(res, erro);
  }
}

export function criar(req, res) {
  try {
    const tarefa = logic.criarTarefa(req.body);
    return res.status(201).json(tarefa);
  } catch (erro) {
    return tratarErro(res, erro);
  }
}

export function buscarPorId(req, res) {
  try {
    const tarefa = logic.buscarTarefaPorId(req.params.id);
    return res.status(200).json(tarefa);
  } catch (erro) {
    return tratarErro(res, erro);
  }
}

export function atualizar(req, res) {
  try {
    const tarefa = logic.atualizarTarefa(req.params.id, req.body);
    return res.status(200).json(tarefa);
  } catch (erro) {
    return tratarErro(res, erro);
  }
}