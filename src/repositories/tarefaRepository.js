import fs from "node:fs";
import path from "node:path";

const caminhoArquivo = path.join(process.cwd(), "data", "tarefa.json");

export function listar() {
  if (!fs.existsSync(caminhoArquivo)) return [];

  return JSON.parse(fs.readFileSync(caminhoArquivo, "utf-8"));
}

function salvar(tarefas) {
  fs.writeFileSync(caminhoArquivo, `${JSON.stringify(tarefas, null, 2)}\n`, "utf-8");
}

export function buscarPorId(id) {
  return listar().find((tarefa) => tarefa.id === id) ?? null;
}

export function criar(tarefa) {
  const tarefas = listar();
  const id = tarefas.length ? Math.max(...tarefas.map((t) => t.id)) + 1 : 1;

  const novaTarefa = {
    id,
    titulo: tarefa.titulo,
    descricao: tarefa.descricao ?? null,
    prioridade: tarefa.prioridade ?? null,
    concluida: tarefa.concluida ?? false,
    usuarioId: tarefa.usuarioId ?? null,
  };

  tarefas.push(novaTarefa);
  salvar(tarefas);

  return novaTarefa;
}

export function atualizar(id, tarefa) {
  const tarefas = listar();
  const indice = tarefas.findIndex((t) => t.id === id);

  if (indice === -1) return null;

  tarefas[indice] = { ...tarefas[indice], ...tarefa, id };
  salvar(tarefas);

  return tarefas[indice];
}

export function remover(id) {
  const tarefas = listar();
  const restantes = tarefas.filter((t) => t.id !== id);

  if (restantes.length === tarefas.length) return false;

  salvar(restantes);

  return true;
}
