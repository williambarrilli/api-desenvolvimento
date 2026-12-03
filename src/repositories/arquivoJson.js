import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

let ultimaGravacao = Promise.resolve();

export function enfileirarGravacao(operacao) {
  const gravacao = ultimaGravacao.then(operacao);
  // A fila continua disponível após uma falha de gravação.
  ultimaGravacao = gravacao.catch(() => {});
  return gravacao;
}

export async function lerArquivo(caminho) {
  try {
    return JSON.parse(await fs.readFile(caminho, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

export async function salvarArquivo(caminho, registros) {
  await fs.mkdir(path.dirname(caminho), { recursive: true });
  const temporario = `${caminho}.${randomUUID()}.tmp`;
  try {
    await fs.writeFile(temporario, `${JSON.stringify(registros, null, 2)}\n`, "utf8");
    await fs.rename(temporario, caminho);
  } finally {
    await fs.rm(temporario, { force: true });
  }

  return registros;
}
