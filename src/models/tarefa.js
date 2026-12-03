// Representa a entidade do domínio: o que é uma tarefa e quais regras
// ela precisa cumprir para existir. A validação fica no construtor, então
// um objeto Tarefa inválido nunca chega a ser criado.
export class Tarefa {
  constructor({
    id,
    titulo,
    descricao = null,
    prioridade = "media",
    concluida = false,
    usuarioId = null,
  }) {
    if (typeof titulo !== "string" || titulo.trim() === "") {
      throw new Error("O campo titulo é obrigatório");
    }

    const prioridades = ["baixa", "media", "alta"];
    if (!prioridades.includes(prioridade)) {
      throw new Error(
        `O campo prioridade deve ser: ${prioridades.join(", ")}`,
      );
    }

    // A descrição é opcional. Vazia ou só com espaços vira null.
    let descricaoFinal = null;
    if (descricao !== null) {
      if (typeof descricao !== "string") {
        throw new Error("O campo descricao deve ser um texto");
      }

      descricaoFinal = descricao.trim() === "" ? null : descricao.trim();
    }

    if (descricaoFinal !== null && descricaoFinal.length > 200) {
      throw new Error("A descricao deve ter no máximo 200 caracteres");
    }

    if (typeof concluida !== "boolean") {
      throw new Error("O campo concluida deve ser true ou false");
    }

    this.id = id;
    this.titulo = titulo.trim();
    this.descricao = descricaoFinal;
    this.prioridade = prioridade;
    this.concluida = concluida;
    this.usuarioId = usuarioId;
  }
}
