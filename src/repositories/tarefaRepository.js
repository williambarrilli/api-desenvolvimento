import path from "node:path";
import { enfileirarGravacao, lerArquivo, salvarArquivo } from "./arquivoJson.js";
import * as usuarioRepository from "./usuarioRepository.js";

const caminhoArquivo = path.join(process.cwd(), "data", "tarefa.json");

export function criar(tarefa) {
  return enfileirarGravacao(async () => {
    if (tarefa.usuarioId !== undefined && !await usuarioRepository.buscarPorId(tarefa.usuarioId)) {
      return undefined;
    }

    const tarefas = await ler();
    const tituloNormalizado = tarefa.titulo.trim().toLowerCase();
    if (tarefas.some((item) => item.titulo.trim().toLowerCase() === tituloNormalizado)) {
      return null;
    }

    const maiorId = tarefas.reduce((maior, item) => Math.max(maior, item.id), 0);
    const novaTarefa = { id: maiorId + 1, ...tarefa };
    await salvar([...tarefas, novaTarefa]);
    return novaTarefa;
  });
}

export function atualizar(id, campos) {
  return enfileirarGravacao(async () => {
    const tarefas = await ler();
    const indice = tarefas.findIndex((tarefa) => tarefa.id === id);
    if (indice === -1) return null;
    if (campos.usuarioId !== undefined && !await usuarioRepository.buscarPorId(campos.usuarioId)) {
      return undefined;
    }

    const tarefa = { ...tarefas[indice], ...campos };
    tarefas[indice] = tarefa;
    await salvar(tarefas);
    return tarefa;
  });
}

export function remover(id) {
  return enfileirarGravacao(async () => {
    const tarefas = await ler();
    const indice = tarefas.findIndex((tarefa) => tarefa.id === id);
    if (indice === -1) return null;

    const [tarefa] = tarefas.splice(indice, 1);
    await salvar(tarefas);
    return tarefa;
  });
}

export async function buscarPorId(id) {
  const tarefas = await ler();
  return tarefas.find((tarefa) => tarefa.id === id) ?? null;
}

export function ler() {
  return lerArquivo(caminhoArquivo);
}

export function salvar(tarefas) {
  return salvarArquivo(caminhoArquivo, tarefas);
}
