const fs = require('fs');
const path = require('path');

const ARQUIVO = path.join(__dirname, '..', '..', 'data', 'tarefas.json');

function listar() {
  if (!fs.existsSync(ARQUIVO)) return [];
  const conteudo = fs.readFileSync(ARQUIVO, 'utf-8');
  return conteudo.trim() ? JSON.parse(conteudo) : [];
}

function criar(tarefa) {
  const tarefas = listar();
  tarefas.push(tarefa);
  fs.writeFileSync(ARQUIVO, JSON.stringify(tarefas, null, 2));
  return tarefa;
}

module.exports = { listar, criar };