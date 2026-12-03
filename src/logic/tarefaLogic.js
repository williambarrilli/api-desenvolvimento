import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioLogic from "./usuarioLogic.js";
import {
  ErroConflito,
  ErroNaoEncontrado,
  ErroValidacao,
} from "./erros.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

export function buscarTarefaPorId(id) {
  return tarefaRepository.buscarPorId(id);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
export function listarTarefas(concluida, prioridade, busca) {
  if (concluida !== undefined && !["true", "false"].includes(concluida)) {
    throw new ErroValidacao("O parâmetro concluida deve ser true ou false");
  }

  const prioridades = ["baixa", "media", "alta"];
  if (prioridade !== undefined && !prioridades.includes(prioridade)) {
    throw new ErroValidacao(
      `O parâmetro prioridade deve ser: ${prioridades.join(", ")}`,
    );
  }

  if (busca !== undefined && typeof busca !== "string") {
    throw new ErroValidacao("O parâmetro busca deve ser um texto");
  }

  return tarefaRepository.listar({
    concluida:
      concluida === undefined ? undefined : concluida === "true",
    prioridade,
    busca,
  });
}

export function obterResumoTarefas() {
  return tarefaRepository.resumir();
}

export function atualizarTarefa(id, dados) {
  if (!dados || typeof dados !== "object" || Array.isArray(dados)) {
    throw new ErroValidacao("O corpo da requisição deve ser um objeto");
  }

  const camposPermitidos = ["titulo", "descricao", "prioridade", "concluida"];
  const campoDesconhecido = Object.keys(dados).find(
    (campo) => !camposPermitidos.includes(campo),
  );

  if (campoDesconhecido) {
    throw new ErroValidacao(`Campo não permitido: ${campoDesconhecido}`);
  }

  if ("titulo" in dados && (typeof dados.titulo !== "string" || !dados.titulo.trim())) {
    throw new ErroValidacao("O campo titulo deve ser um texto não vazio");
  }

  if ("descricao" in dados && typeof dados.descricao !== "string") {
    throw new ErroValidacao("O campo descricao deve ser um texto");
  }

  const prioridades = ["baixa", "media", "alta"];
  if (
    "prioridade" in dados &&
    (typeof dados.prioridade !== "string" || !prioridades.includes(dados.prioridade))
  ) {
    throw new ErroValidacao(
      `O campo prioridade deve ser: ${prioridades.join(", ")}`,
    );
  }

  if ("concluida" in dados && typeof dados.concluida !== "boolean") {
    throw new ErroValidacao("O campo concluida deve ser booleano");
  }

  const tarefa = { ...dados };
  if ("titulo" in tarefa) tarefa.titulo = tarefa.titulo.trim();

  return tarefaRepository.atualizar(id, tarefa);
}

export function removerTarefa(id) {
  return tarefaRepository.remover(id);
}

export function concluirTarefa(id) {
  const tarefa = tarefaRepository.buscarPorId(id);

  if (!tarefa || tarefa.concluida) return tarefa;

  return tarefaRepository.atualizar(id, { concluida: true });
}

export function cadastrarTarefa(body) {
  if (!Number.isSafeInteger(body.usuarioId) || body.usuarioId <= 0) {
    throw new ErroValidacao("O campo usuarioId deve ser um inteiro positivo");
  }

  if (!usuarioLogic.buscarUsuarioPorId(body.usuarioId)) {
    throw new ErroNaoEncontrado("Usuário não encontrado");
  }

  const novaTarefa = {
    titulo: body.titulo,
    descricao: body.descricao,
    prioridade: body.prioridade,
    concluida: body.concluida,
    usuarioId: body.usuarioId,
  };

  if (
    typeof novaTarefa.titulo !== "string" ||
    novaTarefa.titulo.trim() === ""
  ) {
    throw new ErroValidacao("O campo titulo é obrigatório");
  }

  const tituloNormalizado = novaTarefa.titulo.trim().toLowerCase();
  const duplicada = tarefaRepository
    .listar()
    .some((tarefa) => tarefa.titulo.trim().toLowerCase() === tituloNormalizado);

  if (duplicada) {
    throw new ErroConflito("Já existe uma tarefa com esse título");
  }

  return tarefaRepository.criar(novaTarefa);
}