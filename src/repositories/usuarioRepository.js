import fs from "node:fs";
import { fileURLToPath } from "node:url";

const caminhoArquivo = fileURLToPath(
  new URL("../../data/usuarios.json", import.meta.url),
);

function lerUsuarios() {
  return JSON.parse(fs.readFileSync(caminhoArquivo, "utf-8"));
}

function salvarUsuarios(usuarios) {
  fs.writeFileSync(caminhoArquivo, `${JSON.stringify(usuarios, null, 2)}\n`);
}

export function buscarPorId(id) {
  return lerUsuarios().find((usuario) => usuario.id === Number(id)) ?? null;
}

export function listar() {
  return lerUsuarios();
}

export function criar(usuario) {
  const usuarios = lerUsuarios();
  const proximoId = usuarios.reduce(
    (maiorId, item) => Math.max(maiorId, item.id),
    0,
  ) + 1;
  const novoUsuario = {
    id: proximoId,
    nome: usuario.nome,
    email: usuario.email,
  };

  usuarios.push(novoUsuario);
  salvarUsuarios(usuarios);

  return novoUsuario;
}
