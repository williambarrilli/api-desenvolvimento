import fs from "node:fs";
import path from "node:path";

const pastaDados = path.join(process.cwd(), "data");
const caminhoArquivo = path.join(pastaDados, "tarefa.json");

export function listar() {
  let conteudo;
  try {
    conteudo = fs.readFileSync(caminhoArquivo, "utf-8");
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const dados = JSON.parse(conteudo.replace(/^\uFEFF/, ""));
  const tarefas = Array.isArray(dados) ? dados : [dados];
  if (tarefas.some((tarefa) => !Number.isSafeInteger(tarefa?.id) || tarefa.id < 1)) {
    throw new Error("Formato inválido no arquivo de tarefas");
  }

  return tarefas;
}

function salvar(tarefas) {
  fs.mkdirSync(pastaDados, { recursive: true });
  const temporario = `${caminhoArquivo}.${process.pid}.tmp`;

  try {
    fs.writeFileSync(temporario, `${JSON.stringify(tarefas, null, 2)}\n`, "utf-8");
    fs.renameSync(temporario, caminhoArquivo);
  } finally {
    fs.rmSync(temporario, { force: true });
  }
}

export function buscarPorId(id) {
  return listar().find((tarefa) => tarefa.id === id) ?? null;
}

export function listarPorUsuario(usuarioId) {
  return listar().filter((tarefa) => tarefa.usuarioId === usuarioId);
}

export function criar(tarefa) {
  const tarefas = listar();
  let maiorId = 0;
  for (const existente of tarefas) {
    maiorId = Math.max(maiorId, existente.id);
  }

  const id = maiorId + 1;
  if (!Number.isSafeInteger(id)) {
    throw new Error("Não foi possível gerar o próximo id");
  }

  const novaTarefa = {
    id,
    titulo: tarefa.titulo,
    descricao: tarefa.descricao ?? null,
    prioridade: tarefa.prioridade ?? null,
    concluida: tarefa.concluida ?? false,
  };
  tarefas.push(novaTarefa);
  salvar(tarefas);
  return novaTarefa;
}

export function atualizar(id, tarefa) {
  const tarefas = listar();
  const indice = tarefas.findIndex((existente) => existente.id === id);
  if (indice === -1) return null;

  const atualizada = { ...tarefas[indice], ...tarefa, id };
  tarefas[indice] = atualizada;
  salvar(tarefas);
  return atualizada;
}

export function remover(id) {
  const tarefas = listar();
  const restantes = tarefas.filter((tarefa) => tarefa.id !== id);
  if (restantes.length === tarefas.length) return false;

  salvar(restantes);
  return true;
}
