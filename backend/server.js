const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Conectar ao banco de dados
const dbPath = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath);

// Endpoint de autenticação
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Validar campos obrigatórios
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'E-mail e senha são obrigatórios'
    });
  }

  // Buscar usuário no banco de dados
  db.get(
    'SELECT * FROM users WHERE email = ?',
    [email],
    (err, user) => {
      if (err) {
        console.error('Erro ao consultar banco de dados:', err);
        return res.status(500).json({
          success: false,
          message: 'Erro interno do servidor'
        });
      }

      // Verificar se o usuário existe
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Credenciais inválidas'
        });
      }

      // Verificar a senha
      const senhaValida = bcrypt.compareSync(password, user.password);
      
      if (!senhaValida) {
        return res.status(401).json({
          success: false,
          message: 'Credenciais inválidas'
        });
      }

      // Login bem-sucedido
      return res.status(200).json({
        success: true,
        message: 'Login efetuado com sucesso!',
        user: {
          id: user.id,
          email: user.email
        }
      });
    }
  );
});

// Endpoint de health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'API está funcionando' });
});

app.listen(PORT, () => {
  console.log(`✓ Servidor rodando na porta ${PORT}`);
  console.log(`✓ Acesse: http://localhost:${PORT}`);
});
