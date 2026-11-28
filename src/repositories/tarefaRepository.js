// Persistência em JSON exigida pela US-2727.
import fs from "node:fs";
import path from "node:path";

const arquivo = path.join(process.cwd(), "data", "tarefa.json");

function ler() {
  if (!fs.existsSync(arquivo)) return [];
  return JSON.parse(fs.readFileSync(arquivo, "utf8"));
}

function salvar(tarefas) {
  fs.mkdirSync(path.dirname(arquivo), { recursive: true });
  const temporario = `${arquivo}.tmp`;
  fs.writeFileSync(temporario, JSON.stringify(tarefas, null, 2) + "\n");
  fs.renameSync(temporario, arquivo);
}

export function listar() {
  return ler().sort((a, b) => a.id - b.id);
}

export function buscarPorId(id) {
  return ler().find((tarefa) => tarefa.id === id) ?? null;
}

export function criar(tarefa) {
  const tarefas = ler();
  const id = Math.max(0, ...tarefas.map((item) => item.id)) + 1;
  const nova = {
    id,
    titulo: tarefa.titulo,
    descricao: tarefa.descricao ?? "",
    prioridade: tarefa.prioridade ?? "media",
    concluida: tarefa.concluida ?? false,
  };
  tarefas.push(nova);
  salvar(tarefas);
  return nova;
}

export function atualizar(id, tarefa) {
  const tarefas = ler();
  const indice = tarefas.findIndex((item) => item.id === id);
  if (indice === -1) return null;
  tarefas[indice] = { ...tarefas[indice], ...tarefa, id };
  salvar(tarefas);
  return tarefas[indice];
}

export function remover(id) {
  const tarefas = ler();
  const restantes = tarefas.filter((item) => item.id !== id);
  if (restantes.length === tarefas.length) return false;
  salvar(restantes);
  return true;
}
