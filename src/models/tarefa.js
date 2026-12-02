export class ErroValidacaoTarefa extends Error {}

export function validarTitulo(titulo) {
  if (typeof titulo !== "string" || titulo.trim() === "") {
    throw new ErroValidacaoTarefa("O campo titulo é obrigatório");
  }

  return titulo.trim();
}

export function validarPrioridade(prioridade) {
  const prioridades = ["baixa", "media", "alta"];
  if (!prioridades.includes(prioridade)) {
    throw new ErroValidacaoTarefa(
      `O campo prioridade deve ser: ${prioridades.join(", ")}`,
    );
  }

  return prioridade;
}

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
    this.id = id;
    this.titulo = validarTitulo(titulo);
    this.descricao = descricao;
    this.prioridade = validarPrioridade(prioridade);
    this.concluida = concluida;
  }
}
