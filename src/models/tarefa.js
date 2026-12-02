// Representa a entidade do domínio: o que é uma tarefa e quais regras
// ela precisa cumprir para existir. A validação fica no construtor, então
// um objeto Tarefa inválido nunca chega a ser criado.
export class Tarefa {
  constructor({
    id,
    titulo,
    descricao = "",
    prioridade = "media",
    concluida = false,
    usuarioId = null,
  }) {
    if (typeof titulo !== "string" || titulo.trim() === "") {
      throw new Error("O campo titulo é obrigatório");
    }

    if (descricao !== null && typeof descricao !== "string") {
      throw new Error("O campo descricao deve ser um texto");
    }

    const prioridades = ["baixa", "media", "alta"];
    if (!prioridades.includes(prioridade)) {
      throw new Error(
        `O campo prioridade deve ser: ${prioridades.join(", ")}`,
      );
    }

    if (typeof concluida !== "boolean") {
      throw new Error("O campo concluida deve ser true ou false");
    }

    if (usuarioId !== null && (!Number.isSafeInteger(usuarioId) || usuarioId < 1)) {
      throw new Error("O campo usuarioId deve ser um inteiro positivo");
    }

    this.id = id;
    this.titulo = titulo.trim();
    this.descricao = descricao;
    this.prioridade = prioridade;
    this.concluida = concluida;
    this.usuarioId = usuarioId;
  }
}
