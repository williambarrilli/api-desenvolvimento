const logic = require('../logic/tarefas-logic');

function criar(req, res) {
  const tarefa = logic.criarTarefa(req.body);
  if (!tarefa) return res.status(400).json({ erro: 'titulo é obrigatório' });
  return res.status(201).json(tarefa);
}
function listar(req, res) {
  const tarefas = logic.listarTarefas();
  return res.status(200).json(tarefas);
}
function buscarPorId(req, res) {
  const resultado = logic.buscarTarefa(req.params.id);

  if (resultado.erro === 'ID_INVALIDO') {
    return res.status(400).json({ erro: 'id deve ser um inteiro positivo' });
  }
  if (resultado.erro === 'NAO_ENCONTRADA') {
    return res.status(404).json({ erro: 'tarefa não encontrada' });
  }
  return res.status(200).json(resultado.tarefa);
}

module.exports = { criar, listar, buscarPorId };
module.exports = { criar, listar };
module.exports = { criar };