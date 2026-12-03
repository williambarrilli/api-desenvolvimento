import * as tarefaRepository from "../repositories/tarefaRepository.js";

export class DadosTarefaInvalidos extends Error {}

function validarId(id) {
  const numeroId = Number(id);
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(numeroId) || numeroId < 1) {
    throw new DadosTarefaInvalidos("O ID deve ser um inteiro positivo válido");
  }

  return numeroId;
}

export function buscarTarefaPorId(id) {
  return tarefaRepository.buscarPorId(validarId(id));
}

export function removerTarefa(id) {
  return tarefaRepository.remover(validarId(id));
}

function validarTitulo(titulo) {
  if (typeof titulo !== "string" || titulo.trim() === "") {
    throw new DadosTarefaInvalidos("O campo titulo é obrigatório");
  }

  return titulo.trim();
}

function validarCampos({ descricao, prioridade, concluida }) {
  if (descricao !== undefined && typeof descricao !== "string") {
    throw new DadosTarefaInvalidos("O campo descricao deve ser um texto");
  }

  if (prioridade !== undefined && !["baixa", "media", "alta"].includes(prioridade)) {
    throw new DadosTarefaInvalidos("Prioridade inválida");
  }

  if (concluida !== undefined && typeof concluida !== "boolean") {
    throw new DadosTarefaInvalidos("O campo concluida deve ser booleano");
  }
}

function validarUsuarioId(usuarioId) {
  if (!Number.isSafeInteger(usuarioId) || usuarioId < 1) {
    throw new DadosTarefaInvalidos("O campo usuarioId deve ser um inteiro positivo");
  }
}

function verificarUsuarioEncontrado(tarefa) {
  if (tarefa === undefined) {
    const erro = new DadosTarefaInvalidos("Usuário não encontrado");
    erro.status = 404;
    throw erro;
  }
}

export async function cadastrarTarefa({ titulo, descricao = "", prioridade = "media", usuarioId }) {
  const tituloValidado = validarTitulo(titulo);
  validarCampos({ descricao, prioridade });
  validarUsuarioId(usuarioId);
  const tarefa = await tarefaRepository.criar({
    titulo: tituloValidado, descricao, prioridade, concluida: false, usuarioId,
  });
  verificarUsuarioEncontrado(tarefa);
  if (tarefa === null) {
    const erro = new DadosTarefaInvalidos("Já existe uma tarefa com esse título");
    erro.status = 409;
    throw erro;
  }

  return tarefa;
}

export async function transferirTarefa(id, { usuarioId }) {
  const numeroId = validarId(id);
  validarUsuarioId(usuarioId);
  const tarefa = await tarefaRepository.atualizar(numeroId, { usuarioId });
  verificarUsuarioEncontrado(tarefa);
  return tarefa;
}

export function atualizarTarefa(id, { titulo, descricao, prioridade, concluida }) {
  const numeroId = validarId(id);
  validarCampos({ descricao, prioridade, concluida });

  const campos = Object.fromEntries(
    Object.entries({
      titulo: titulo === undefined ? undefined : validarTitulo(titulo),
      descricao,
      prioridade,
      concluida,
    }).filter(([, valor]) => valor !== undefined),
  );

  if (Object.keys(campos).length === 0) {
    throw new DadosTarefaInvalidos("Informe ao menos um campo para atualizar");
  }

  return tarefaRepository.atualizar(numeroId, campos);
}

export async function listarTarefas(concluida, prioridade, busca, usuarioId) {
  if (concluida !== undefined && concluida !== "true" && concluida !== "false") {
    throw new DadosTarefaInvalidos("O filtro concluida deve ser true ou false");
  }

  validarCampos({ prioridade });
  if (busca !== undefined && typeof busca !== "string") {
    throw new DadosTarefaInvalidos("Informe o parâmetro busca uma única vez");
  }

  const termo = busca?.trim().toLowerCase();
  let numeroUsuarioId;
  if (usuarioId !== undefined) {
    if (typeof usuarioId !== "string") {
      throw new DadosTarefaInvalidos("Informe o parâmetro usuarioId uma única vez");
    }
    numeroUsuarioId = validarId(usuarioId);
  }

  const tarefas = await tarefaRepository.ler();

  const estado = concluida === "true";
  return tarefas.filter((tarefa) =>
    (concluida === undefined || tarefa.concluida === estado) &&
    (prioridade === undefined || tarefa.prioridade === prioridade) &&
    (numeroUsuarioId === undefined || tarefa.usuarioId === numeroUsuarioId) &&
    (!termo || tarefa.titulo.toLowerCase().includes(termo)),
  );
}

export function resumir(tarefas) {
  const porPrioridade = { baixa: 0, media: 0, alta: 0 };
  let concluidas = 0;

  for (const tarefa of tarefas) {
    if (tarefa.concluida === true) concluidas += 1;
    if (Object.hasOwn(porPrioridade, tarefa.prioridade)) {
      porPrioridade[tarefa.prioridade] += 1;
    }
  }

  return {
    total: tarefas.length,
    concluidas,
    pendentes: tarefas.length - concluidas,
    porPrioridade,
  };
}

export async function resumirTarefas() {
  return resumir(await tarefaRepository.ler());
}

export async function obterTarefa() {
  return tarefaRepository.ler();
}
