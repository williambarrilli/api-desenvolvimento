const repository = require('../repository/tarefasRepository');

class ErroValidacao extends Error {}

function listarTarefas() {
  const tarefas = repository.listar();
  return Array.isArray(tarefas) ? tarefas : [];
}

function criarTarefa(dados) {
  // ... seu código atual, sem mudar nada ...
}

module.exports = { listarTarefas, criarTarefa, ErroValidacao };