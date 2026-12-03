const repository = require('../repositories/tarefas-repository');

function criarTarefa({ titulo, descricao, prioridade, concluida } = {}) {
  if (typeof titulo !== 'string' || titulo.trim() === '') return null;

  const tarefas = repository.listar();
  const tarefa = {
    id: tarefas.length ? Math.max(...tarefas.map(t => t.id)) + 1 : 1,
    titulo: titulo.trim(),
    descricao: descricao ?? '',
    prioridade: prioridade ?? null,
    concluida: concluida ?? false,
  };

  return repository.criar(tarefa);
}
function listarTarefas() {
  return repository.listar();
}

module.exports = { criarTarefa, listarTarefas };
module.exports = { criarTarefa };