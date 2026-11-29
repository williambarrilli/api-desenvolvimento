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
const bancoInicializado = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'usuarios'").get();
const script = fs.readFileSync(caminhoScript, "utf-8");
// Os registros de exemplo só são inseridos na primeira inicialização.
db.exec(bancoInicializado ? script.split("INSERT OR IGNORE INTO usuarios")[0] : script);

// Migração de bancos criados pelas atividades anteriores, sem perder tarefas.
if (!db.prepare("PRAGMA table_info(tarefas)").all().some(coluna => coluna.name === "usuarioId")) {
  db.exec("ALTER TABLE tarefas ADD COLUMN usuarioId INTEGER REFERENCES usuarios(id)");
}

export default db;
