import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const caminhoArquivo = path.join(process.cwd(), "data", "tarefa.json");
let ultimaGravacao = Promise.resolve();

function enfileirarGravacao(operacao) {
  const gravacao = ultimaGravacao.then(operacao);
  // Uma falha de gravação não impede as próximas operações.
  ultimaGravacao = gravacao.catch(() => {});
  return gravacao;
}

export function criar(tarefa) {
  return enfileirarGravacao(async () => {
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

export async function ler() {
  try {
    const conteudo = await fs.readFile(caminhoArquivo, "utf-8");
    const dados = JSON.parse(conteudo);

    return dados;
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }

    return [];
  }
}

export async function salvar(tarefas) {
  const conteudo = `${JSON.stringify(tarefas, null, 2)}\n`;

  await fs.mkdir(path.dirname(caminhoArquivo), { recursive: true });
  const temporario = `${caminhoArquivo}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(temporario, conteudo, "utf-8");
    await fs.rename(temporario, caminhoArquivo);
  } finally {
    await fs.rm(temporario, { force: true });
  }
  return tarefas;
}
