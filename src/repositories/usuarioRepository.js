import db from "../database/conexao.js";

export function criar({ nome, email }) {
  return db.prepare(
    `
    INSERT INTO usuarios (nome, email)
    VALUES (?, ?)
    ON CONFLICT(email) DO NOTHING
    RETURNING id, nome, email
    `,
  ).get(nome, email);
}

export function buscarPorId(id) {
  return db.prepare("SELECT id, nome, email FROM usuarios WHERE id = ?").get(id);
}

export function emTransacao(operacao) {
  db.exec("BEGIN IMMEDIATE");

  try {
    const resultado = operacao();
    db.exec("COMMIT");
    return resultado;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

export function remover(id) {
  db.prepare("DELETE FROM usuarios WHERE id = ?").run(id);
}
