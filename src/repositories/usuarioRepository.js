// Só o repository conhece o banco e os comandos SQL da tabela usuarios.
import db from "../database/conexao.js";

// Retorna todos os usuários, só com os campos do cadastro.
export function listar() {
  return db.prepare("SELECT id, nome, email FROM usuarios ORDER BY id").all();
}

// Retorna um usuário pelo id ou null quando ele não existe.
export function buscarPorId(id) {
  return db.prepare("SELECT id, nome, email FROM usuarios WHERE id = ?").get(id) ?? null;
}

// Procura um usuário pelo email, sem contar espaços das pontas e sem
// diferenciar maiúsculas de minúsculas. Retorna null se não achar.
export function buscarPorEmail(email) {
  return (
    db
      .prepare("SELECT id, nome, email FROM usuarios WHERE LOWER(TRIM(email)) = ?")
      .get(email.trim().toLowerCase()) ?? null
  );
}

// Cria um usuário e retorna o registro com o id gerado pelo banco.
export function criar(usuario) {
  const resultado = db
    .prepare("INSERT INTO usuarios (nome, email) VALUES (?, ?)")
    .run(usuario.nome, usuario.email);

  return buscarPorId(Number(resultado.lastInsertRowid));
}

// Remove um usuário e retorna true quando alguma linha foi apagada.
export function remover(id) {
  const resultado = db.prepare("DELETE FROM usuarios WHERE id = ?").run(id);

  return resultado.changes > 0;
}
