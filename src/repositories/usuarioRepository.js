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

function salvar(usuarios) {
  fs.writeFileSync(caminhoArquivo, `${JSON.stringify(usuarios, null, 2)}\n`, "utf-8");
}

export function criar(usuario) {
  const usuarios = listar();
  const id = usuarios.length ? Math.max(...usuarios.map((u) => u.id)) + 1 : 1;

  const novoUsuario = { id, nome: usuario.nome, email: usuario.email };

  usuarios.push(novoUsuario);
  salvar(usuarios);

  return novoUsuario;
}

export function remover(id) {
  salvar(listar().filter((usuario) => usuario.id !== id));
}
