import db from '../database/conexao.js';
export const listar=()=>db.prepare('SELECT id,nome,email FROM usuarios ORDER BY id').all();
export const buscarPorId=id=>db.prepare('SELECT id,nome,email FROM usuarios WHERE id=?').get(id)||null;
export function criar({nome,email}){const r=db.prepare('INSERT INTO usuarios(nome,email) VALUES (?,?)').run(nome,email);return buscarPorId(Number(r.lastInsertRowid));}
export const remover=id=>db.prepare('DELETE FROM usuarios WHERE id=?').run(id).changes>0;
