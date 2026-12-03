export class ErroValidacao extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = "ErroValidacao";
  }
}

export class ErroConflito extends Error {
  constructor(mensagem) {
    super(mensagem);
    this.name = "ErroConflito";
  }
}
