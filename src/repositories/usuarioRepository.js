import fs from "node:fs";
import path from "node:path";

const caminhoArquivo = path.join(process.cwd(), "data", "usuarios.json");

export function buscarPorId(id) {
  let conteudo;
  try {
    conteudo = fs.readFileSync(caminhoArquivo, "utf-8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }

  const usuarios = JSON.parse(conteudo.replace(/^\uFEFF/, ""));
  if (!Array.isArray(usuarios)) {
    throw new Error("Formato inválido no arquivo de usuários");
  }

  return usuarios.find((usuario) => usuario.id === id) ?? null;
}
