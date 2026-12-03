// O repository mantém as tarefas persistidas em data/tarefa.json.
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const caminhoArquivo = fileURLToPath(
  new URL("../../data/tarefa.json", import.meta.url),
);

function lerTarefas() {
  return JSON.parse(fs.readFileSync(caminhoArquivo, "utf-8"));
}

function salvarTarefas(tarefas) {
  fs.writeFileSync(caminhoArquivo, `${JSON.stringify(tarefas, null, 2)}\n`);
}

export function listar() {
  return lerTarefas();
}

// Retorna uma tarefa pelo id ou null quando ela não existe.
export function buscarPorId(id) {
  return lerTarefas().find((tarefa) => tarefa.id === Number(id)) ?? null;
}

// Cria uma tarefa e retorna o registro completo com o id gerado.
export function criar(tarefa) {
  const tarefas = lerTarefas();
  const proximoId = tarefas.reduce(
    (maiorId, item) => Math.max(maiorId, item.id),
    0,
  ) + 1;
  const novaTarefa = {
    id: proximoId,
    titulo: tarefa.titulo,
    descricao: tarefa.descricao ?? null,
    prioridade: tarefa.prioridade ?? null,
    concluida: Boolean(tarefa.concluida),
  };

  tarefas.push(novaTarefa);
  salvarTarefas(tarefas);

  return novaTarefa;
}

// Atualiza uma tarefa e retorna o registro atualizado ou null se não existir.
export function atualizar(id, tarefa) {
  const tarefas = lerTarefas();
  const indice = tarefas.findIndex((item) => item.id === Number(id));

  if (indice === -1) return null;

  tarefas[indice] = {
    ...tarefas[indice],
    ...tarefa,
    id: tarefas[indice].id,
  };
  salvarTarefas(tarefas);

  return tarefas[indice];
}

// Remove uma tarefa e informa se ela existia.
export function remover(id) {
  const tarefas = lerTarefas();
  const restantes = tarefas.filter((tarefa) => tarefa.id !== Number(id));

  if (restantes.length === tarefas.length) return false;

  salvarTarefas(restantes);
  return true;
}
