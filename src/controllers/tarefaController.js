const logic = require('../logic/tarefaLogic');

function responder(res, status, corpo) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(corpo));
}

function criar(req, res) {
  let texto = '';
  req.on('data', (parte) => (texto += parte));
  req.on('end', () => {
    try {
      const dados = JSON.parse(texto);
      const tarefa = logic.criarTarefa(dados);
      responder(res, 201, tarefa);
    } catch (erro) {
      if (erro instanceof SyntaxError || erro instanceof logic.ErroValidacao) {
        return responder(res, 400, { erro: erro.message })
      }
      responder(res, 500, { erro: 'Erro interno' });
    }
  });
}

function buscarPorId(req, res, id) {
  try {
    const tarefa = logic.buscarTarefaPorId(id);
    return responder(res, 200, tarefa);
  } catch (erro) {
    if (erro instanceof logic.ErroValidacao) {
      return responder(res, 400, { erro: erro.message });
    }
    if (erro instanceof logic.ErroNaoEncontrado) {
      return responder(res, 404, { erro: erro.message });
    }
    return responder(res, 500, { erro: 'Erro interno' });
  }
}


module.exports = { criar, buscarPorId };