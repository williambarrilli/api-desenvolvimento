import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const caminhoBanco = path.join(process.cwd(), "data", "banco.db");
const caminhoSQL = path.join(process.cwd(), "data", "banco.sql");

const db = new DatabaseSync(caminhoBanco);

const sql = fs.readFileSync(caminhoSQL, "utf-8");

db.exec(sql);

export default db;