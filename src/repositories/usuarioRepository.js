// Só o repository sabe onde os usuários ficam guardados: no arquivo
// data/usuarios.json. A logic e o controller não mexem no arquivo.
import fs from "node:fs/promises";
import path from "node:path";

const caminhoArquivo = path.join(process.cwd(), "data", "usuarios.json");

// Lê o arquivo e devolve o array de usuários (vazio se o arquivo não existir).
export async function ler() {
  try {
    const conteudo = await fs.readFile(caminhoArquivo, "utf-8");

    return JSON.parse(conteudo);
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }

    return [];
  }
}

// Grava o array inteiro de volta no arquivo.
export async function salvar(usuarios) {
  const conteudo = `${JSON.stringify(usuarios, null, 2)}\n`;

  await fs.mkdir(path.dirname(caminhoArquivo), { recursive: true });
  await fs.writeFile(caminhoArquivo, conteudo, "utf-8");
  return usuarios;
}

export async function listar() {
  return ler();
}

// Retorna um usuário pelo id ou null quando ele não existe.
export async function buscarPorId(id) {
  const usuarios = await ler();

  return usuarios.find((usuario) => usuario.id === id) ?? null;
}

// Cria o usuário com o próximo id e salva junto com os que já existiam.
export async function criar(usuario) {
  const usuarios = await ler();
  const maiorId = usuarios.reduce((maior, atual) => Math.max(maior, atual.id), 0);

  const novoUsuario = {
    id: maiorId + 1,
    nome: usuario.nome,
    email: usuario.email,
  };

  usuarios.push(novoUsuario);
  await salvar(usuarios);

  return novoUsuario;
}
