const fs = require('fs');
const path = require('path');

const ARQUIVO = path.join(__dirname, '..', 'dados', 'tarefas.json');

function listar() {
  try {
    const conteudo = fs.readFileSync(ARQUIVO, 'utf8');
    return conteudo.trim() ? JSON.parse(conteudo) : [];
  } catch (erro) {
    if (erro.code === 'ENOENT') return [];
    throw erro;
  }
}

function criar(tarefa) {
  const tarefas = listar(); // preserva as tarefas existentes
  const id = tarefas.length ? Math.max(...tarefas.map((t) => t.id)) + 1 : 1;
  const nova = { id, ...tarefa };
  tarefas.push(nova);
  fs.mkdirSync(path.dirname(ARQUIVO), { recursive: true });
  fs.writeFileSync(ARQUIVO, JSON.stringify(tarefas, null, 2));
  return nova;
}

function buscarPorId(id) {
  const tarefas = listar();
  return tarefas.find((t) => t.id === id) ?? null;
}

module.exports = { listar, criar, buscarPorId };