import db from "../database/conexao.js";

export function criar(nome, email) {
  const resultado = db.prepare("INSERT INTO usuarios (nome, email) VALUES (?, ?)").run(nome, email);
  return db.prepare("SELECT id, nome, email FROM usuarios WHERE id = ?").get(resultado.lastInsertRowid);
}




export function listarUsuarios() {
  // Colunas explícitas (sem SELECT *): só sai o que faz parte do cadastro.
  // Se a tabela ganhar colunas novas no futuro, elas não vazam para a API.
  return db
    .prepare('SELECT id, nome, email FROM usuarios ORDER BY id')
    .all()
    .map((linha) => ({ id: linha.id, nome: linha.nome, email: linha.email }));
}

export function buscarPorId(id) {
  const linha = db
    .prepare('SELECT id, nome, email FROM usuarios WHERE id = ?')
    .get(id); // undefined se não existe

  if (!linha) return null;
  return { id: linha.id, nome: linha.nome, email: linha.email };
}

export function buscarPorEmail(email) {
  const linha = db
    .prepare('SELECT id, nome, email FROM usuarios WHERE email = ?')
    .get(email);

  return linha ? { id: linha.id, nome: linha.nome, email: linha.email } : null;
}

export function criarUsuario({ nome, email }) {
  // O id é gerado pelo AUTOINCREMENT; o RETURNING devolve a linha já persistida.
  const linha = db
    .prepare('INSERT INTO usuarios (nome, email) VALUES (?, ?) RETURNING id, nome, email')
    .get(nome, email);

  return { id: linha.id, nome: linha.nome, email: linha.email };
}