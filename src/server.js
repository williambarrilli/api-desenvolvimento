import express from "express";
import { fileURLToPath } from "node:url";
import * as tarefaController from "./controllers/tarefaController.js";
import * as usuarioController from "./controllers/usuarioController.js";

const app = express();
const PORTA = Number(process.env.PORT || 3000);

// Permite que o SimuladorRequest.html seja aberto fora deste projeto.
app.use((request, response, next) => {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader(
    "Access-Control-Allow-Methods",
    "GET,POST,PATCH,DELETE,OPTIONS",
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
app.get("/tarefas/resumo", tarefaController.resumirTarefas);
app.get("/tarefas/:id", tarefaController.buscarTarefaPorId);
app.post("/tarefas", tarefaController.cadastrarTarefa);
app.patch("/tarefas/:id", tarefaController.atualizarTarefa);
app.patch("/tarefas/:id/concluir", tarefaController.concluirTarefa);
app.patch("/tarefas/:id/usuario", tarefaController.transferirTarefa);
app.delete("/tarefas/:id", tarefaController.removerTarefa);
app.get("/usuarios/:id", usuarioController.buscarUsuarioPorId);
app.get("/usuarios/:id/tarefas", usuarioController.listarTarefasDoUsuario);
app.get("/usuarios/:id/resumo", usuarioController.resumirTarefasDoUsuario);
app.post("/usuarios", usuarioController.cadastrarUsuario);
app.delete("/usuarios/:id", usuarioController.excluirUsuario);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(PORTA, () => {
    console.log(`API disponível em http://localhost:${PORTA}`);
  });
}

export default app;
