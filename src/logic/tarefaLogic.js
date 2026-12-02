const repository = require('../repository/tarefasRepository');

class ErroValidacao extends Error {}

function listarTarefas() {
  const tarefas = repository.listar();
  return Array.isArray(tarefas) ? tarefas : [];
}

function criarTarefa(dados) {
  
}

module.exports = { listarTarefas, criarTarefa, ErroValidacao };