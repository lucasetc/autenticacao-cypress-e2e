const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

const dbPath = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  // Criar tabela de usuários
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Limpar dados existentes
  db.run('DELETE FROM users');

  // Inserir usuário de teste
  const testEmail = 'teste@exemplo.com';
  const testPassword = 'senha123';
  const hashedPassword = bcrypt.hashSync(testPassword, 10);

  db.run(
    'INSERT INTO users (email, password) VALUES (?, ?)',
    [testEmail, hashedPassword],
    function(err) {
      if (err) {
        console.error('Erro ao inserir usuário:', err);
      } else {
        console.log('✓ Banco de dados inicializado com sucesso!');
        console.log('✓ Usuário de teste criado:');
        console.log('  Email: teste@exemplo.com');
        console.log('  Senha: senha123');
      }
    }
  );
});

db.close();
