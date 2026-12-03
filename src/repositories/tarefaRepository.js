import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const pastaAtual = path.dirname(fileURLToPath(import.meta.url));
const ARQUIVO = path.join(pastaAtual, "..", "..", "data", "tarefas.json");

function salvar(tarefas) {
  fs.mkdirSync(path.dirname(ARQUIVO), { recursive: true });
  fs.writeFileSync(ARQUIVO, JSON.stringify(tarefas, null, 2));
}

export function listar() {
  try {
    const conteudo = fs.readFileSync(ARQUIVO, "utf8");
    return conteudo.trim() ? JSON.parse(conteudo) : [];
  } catch (erro) {
    if (erro.code === "ENOENT") return [];
    throw erro;
  }
}

export function criar(tarefa) {
  const tarefas = listar(); // preserva as tarefas existentes
  const id = tarefas.length ? Math.max(...tarefas.map((t) => t.id)) + 1 : 1;
  const nova = { id, ...tarefa };
  tarefas.push(nova);
  salvar(tarefas);
  return nova;
}

export function buscarPorId(id) {
  return listar().find((t) => t.id === id) ?? null;
}

export function atualizar(id, campos) {
  const tarefas = listar();
  const indice = tarefas.findIndex((t) => t.id === id);
  if (indice === -1) return null;

  tarefas[indice] = { ...tarefas[indice], ...campos }; // campos não enviados ficam iguais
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