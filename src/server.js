import express from "express";
import { fileURLToPath } from "node:url";
import * as tarefaController from "./controllers/tarefaController.js";

const app = express();
const PORTA = Number(process.env.PORT || 3000);

// Permite que o SimuladorRequest.html seja aberto fora deste projeto.
app.use((request, response, next) => {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader(
    "Access-Control-Allow-Methods",
    "GET,OPTIONS",
  );
  response.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization",
  );

  if (request.method === "OPTIONS") {
    return response.sendStatus(204);
  }

  next();
});

app.use(express.json());

app.get("/", tarefaController.obterTarefa);
app.get("/tarefas", tarefaController.listarTarefas);
app.post("/tarefas", tarefaController.criarTarefa);
app.get("/tarefas/:id", async (request, response) => {
  const id = Number(request.params.id);
  const tarefa = await tarefaController.obterTarefaPorId(id);

  if (!tarefa) {
    return response.status(404).json({ mensagem: "Tarefa não encontrada" });
  }

  return response.status(200).json(tarefa);
});
//isso aí em cima ta fazendo o trabalho da controller pq eu sou burro (as vezes)

//atualizar tarefa parcialmente

app.patch("/tarefas/:id", tarefaController.atualizarTarefa);
//nao entendi esse aqui infelizmente
app.delete('/tarefas/:id', tarefaController.remover);
app.patch("/tarefas/:id/concluir", tarefaController.concluirTarefa);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(PORTA, () => {
    console.log(`API disponível em http://localhost:${PORTA}`);
  });
}

export default app;
