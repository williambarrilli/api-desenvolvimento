import path from "node:path";
import { enfileirarGravacao, lerArquivo, salvarArquivo } from "./arquivoJson.js";

const caminhoArquivo = path.join(process.cwd(), "data", "usuarios.json");

export function listar() {
  return lerArquivo(caminhoArquivo);
}

export function criar(usuario) {
  return enfileirarGravacao(async () => {
    const usuarios = await listar();
    if (usuarios.some(({ email }) => email.trim().toLowerCase() === usuario.email.toLowerCase())) {
      return null;
    }

    const maiorId = usuarios.reduce((maior, item) => Math.max(maior, item.id), 0);
    const novoUsuario = { id: maiorId + 1, ...usuario };
    await salvarArquivo(caminhoArquivo, [...usuarios, novoUsuario]);
    return novoUsuario;
  });
}

export async function buscarPorId(id) {
  const usuarios = await listar();
  return usuarios.find((usuario) => usuario.id === id) ?? null;
}
