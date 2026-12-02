-- Banco inicial da API de desenvolvimento.
-- Este arquivo pode ser executado sempre que a API iniciar:
-- CREATE TABLE IF NOT EXISTS não apaga dados existentes.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS tarefas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  descricao TEXT,
  prioridade TEXT CHECK (prioridade IN ('baixa', 'media', 'alta')),
  concluida INTEGER NOT NULL DEFAULT 0 CHECK (concluida IN (0, 1)),
  usuarioId INTEGER REFERENCES usuarios(id)
);

WITH usuarios_iniciais(id, nome, email) AS (
  VALUES (1, 'Ana', 'ana@email.com'), (2, 'Bruno', 'bruno@email.com')
)
INSERT INTO usuarios (id, nome, email)
SELECT id, nome, email
FROM usuarios_iniciais
WHERE NOT EXISTS (SELECT 1 FROM sqlite_sequence WHERE name = 'usuarios');

INSERT OR IGNORE INTO tarefas
  (id, titulo, descricao, prioridade, concluida)
VALUES
  (1, 'Aprender Express', 'Implementar a primeira tarefa da API', 'media', 0),
  (2, 'Estudar SQL', 'Revisar SELECT, INSERT e UPDATE', 'alta', 1),
  (3, 'Migrar o repository', 'Trocar o arquivo JSON pelo SQLite', 'baixa', 0);

UPDATE tarefas
SET usuarioId = 1
WHERE usuarioId IS NULL
  AND EXISTS (SELECT 1 FROM usuarios WHERE id = 1)
  AND (
    (id = 1 AND titulo = 'Aprender Express')
    OR (id = 2 AND titulo = 'Estudar SQL')
  );

UPDATE tarefas
SET usuarioId = 2
WHERE id = 3 AND titulo = 'Migrar o repository' AND usuarioId IS NULL
  AND EXISTS (SELECT 1 FROM usuarios WHERE id = 2);
