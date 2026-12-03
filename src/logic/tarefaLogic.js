import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";
import { Tarefa } from "../models/tarefa.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
// Filtros aceitos: ?concluida=true|false, ?prioridade=baixa|media|alta,
// ?busca=texto e ?usuarioId=numero.
export function listarTarefas(filtros = {}) {
  const { concluida, prioridade, busca, usuarioId } = filtros;

  if (concluida !== undefined && concluida !== "true" && concluida !== "false") {
    const erro = new Error("O filtro concluida deve ser true ou false");
    erro.status = 400;
    throw erro;
  }

  const prioridades = ["baixa", "media", "alta"];
  if (prioridade !== undefined && !prioridades.includes(prioridade)) {
    const erro = new Error("O filtro prioridade deve ser baixa, media ou alta");
    erro.status = 400;
    throw erro;
  }

  if (busca !== undefined && typeof busca !== "string") {
    const erro = new Error("O filtro busca deve ser um texto");
    erro.status = 400;
    throw erro;
  }

  let idDoUsuario;
  if (usuarioId !== undefined) {
    idDoUsuario = Number(usuarioId);

    if (!Number.isInteger(idDoUsuario) || idDoUsuario <= 0) {
      const erro = new Error("O filtro usuarioId deve ser um número inteiro positivo");
      erro.status = 400;
      throw erro;
    }
  }

  // Busca no banco pelo primeiro filtro que veio...
  let tarefas;
  if (usuarioId !== undefined) {
    tarefas = tarefaRepository.listarPorUsuario(idDoUsuario);
  } else if (busca !== undefined) {
    tarefas = tarefaRepository.buscarPorTitulo(busca);
  } else if (prioridade !== undefined) {
    tarefas = tarefaRepository.listarPorPrioridade(prioridade);
  } else if (concluida !== undefined) {
    tarefas = tarefaRepository.listarPorConclusao(concluida === "true");
  } else {
    tarefas = tarefaRepository.listar();
  }

  // ...e aplica os outros filtros, se vieram juntos.
  if (prioridade !== undefined) {
    tarefas = tarefas.filter((tarefa) => tarefa.prioridade === prioridade);
  }
  if (concluida !== undefined) {
    tarefas = tarefas.filter((tarefa) => tarefa.concluida === (concluida === "true"));
  }
  if (busca !== undefined) {
    const texto = busca.toLowerCase();
    tarefas = tarefas.filter((tarefa) => tarefa.titulo.toLowerCase().includes(texto));
  }

  return tarefas;
}

// O model valida os dados antes de salvar no banco.
export function cadastrarTarefa(body) {
  const tarefa = new Tarefa(body);

  // O usuarioId é opcional, mas se vier precisa ser de um usuário que existe.
  if (body.usuarioId !== undefined && body.usuarioId !== null) {
    if (!Number.isInteger(body.usuarioId) || body.usuarioId <= 0) {
      throw new Error("O campo usuarioId deve ser um número inteiro positivo");
    }

    if (!usuarioRepository.buscarPorId(body.usuarioId)) {
      const erro = new Error("Usuário não encontrado");
      erro.status = 404;
      throw erro;
    }

    // Cada usuário pode ter no máximo 3 tarefas abertas.
    // Tarefa que já nasce concluída não entra na conta.
    if (!tarefa.concluida) {
      const abertas = tarefaRepository
        .listarPorUsuario(body.usuarioId)
        .filter((tarefaDoUsuario) => !tarefaDoUsuario.concluida);

      if (abertas.length >= 3) {
        const erro = new Error("O usuário já tem 3 tarefas abertas");
        erro.status = 409;
        throw erro;
      }
    }
  }

  // Não deixa cadastrar duas tarefas com o mesmo título (ignora espaços e maiúsculas).
  if (tarefaRepository.buscarPorTituloIgual(tarefa.titulo)) {
    const erro = new Error("Já existe uma tarefa com esse título");
    erro.status = 409;
    throw erro;
  }

  return tarefaRepository.criar(tarefa);
}

