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

module.exports = { criar, listar };
module.exports = { criar };