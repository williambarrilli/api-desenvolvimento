export class Tarefa {
  constructor(titulo, descricao, prioridade, concluida, usuarioID) {
    this.titulo = titulo.trim();
    this.descricao = descricao || "";
    this.prioridade = prioridade || "media";
    this.concluida = concluida || false;
    this.usuarioID = usuarioID || null;
  }
}