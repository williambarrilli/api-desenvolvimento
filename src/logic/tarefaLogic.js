const repository = require('../repository/tarefasRepository');

class ErroValidacao extends Error {}
class ErroNaoEncontrado extends Error {}

function listarTarefas() {
  const tarefas = repository.listar();
  return Array.isArray(tarefas) ? tarefas : []
}

function buscarTarefaPorId(idRecebido) {
  // aceita apenas inteiro positivo: rejeita "abc", "0", "-1", "1.5"
  if (!/^[1-9]\d*$/.test(String(idRecebido))) {
    throw new ErroValidacao('ID inválido: informe um número inteiro positivo.');
  }

  const tarefa = repository.buscarPorId(Number(idRecebido));

  if (!tarefa) {
    throw new ErroNaoEncontrado('Tarefa não encontrada.');
  }

  return tarefa;
}

function criarTarefa(dados) {
  
}

module.exports = { listarTarefas, criarTarefa, buscarTarefaPorId, ErroValidacao, ErroNaoEncontrado };