import db from '../database/connection.js';

export function initSchema(){ 
db.exec(` 
    CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT null,
        email TEXT UNIQUE NOT null,
        senha_hash TEXT NOT NULL,
        ativo INTEGER NOT NULL DEFAULT 1,
        criado_em TEXT DEFAULT CURRENT_TIMESTAMP,
        perfil TEXT NOT NULL DEFAULT 'usuario' CHECK(perfil IN ('admin', 'usuario'))
    
    );
     `);

}