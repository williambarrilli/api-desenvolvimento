import db from "../database/conexao.js";

db.function("normalizar_email", { deterministic: true }, (email) =>
  email.trim().toLowerCase(),
);

export function listar() {
  return db.prepare("SELECT id, nome, email FROM usuarios ORDER BY id").all();
}

export function buscarPorId(id) {
  return db.prepare("SELECT id, nome, email FROM usuarios WHERE id = ?").get(id) ?? null;
}

export function removerSemTarefas(id) {
  return db.prepare(
    `
    DELETE FROM usuarios
    WHERE id = $id
      AND NOT EXISTS (SELECT 1 FROM tarefas WHERE usuarioId = $id)
    RETURNING id, nome, email
    `,
  ).get({ $id: id }) ?? null;
}

export function criar({ nome, email }, emailNormalizado) {
  // Verifica e insere na mesma instrução para evitar cadastros concorrentes.
  return db.prepare(
    `
    INSERT INTO usuarios (nome, email)
    SELECT ?, ?
    WHERE NOT EXISTS (
      SELECT 1 FROM usuarios WHERE normalizar_email(email) = ?
    )
    ON CONFLICT(email) DO NOTHING
    RETURNING id, nome, email
    `,
  ).get(nome, email, emailNormalizado) ?? null;
}
