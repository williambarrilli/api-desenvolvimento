import fs from "node:fs/promises";
import path from "node:path";

const caminhoArquivo = path.join(process.cwd(), "data", "usuarios.json");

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

export async function salvar(usuarios) {
  const conteudo = JSON.stringify(usuarios, null, 2);

  await fs.writeFile(caminhoArquivo, conteudo, "utf-8");

  return usuarios;
}