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
constructor(logic) {
  this.logic = logic;
  this.listar = this.listar.bind(this);
  this.remover = this.remover.bind(this);
  this.concluir = this.concluir.bind(this);
}

listar(req, res) {
  try {
    return res.status(200).json(this.logic.listar(req.query.concluida));
  } catch (erro) {
    return res.status(erro.status || 500).json({ erro: erro.message });
  }
}

remover(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ erro: 'ID inválido' });
    }
    return res.status(200).json(this.logic.remover(id));
  } catch (erro) {
    return res.status(erro.status || 500).json({ erro: erro.message });
  }
}

concluir(req, res) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id)) {
      return res.status(400).json({ erro: 'ID inválido' });
    }
    return res.status(200).json(this.logic.concluir(id));
  } catch (erro) {
    return res.status(erro.status || 500).json({ erro: erro.message });
  }
}
criar(req, res) {
  try {
    return res.status(201).json(this.logic.criar(req.body));
  } catch (erro) {
    return res.status(erro.status || 500).json({ erro: erro.message });
  }
}
}

module.exports = TarefaController;