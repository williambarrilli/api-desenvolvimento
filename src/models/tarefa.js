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

    if (typeof descricao !== "string") {
      throw new Error("O campo descricao deve ser um texto");
    }

    const descricaoLimpa = descricao.trim();
    if ([...descricaoLimpa].length > 200) {
      throw new Error("O campo descricao deve ter no máximo 200 caracteres");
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
    this.titulo = titulo.trim();
    this.descricao = descricaoLimpa || null;
    this.prioridade = prioridade;
    this.concluida = concluida;
  }
}
