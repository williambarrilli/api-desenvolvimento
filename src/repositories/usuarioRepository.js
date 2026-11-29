import db from "../database/conexao.js";

export function criar(nome, email) {
  const resultado = db.prepare("INSERT INTO usuarios (nome, email) VALUES (?, ?)").run(nome, email);
  return db.prepare("SELECT id, nome, email FROM usuarios WHERE id = ?").get(resultado.lastInsertRowid);
}

export function buscarPorEmail(email) {
  return db.prepare("SELECT id FROM usuarios WHERE LOWER(TRIM(email)) = LOWER(TRIM(?))").get(email);
}

export function listar() {
  return db.prepare("SELECT id, nome, email FROM usuarios ORDER BY id").all();
}

export function buscarPorId(id) {
  return db.prepare("SELECT id, nome, email FROM usuarios WHERE id = ?").get(id);
}

export function remover(id) {
  return db.prepare("DELETE FROM usuarios WHERE id = ?").run(id);
}
