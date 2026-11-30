import Database from 'better-sqlite3';

//cria uma conexão com o banco de dados SQLite
const db = new Database('neabi.db');
db.pragma('journal_mode= WAL');

export default db;