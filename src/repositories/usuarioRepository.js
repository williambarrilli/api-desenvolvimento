import db from "../database/conexao.js";

export function buscarPorId(id) {
  return db.prepare("SELECT * FROM usuarios WHERE id = ?").get(id) ?? null;
}

export function listar() {
  return db.prepare("SELECT * FROM usuarios ORDER BY id").all();
}

export function criar(usuario) {
  const resultado = db
    .prepare("INSERT INTO usuarios (nome, email) VALUES (?, ?)")
    .run(usuario.nome, usuario.email);

  return buscarPorId(Number(resultado.lastInsertRowid));
}
