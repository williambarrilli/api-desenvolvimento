// Só o repository sabe onde as tarefas ficam guardadas: no arquivo
// data/tarefa.json. A logic e o controller não mexem no arquivo.
import fs from "node:fs/promises";
import path from "node:path";

const caminhoArquivo = path.join(process.cwd(), "data", "tarefa.json");

// Lê o arquivo e devolve o array de tarefas (vazio se o arquivo não existir).
export async function ler() {
  try {
    const conteudo = await fs.readFile(caminhoArquivo, "utf-8");

    return JSON.parse(conteudo);
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }

    return [];
  }
}

// Grava o array inteiro de volta no arquivo.
export async function salvar(tarefas) {
  const conteudo = `${JSON.stringify(tarefas, null, 2)}\n`;

  await fs.mkdir(path.dirname(caminhoArquivo), { recursive: true });
  await fs.writeFile(caminhoArquivo, conteudo, "utf-8");
  return tarefas;
}

export async function listar() {
  return ler();
}

// Retorna uma tarefa pelo id ou null quando ela não existe.
export async function buscarPorId(id) {
  const tarefas = await ler();

  return tarefas.find((tarefa) => tarefa.id === id) ?? null;
}

// Cria a tarefa com o próximo id e salva junto com as que já existiam.
export async function criar(tarefa) {
  const tarefas = await ler();
  const maiorId = tarefas.reduce((maior, atual) => Math.max(maior, atual.id), 0);

  const novaTarefa = {
    id: maiorId + 1,
    titulo: tarefa.titulo,
    descricao: tarefa.descricao,
    prioridade: tarefa.prioridade,
    concluida: tarefa.concluida,
    usuarioId: tarefa.usuarioId ?? null,
  };

  tarefas.push(novaTarefa);
  await salvar(tarefas);

  return novaTarefa;
}

// Troca os dados de uma tarefa e salva. Retorna null se o id não existir.
export async function atualizar(id, dadosNovos) {
  const tarefas = await ler();
  const posicao = tarefas.findIndex((tarefa) => tarefa.id === id);

  if (posicao === -1) return null;

  // Mantém o id original mesmo que venha outro nos dados novos.
  tarefas[posicao] = { ...tarefas[posicao], ...dadosNovos, id };
  await salvar(tarefas);

  return tarefas[posicao];
}

// Tira a tarefa do array e salva. Retorna true quando alguma foi removida.
export async function remover(id) {
  const tarefas = await ler();
  const restantes = tarefas.filter((tarefa) => tarefa.id !== id);

  if (restantes.length === tarefas.length) return false;

  await salvar(restantes);
  return true;
}
