// Representa a entidade do domínio: o que é uma tarefa e quais regras
// ela precisa cumprir para existir. A validação fica no construtor, então
// um objeto Tarefa inválido nunca chega a ser criado.
export class Tarefa {
  constructor({
    id,
    titulo,
    descricao = null,
    usuarioId,
    prioridade = "media",
    concluida = false,
  }) {
    if (typeof titulo !== "string" || titulo.trim() === "") {
      throw new Error("O campo titulo é obrigatório");
    }

    if (/^\p{Nd}+$/u.test(titulo.trim())) {
      throw new Error("O campo titulo não pode conter somente números");
    }

    const prioridades = ["baixa", "media", "alta"];
    if (!prioridades.includes(prioridade)) {
      throw new Error(
        `O campo prioridade deve ser: ${prioridades.join(", ")}`,
      );
    }

    if (descricao !== null && typeof descricao !== "string") {
      throw new Error("O campo descricao deve ser um texto");
    }
    const descricaoNormalizada = descricao === null ? null : descricao.trim();
    if (descricaoNormalizada !== null && Array.from(descricaoNormalizada).length > 200) {
      throw new Error("O campo descricao deve ter no máximo 200 caracteres");
    }

    this.id = id;
    this.usuarioId = usuarioId;
    this.titulo = titulo.trim();
    this.descricao = descricaoNormalizada || null;
    this.prioridade = prioridade;
    this.concluida = concluida;
  }
}
