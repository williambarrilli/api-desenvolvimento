import express from "express";
import { fileURLToPath } from "node:url";
import * as tarefaController from "./controllers/tarefaController.js";

const app = express();
const PORTA = Number(process.env.PORT || 3000);

// Permite que o SimuladorRequest.html seja aberto fora deste projeto.
app.use((request, response, next) => {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET,PATCH,OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (request.method === "OPTIONS") {
    return response.sendStatus(204);
  }

  next();
});

app.use(express.json());

app.get("/tarefas", tarefaController.listarTarefas);
app.get("/tarefas/:id", tarefaController.buscarPorId);
app.patch("/tarefas/:id", tarefaController.atualizar);

// JSON malformado no corpo vira 400 em JSON (em vez da página de erro padrão)
app.use((erro, req, res, next) => {
  if (erro instanceof SyntaxError) {
    return res.status(400).json({ erro: "JSON inválido." });
  }
  return res.status(500).json({ erro: "Erro interno" });
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(PORTA, () => {
    console.log(`API disponível em http://localhost:${PORTA}`);
  });
}

export default app;