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
app.get("/tarefas", tarefaController.obterTarefa);
app.get("/tarefas/resumo", tarefaController.resumoTarefas);
app.get("/tarefas/:id", tarefaController.buscarTarefa);
app.post("/tarefas", tarefaController.criarTarefa);
app.patch("/tarefas/:id", tarefaController.atualizarTarefa);
app.delete("/tarefas/:id", tarefaController.excluirTarefa);
app.patch("/tarefas/:id/concluir", tarefaController.concluirTarefa);
app.get("/usuarios/:id", usuarioController.buscarUsuario);
app.post("/usuarios", usuarioController.criarUsuario);
app.get("/usuarios/:id/tarefas", tarefaController.obterTarefasUsuario);
app.patch("/tarefas/:id/usuario", tarefaController.transferirTarefa);
app.delete("/usuarios/:id", usuarioController.excluirUsuario);
app.get("/usuarios/:id/resumo", tarefaController.resumoTarefasUsuario);
app.get("/", tarefaController.obterTarefa);
app.get("/tarefas", tarefaController.listarTarefas);
app.post("/tarefas", tarefaController.cadastrarTarefa);

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(PORTA, () => {
    console.log(`API disponível em http://localhost:${PORTA}`);
  });
}

export default app;
