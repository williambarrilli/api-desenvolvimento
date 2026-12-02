// Abre o banco SQLite e executa o script inicial das tabelas.
// O arquivo banco.db é criado automaticamente dentro de data/.
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const pastaDados = path.join(process.cwd(), "data");
const caminhoBanco = path.join(pastaDados, "banco.db");
const caminhoScript = path.join(pastaDados, "banco.sql");

fs.mkdirSync(pastaDados, { recursive: true });

const db = new DatabaseSync(caminhoBanco);
db.exec("PRAGMA foreign_keys = ON");
db.exec("PRAGMA busy_timeout = 1000");
db.exec("BEGIN IMMEDIATE");

try {
  const colunas = db.prepare("PRAGMA table_info(tarefas)").all();
  const precisaMigrar = colunas.length > 0 && !colunas.some((coluna) => coluna.name === "usuarioId");

  if (precisaMigrar) {
    db.exec("ALTER TABLE tarefas ADD COLUMN usuarioId INTEGER REFERENCES usuarios(id)");
  }

  db.exec(fs.readFileSync(caminhoScript, "utf-8"));

  if (precisaMigrar) {
    const vincular = db.prepare("UPDATE tarefas SET usuarioId = ? WHERE id = ? AND titulo = ? AND usuarioId IS NULL");
    vincular.run(1, 1, "Aprender Express");
    vincular.run(1, 2, "Estudar SQL");
    vincular.run(2, 3, "Migrar o repository");
  }

  db.exec("COMMIT");
} catch (error) {
  db.exec("ROLLBACK");
  throw error;
}

export default db;
