// Só o repository conhece o banco e os comandos SQL da tabela usuarios.
import db from "../database/conexao.js";

// Retorna um usuário pelo id ou null quando ele não existe.
export function buscarPorId(id) {
  return db.prepare("SELECT * FROM usuarios WHERE id = ?").get(id) ?? null;
}

// Cria um usuário e retorna o registro com o id gerado pelo banco.
export function criar(usuario) {
  const resultado = db
    .prepare("INSERT INTO usuarios (nome, email) VALUES (?, ?)")
    .run(usuario.nome, usuario.email);

  return buscarPorId(Number(resultado.lastInsertRowid));
}
