import db from "../database/conexao.js";

db.function("normalizar_email", (email) => email.trim().toLowerCase());

export function existeEmail(emailNormalizado) {
  const usuario = db
    .prepare("SELECT 1 FROM usuarios WHERE normalizar_email(email) = ? LIMIT 1")
    .get(emailNormalizado);

  return usuario !== undefined;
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
