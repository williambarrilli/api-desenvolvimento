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

    const tituloNormalizado = titulo.trim();
    if (/^\p{Decimal_Number}+$/u.test(tituloNormalizado)) {
      throw new Error("O campo titulo não pode conter apenas números");
    }

    if (typeof descricao !== "string") {
      throw new Error("O campo descricao deve ser um texto");
    }

    const descricaoNormalizada = descricao.trim();
    if ([...descricaoNormalizada].length > 200) {
      throw new Error("O campo descricao deve ter no máximo 200 caracteres");
    }

    if (prioridade !== null && !["baixa", "media", "alta"].includes(prioridade)) {
      throw new Error("Prioridade inválida");
    }

    if (typeof concluida !== "boolean") {
      throw new Error("O campo concluida deve ser booleano");
    }

    this.id = id;
    this.titulo = tituloNormalizado;
    this.descricao = descricaoNormalizada || null;
    this.prioridade = prioridade;
    this.concluida = concluida;
  }
}