// Busca uma tarefa pelo id. Id inválido é 400, tarefa que não existe é 404.
export function buscarTarefaPorId(id) {
  const numero = Number(id);

  if (!Number.isInteger(numero) || numero <= 0) {
    const erro = new Error("O id deve ser um número inteiro positivo");
    erro.status = 400;
    throw erro;
  }

  const tarefa = tarefaRepository.buscarPorId(numero);

  if (!tarefa) {
    const erro = new Error("Tarefa não encontrada");
    erro.status = 404;
    throw erro;
  }

  return tarefa;
}

// Atualiza só os campos enviados. O resto continua como está no banco.
export function atualizarTarefa(id, body) {
  const tarefaAtual = buscarTarefaPorId(id);
  const dados = { ...tarefaAtual };

  if (body.titulo !== undefined) dados.titulo = body.titulo;
  if (body.descricao !== undefined) dados.descricao = body.descricao;
  if (body.prioridade !== undefined) dados.prioridade = body.prioridade;
  if (body.concluida !== undefined) dados.concluida = body.concluida;

  // Passa pelo model de novo para validar a tarefa com os dados novos.
  const tarefa = new Tarefa(dados);

  // Tarefa que já está concluída no banco não pode mudar de prioridade.
  // Mandar a mesma prioridade que ela já tem não conta como mudança.
  if (tarefaAtual.concluida && tarefa.prioridade !== tarefaAtual.prioridade) {
    const erro = new Error("Não é possível mudar a prioridade de uma tarefa concluída");
    erro.status = 409;
    throw erro;
  }

  // O título novo não pode ser igual ao de outra tarefa.
  // Se a tarefa encontrada for ela mesma, não é repetição.
  const tarefaComMesmoTitulo = tarefaRepository.buscarPorTituloIgual(tarefa.titulo);
  if (tarefaComMesmoTitulo && tarefaComMesmoTitulo.id !== tarefaAtual.id) {
    const erro = new Error("Já existe outra tarefa com esse título");
    erro.status = 409;
    throw erro;
  }

  return tarefaRepository.atualizar(tarefaAtual.id, tarefa);
}

// Remove a tarefa e devolve os dados que foram removidos.
export function removerTarefa(id) {
  const tarefa = buscarTarefaPorId(id);

  tarefaRepository.remover(tarefa.id);

  return tarefa;
}

// Marca a tarefa como concluída. Se já estava concluída, só retorna ela de novo.
export function concluirTarefa(id) {
  const tarefa = buscarTarefaPorId(id);

  return tarefaRepository.atualizar(tarefa.id, { concluida: true });
}

// Conta as tarefas do banco: total, concluídas, pendentes e por prioridade.
export function obterResumo() {
  const tarefas = tarefaRepository.listar();
  const concluidas = tarefas.filter((tarefa) => tarefa.concluida).length;

  return {
    total: tarefas.length,
    concluidas,
    pendentes: tarefas.length - concluidas,
    porPrioridade: {
      baixa: tarefas.filter((tarefa) => tarefa.prioridade === "baixa").length,
      media: tarefas.filter((tarefa) => tarefa.prioridade === "media").length,
      alta: tarefas.filter((tarefa) => tarefa.prioridade === "alta").length,
    },
  };
}

// Passa a tarefa para outro usuário. Tarefa ou usuário que não existe é 404.
export function transferirTarefa(id, body) {
  const tarefa = buscarTarefaPorId(id);
  const { usuarioId } = body;

  if (usuarioId === undefined || usuarioId === null) {
    throw new Error("O campo usuarioId é obrigatório");
  }

  if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
    throw new Error("O campo usuarioId deve ser um número inteiro positivo");
  }

  if (!usuarioRepository.buscarPorId(usuarioId)) {
    const erro = new Error("Usuário não encontrado");
    erro.status = 404;
    throw erro;
  }

  return tarefaRepository.atualizar(tarefa.id, { usuarioId });
}
