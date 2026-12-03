import * as tarefaRepository from "../repositories/tarefaRepository.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";
import { Tarefa } from "../models/tarefa.js";

// Mantém a rota inicial GET / retornando a primeira tarefa salva.
export async function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; só o repository mexe no arquivo.
// Filtros aceitos: ?concluida=true|false, ?prioridade=baixa|media|alta e ?busca=texto.
export async function listarTarefas(filtros = {}) {
  const { concluida, prioridade, busca } = filtros;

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

  let tarefas = await tarefaRepository.listar();

  if (concluida !== undefined) {
    tarefas = tarefas.filter((tarefa) => tarefa.concluida === (concluida === "true"));
  }

  if (prioridade !== undefined) {
    tarefas = tarefas.filter((tarefa) => tarefa.prioridade === prioridade);
  }

  // Busca o texto em qualquer parte do título, sem ligar pra maiúsculas.
  if (busca !== undefined) {
    const texto = busca.toLowerCase();
    tarefas = tarefas.filter((tarefa) => tarefa.titulo.toLowerCase().includes(texto));
  }

  return tarefas;
}

// O model valida os dados antes de salvar no arquivo.
export async function cadastrarTarefa(body) {
  const tarefa = new Tarefa(body);

  // Toda tarefa nova precisa ser de um usuário que existe.
  if (body.usuarioId === undefined || body.usuarioId === null) {
    throw new Error("O campo usuarioId é obrigatório");
  }

  if (!Number.isInteger(body.usuarioId) || body.usuarioId <= 0) {
    throw new Error("O campo usuarioId deve ser um número inteiro positivo");
  }

  if (!(await usuarioRepository.buscarPorId(body.usuarioId))) {
    const erro = new Error("Usuário não encontrado");
    erro.status = 404;
    throw erro;
  }

  // Não deixa cadastrar duas tarefas com o mesmo título (ignora espaços e maiúsculas).
  const tituloNovo = tarefa.titulo.trim().toLowerCase();
  const tarefas = await tarefaRepository.listar();
  const repetida = tarefas.find(
    (existente) => existente.titulo.trim().toLowerCase() === tituloNovo,
  );

  if (repetida) {
    const erro = new Error("Já existe uma tarefa com esse título");
    erro.status = 409;
    throw erro;
  }

  return tarefaRepository.criar(tarefa);
}

// Busca uma tarefa pelo id. Id inválido é 400, tarefa que não existe é 404.
export async function buscarTarefaPorId(id) {
  const numero = Number(id);

  if (!Number.isInteger(numero) || numero <= 0) {
    const erro = new Error("O id deve ser um número inteiro positivo");
    erro.status = 400;
    throw erro;
  }

  const tarefa = await tarefaRepository.buscarPorId(numero);

  if (!tarefa) {
    const erro = new Error("Tarefa não encontrada");
    erro.status = 404;
    throw erro;
  }

  return tarefa;
}

// Atualiza só os campos enviados. O resto continua como está salvo.
export async function atualizarTarefa(id, body) {
  const tarefaAtual = await buscarTarefaPorId(id);
  const dados = { ...tarefaAtual };

  if (body.titulo !== undefined) dados.titulo = body.titulo;
  if (body.descricao !== undefined) dados.descricao = body.descricao;
  if (body.prioridade !== undefined) dados.prioridade = body.prioridade;
  if (body.concluida !== undefined) dados.concluida = body.concluida;

  // Passa pelo model de novo para validar a tarefa com os dados novos.
  const tarefa = new Tarefa(dados);

  return tarefaRepository.atualizar(tarefaAtual.id, {
    titulo: tarefa.titulo,
    descricao: tarefa.descricao,
    prioridade: tarefa.prioridade,
    concluida: tarefa.concluida,
  });
}

// Remove a tarefa e devolve os dados que foram removidos.
export async function removerTarefa(id) {
  const tarefa = await buscarTarefaPorId(id);

  await tarefaRepository.remover(tarefa.id);

  return tarefa;
}

// Marca a tarefa como concluída. Se já estava concluída, só retorna ela de novo.
export async function concluirTarefa(id) {
  const tarefa = await buscarTarefaPorId(id);

  return tarefaRepository.atualizar(tarefa.id, { concluida: true });
}

// Conta as tarefas salvas: total, concluídas, pendentes e por prioridade.
export async function obterResumo() {
  const tarefas = await tarefaRepository.listar();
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
