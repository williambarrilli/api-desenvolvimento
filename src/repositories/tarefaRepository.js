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

// Retorna todas as tarefas, possivelmente filtradas por concluida, prioridade e busca.
export function listar({ concluida, prioridade, busca } = {}) {
  const tarefas = lerTarefas();
  const termo = busca?.toLowerCase();

  return tarefas.filter(
    (tarefa) =>
      (concluida === undefined || tarefa.concluida === concluida) &&
      (prioridade === undefined || tarefa.prioridade === prioridade) &&
      (termo === undefined || tarefa.titulo.toLowerCase().includes(termo)),
  );
}

export function resumir() {
  const tarefas = lerTarefas();
  const concluidas = tarefas.filter((tarefa) => tarefa.concluida).length;
  const porPrioridade = {
    baixa: tarefas.filter((tarefa) => tarefa.prioridade === "baixa").length,
    media: tarefas.filter((tarefa) => tarefa.prioridade === "media").length,
    alta: tarefas.filter((tarefa) => tarefa.prioridade === "alta").length,
  };

  return {
    total: tarefas.length,
    concluidas,
    pendentes: tarefas.length - concluidas,
    porPrioridade,
  };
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
    usuarioId: tarefa.usuarioId,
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

// Remove uma tarefa e retorna os dados removidos ou null se não existir.
export function remover(id) {
  const tarefas = lerTarefas();
  const indice = tarefas.findIndex((tarefa) => tarefa.id === Number(id));

  if (indice === -1) return null;

  const [removida] = tarefas.splice(indice, 1);
  const restantes = tarefas;
  salvarTarefas(restantes);
  return removida;
}
