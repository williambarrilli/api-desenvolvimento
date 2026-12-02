import db from "../database/conexao.js";

export function listar() {
  return db.prepare("SELECT id, nome, email FROM usuarios ORDER BY id").all();
}
