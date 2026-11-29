import db from "../database/conexao.js";

export function listar() {
  return db.prepare("SELECT id, nome, email FROM usuarios ORDER BY id").all();
}

export function buscarPorId(id) {
  return db.prepare("SELECT id, nome, email FROM usuarios WHERE id = ?").get(id) ?? null;
}

export function criar({ nome, email }) {
  return db.prepare(
    "INSERT INTO usuarios (nome, email) VALUES (?, ?) ON CONFLICT(email) DO NOTHING RETURNING id, nome, email",
  ).get(nome, email) ?? null;
}
