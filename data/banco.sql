CREATE TABLE IF NOT EXISTS tarefas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    descricao TEXT DEFAULT '',
    prioridade TEXT DEFAULT 'media',
    concluida INTEGER DEFAULT 0,
    usuarioID INTEGER
);

INSERT OR IGNORE INTO tarefas
    (id, titulo, descricao, prioridade, concluida)
VALUES
    (1, 'Aprender Express', 'Implementar a primeira tarefa da API', 'media', 0);