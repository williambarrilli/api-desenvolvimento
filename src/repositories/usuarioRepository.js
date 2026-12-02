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
