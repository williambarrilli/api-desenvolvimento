import fs from "node:fs";
import path from "node:path";

const pastaDados = path.join(process.cwd(), "data");
const caminhoArquivo = path.join(pastaDados, "usuarios.json");

function listar() {
  let conteudo;
  try {
    conteudo = fs.readFileSync(caminhoArquivo, "utf-8");
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const usuarios = JSON.parse(conteudo.replace(/^\uFEFF/, ""));
  if (!Array.isArray(usuarios) || usuarios.some((usuario) => !Number.isSafeInteger(usuario?.id) || usuario.id < 1)) {
    throw new Error("Formato inválido no arquivo de usuários");
  }

  return usuarios;
}

export function buscarPorId(id) {
  return listar().find((usuario) => usuario.id === id) ?? null;
}

function salvar(usuarios) {
  fs.mkdirSync(pastaDados, { recursive: true });
  const temporario = `${caminhoArquivo}.${process.pid}.tmp`;

  try {
    fs.writeFileSync(temporario, `${JSON.stringify(usuarios, null, 2)}\n`, "utf-8");
    fs.renameSync(temporario, caminhoArquivo);
  } finally {
    fs.rmSync(temporario, { force: true });
  }
}

export function criar({ nome, email }) {
  const usuarios = listar();
  let maiorId = 0;
  for (const usuario of usuarios) {
    maiorId = Math.max(maiorId, usuario.id);
  }

  const id = maiorId + 1;
  if (!Number.isSafeInteger(id)) {
    throw new Error("Não foi possível gerar o próximo id");
  }

  const novoUsuario = { id, nome, email };
  usuarios.push(novoUsuario);
  salvar(usuarios);
  return novoUsuario;
}

export function remover(id) {
  const usuarios = listar();
  const indice = usuarios.findIndex((usuario) => usuario.id === id);
  if (indice === -1) return null;

  const [removido] = usuarios.splice(indice, 1);
  salvar(usuarios);
  return removido;
}
