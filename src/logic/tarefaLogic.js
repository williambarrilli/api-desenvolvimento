import * as tarefaRepository from "../repositories/tarefaRepository.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas() {
  return tarefaRepository.listar();
}

export function cadastrarTarefa(body) {
  const novaTarefa={
    titulo:body.titulo,
    descricao:body.descricao,
    prioridade:body.prioridade,
    concluida:body.concluida,
  }

  class NaoEncontradoError extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.status = 404;
  }
}

class ValorInvalidoError extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.status = 400;
  }
  listar(concluida) {
  if (concluida === undefined) {
    return this.repository.listar();
  }
  if (concluida !== 'true' && concluida !== 'false') {
    throw new ValorInvalidoError('O parâmetro concluida deve ser true ou false');
  }
  return this.repository.listar().filter(
    (t) => t.concluida === (concluida === 'true')
  );
}

// US-2731
remover(id) {
  const removida = this.repository.remover(id);
  if (!removida) throw new NaoEncontradoError(`Tarefa ${id} não encontrada`);
  return removida;
}

// US-2732
concluir(id) {
  const tarefa = this.repository.concluir(id);
  if (!tarefa) throw new NaoEncontradoError(`Tarefa ${id} não encontrada`);
  return tarefa;
}
listar(req, res) {
  try {
    return res.status(200).json(this.logic.listar(req.query));
  } catch (erro) {
    return res.status(erro.status || 500).json({ erro: erro.message });
  }
}
listar(filtros = {}) {
  const { concluida, prioridade, busca } = filtros;
  let tarefas = this.repository.listar();

  if (concluida !== undefined) {
    if (concluida !== 'true' && concluida !== 'false') {
      throw new ValorInvalidoError('O parâmetro concluida deve ser true ou false');
    }
    tarefas = tarefas.filter((t) => t.concluida === (concluida === 'true'));
  }

  if (prioridade !== undefined) {
    const permitidas = ['baixa', 'media', 'alta'];
    if (!permitidas.includes(prioridade)) {
      throw new ValorInvalidoError('O parâmetro prioridade deve ser baixa, media ou alta');
    }
    tarefas = tarefas.filter((t) => t.prioridade === prioridade);
  }

  if (busca !== undefined) {
    const termo = String(busca).toLowerCase();
    tarefas = tarefas.filter((t) =>
      String(t.titulo).toLowerCase().includes(termo)
    );
  }

  return tarefas;
}
}

}
