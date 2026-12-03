// Regras para um usuário existir: precisa de nome e de um email válido.
export class Usuario {
  constructor({ id, nome, email }) {
    if (typeof nome !== "string" || nome.trim() === "") {
      throw new Error("O campo nome é obrigatório");
    }

    if (typeof email !== "string" || email.trim() === "") {
      throw new Error("O campo email é obrigatório");
    }

    // Formato simples: algo@dominio.algo, sem espaços.
    const partes = email.trim().split("@");
    if (
      partes.length !== 2 ||
      partes[0] === "" ||
      email.trim().includes(" ") ||
      !partes[1].includes(".") ||
      partes[1].startsWith(".") ||
      partes[1].endsWith(".")
    ) {
      throw new Error("Informe um email válido");
    }

    this.id = id;
    this.nome = nome.trim();
    this.email = email.trim().toLowerCase();
  }
}
