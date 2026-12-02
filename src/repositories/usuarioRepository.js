import fs from "node:fs";
import path from "node:path";

const caminhoArquivo = path.join(process.cwd(), "data", "usuarios.json");

export function listar() {
  if (!fs.existsSync(caminhoArquivo)) return [];

  return JSON.parse(fs.readFileSync(caminhoArquivo, "utf-8"));
}

export function buscarPorId(id) {
  return listar().find((usuario) => usuario.id === id) ?? null;
}
