CREATE TABLE IF NOT EXISTS tarefas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    descricao TEXT DEFAULT '',
    prioridade TEXT DEFAULT 'media',
    concluida INTEGER DEFAULT 0,
    usuarioId INTEGER
);

INSERT OR IGNORE INTO tarefas
    (id, titulo, descricao, prioridade, concluida, usuarioId)
VALUES
    (1, 'Aprender Express', 'Implementar a primeira tarefa da API', 'media', 0, 1),
    (2, 'Estudar SQL', 'Revisar SELECT, INSERT e UPDATE', 'alta', 1, 1),
    (3, 'Migrar o repository', 'Trocar o arquivo JSON pelo SQLite', 'baixa', 0, 2);