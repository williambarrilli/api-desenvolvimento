class TarefaRepository {
  constructor() {
    this.tarefas = [];
    this.proximoId = 1;
  }

  criar(dados) {
    const tarefa = { id: this.proximoId++, ...dados };
    this.tarefas.push(tarefa);
    return tarefa;
  }

  listar() {
    return [...this.tarefas];
  }

  buscarPorId(id) {
    return this.tarefas.find((t) => t.id === id) || null;
  }

  // Remove a tarefa e devolve os dados removidos (ou null se não existir)
  remover(id) {
    const indice = this.tarefas.findIndex((t) => t.id === id);
    if (indice === -1) return null;
    const [removida] = this.tarefas.splice(indice, 1);
    return removida;
  }

  criar(dados) {
  const tarefa = { id: this.proximoId++, concluida: false, ...dados };
  this.tarefas.push(tarefa);
  return tarefa;
}

concluir(id) {
  const tarefa = this.buscarPorId(id);
  if (!tarefa) return null;
  tarefa.concluida = true;
  return tarefa;
}

criar(dados) {
  const tarefa = { id: this.proximoId++, concluida: false, ...dados };
  this.tarefas.push(tarefa);
  return tarefa;
}

listar() {
  return [...this.tarefas];
}

buscarPorId(id) {
  return this.tarefas.find((t) => t.id === id) || null;
}

// US-2731
remover(id) {
  const indice = this.tarefas.findIndex((t) => t.id === id);
  if (indice === -1) return null;
  const [removida] = this.tarefas.splice(indice, 1);
  return removida;
}

// US-2732
concluir(id) {
  const tarefa = this.buscarPorId(id);
  if (!tarefa) return null;
  tarefa.concluida = true;
  return tarefa;
}

}


module.exports = TarefaRepository;