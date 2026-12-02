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
  }) {
    if (typeof titulo !== "string" || titulo.trim() === "") {
      throw new Error("O campo titulo é obrigatório");
    }

    const tituloLimpo = titulo.trim();
    if (/^\p{Decimal_Number}+$/u.test(tituloLimpo)) {
      throw new Error("O campo titulo não pode conter apenas números");
    }

    if (typeof descricao !== "string") {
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

    this.id = id;
    this.titulo = tituloLimpo;
    this.descricao = descricao;
    this.prioridade = prioridade;
    this.concluida = concluida;
  }
}
