const repository = require('../repository/tarefasRepository');

class ErroValidacao extends Error {}

function criarTarefa(dados) {
  if (!dados || typeof dados !== 'object' || Array.isArray(dados)) {
    throw new ErroValidacao('Corpo da requisição inválido');
  }
  if (typeof dados.titulo !== 'string' || dados.titulo.trim() === '') {
    throw new ErroValidacao('O campo titulo é obrigatório');
  }
  if (dados.descricao !== undefined && typeof dados.descricao !== 'string') {
    throw new ErroValidacao('descricao deve ser texto');
  }
  if (dados.concluida !== undefined && typeof dados.concluida !== 'boolean') {
    throw new ErroValidacao('concluida deve ser true ou false');
  }

  return repository.criar({
    titulo: dados.titulo.trim(),
    descricao: dados.descricao ?? '',
    prioridade: dados.prioridade ?? null,
    concluida: dados.concluida ?? false,
  });
}

module.exports = { criarTarefa, ErroValidacao };