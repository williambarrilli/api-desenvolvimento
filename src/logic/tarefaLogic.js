import * as tarefaRepository from "../repositories/tarefaRepository.js";
import { Tarefa } from "../models/tarefa.js";

// Mantém a rota inicial GET / retornando a primeira tarefa do banco.
export function obterTarefa() {
  return tarefaRepository.buscarPorId(1);
}

// A logic coordena a consulta; somente o repository conhece o SQL.
// Se vier ?concluida=true ou ?concluida=false, filtra pela conclusão.
export function listarTarefas(filtros = {}) {
  const { concluida } = filtros;

  if (concluida === undefined) {
    return tarefaRepository.listar();
  }

  if (concluida !== "true" && concluida !== "false") {
    const erro = new Error("O filtro concluida deve ser true ou false");
    erro.status = 400;
    throw erro;
  }

  return tarefaRepository.listarPorConclusao(concluida === "true");
}

// O model valida os dados antes de salvar no banco.
export function cadastrarTarefa(body) {
  const tarefa = new Tarefa(body);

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
