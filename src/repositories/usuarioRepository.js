import db from "../database/conexao.js";

export function buscarPorId(id) {
  return db.prepare("SELECT * FROM usuarios WHERE id = ?").get(id) ?? null;
}
