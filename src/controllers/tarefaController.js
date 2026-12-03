class TarefaController {
  constructor(service) {
    this.service = service;
    this.criar = this.criar.bind(this);
    this.listar = this.listar.bind(this);
    this.remover = this.remover.bind(this);
    this.concluir = this.concluir.bind(this);
  }

  criar(req, res) {
    res.status(201).json(this.service.criar(req.body));
  }

  listar(req, res) {
    res.status(200).json(this.service.listar());
  }

  remover(req, res, next) {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id)) {
        return res.status(400).json({ erro: 'ID inválido' });
      }
      const removida = this.service.remover(id);
      return res.status(200).json(removida);
    } catch (erro) {
      return next(erro);
    }
  }
  concluir(req, res, next) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ erro: 'ID inválido' });
    }
    const tarefa = this.service.concluir(id);
    return res.status(200).json(tarefa);
  } catch (erro) {
    return next(erro);
  }
}
}

module.exports = TarefaController;