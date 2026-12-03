import fs from "node:fs/promises";
import path from "node:path";

const caminhoArquivo = path.join(process.cwd(), "data", "usuarios.json");

export async function listar() {
  try {
    return JSON.parse(await fs.readFile(caminhoArquivo, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

export async function buscarPorId(id) {
  const usuarios = await listar();
  return usuarios.find((usuario) => usuario.id === id) ?? null;
}
