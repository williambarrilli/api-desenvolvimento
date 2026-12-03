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
function buscarTarefa(idRecebido) {
  // aceita só inteiro positivo: "1" ok, "abc", "-1", "0", "1.5", "2abc" não
  if (!/^[1-9]\d*$/.test(String(idRecebido))) {
    return { erro: 'ID_INVALIDO' };
  }

  const tarefa = repository.buscarPorId(Number(idRecebido));
  if (!tarefa) return { erro: 'NAO_ENCONTRADA' };

  return { tarefa };
}

module.exports = { criarTarefa, listarTarefas, buscarTarefa };
module.exports = { criarTarefa, listarTarefas };
module.exports = { criarTarefa };