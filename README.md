# Projeto de Autenticação com Testes E2E Cypress

Este projeto implementa um fluxo completo de autenticação (login) com testes E2E utilizando Cypress, validando a integração entre frontend, backend e banco de dados.

## 📋 Estrutura do Projeto

```
testes-de-software-cypress/
├── backend/
│   ├── server.js          # API REST com endpoint de login
│   ├── initDb.js          # Script para inicializar o banco de dados
│   ├── package.json       # Dependências do backend
│   └── database.db        # Banco de dados SQLite (gerado após init)
├── frontend/
│   ├── login.html         # Página de login
│   └── home.html          # Página home após login
├── cypress/
│   ├── e2e/
│   │   └── auth.cy.js     # Suíte completa de testes E2E
│   └── support/
│       ├── e2e.js         # Configuração do Cypress
│       └── commands.js    # Comandos customizados
├── cypress.config.js      # Configuração do Cypress
├── package.json           # Dependências do Cypress
└── README.md             # Este arquivo
```

## 🚀 Como Executar

### 1. Instalar Dependências

#### Backend
```powershell
cd backend
npm install
```

#### Cypress
```powershell
cd ..
npm install
```

### 2. Inicializar o Banco de Dados

```powershell
cd backend
npm run init-db
```

Este comando cria o banco de dados SQLite e insere um usuário de teste:
- **Email:** teste@exemplo.com
- **Senha:** senha123

### 3. Iniciar o Backend

```powershell
cd backend
npm start
```

O servidor estará rodando em `http://localhost:3001`

### 4. Servir o Frontend

Abra um novo terminal e execute (você pode usar qualquer servidor HTTP):

```powershell
# Opção 1: Usando Python
cd frontend
python -m http.server 8080

# Opção 2: Usando Node.js http-server (precisa instalar: npm install -g http-server)
cd frontend
http-server -p 8080

# Opção 3: Usando PHP
cd frontend
php -S localhost:8080
```

O frontend estará disponível em `http://localhost:8080`

### 5. Executar os Testes Cypress

#### Modo Interativo (recomendado para desenvolvimento)
```powershell
npm run cypress:open
```

#### Modo Headless (para CI/CD)
```powershell
npm run cypress:run
```

#### Modo Headed (ver os testes executando)
```powershell
npm run test:headed
```

## 🧪 Testes Implementados

### 1. Login com Sucesso
- Preenche email e senha válidos
- Clica em "Entrar"
- Verifica redirecionamento para `/home.html`
- Verifica exibição da mensagem "Login efetuado com sucesso!"
- Verifica exibição do email do usuário na página home

### 2. Login com Erro
- Testa credenciais inválidas (email inexistente)
- Testa email válido com senha incorreta
- Verifica mensagem "Credenciais inválidas"
- Verifica que permanece na página de login

### 3. Botão Desabilitado
- Verifica botão desabilitado quando campos vazios
- Verifica botão desabilitado com apenas email preenchido
- Verifica botão desabilitado com apenas senha preenchida
- Verifica botão habilitado com ambos os campos preenchidos
- Verifica botão volta a desabilitar quando campo é esvaziado

### 4. Campos Obrigatórios
- Valida mensagem de erro para email obrigatório
- Valida mensagem de erro para senha obrigatória
- Valida que ambos os campos mostram erros quando vazios
- Valida que erros desaparecem quando campos são preenchidos

### 5. Testes Adicionais
- Impede acesso à página home sem login (redireciona para login)
- Testa funcionalidade de logout
- Verifica que após logout não é possível acessar home

## 🔧 Tecnologias Utilizadas

### Backend
- **Node.js** - Ambiente de execução JavaScript
- **Express** - Framework web para Node.js
- **SQLite3** - Banco de dados relacional leve
- **bcryptjs** - Biblioteca para hash de senhas
- **CORS** - Middleware para habilitar CORS

### Frontend
- **HTML5** - Estrutura das páginas
- **CSS3** - Estilização
- **JavaScript Vanilla** - Lógica da aplicação

### Testes
- **Cypress** - Framework de testes E2E

## 📝 Funcionalidades Implementadas

### Backend (API)
- ✅ Endpoint `POST /login` para autenticação
- ✅ Validação de campos obrigatórios
- ✅ Consulta ao banco de dados SQLite
- ✅ Validação de email e senha com bcrypt
- ✅ Retorno de status HTTP apropriados (200, 400, 401, 500)
- ✅ Mensagens de erro e sucesso descritivas

### Frontend
- ✅ Página de login com campos email e senha
- ✅ Validação de campos obrigatórios no HTML5
- ✅ Botão "Entrar" desabilitado quando campos vazios
- ✅ Mensagens de feedback visuais (sucesso/erro)
- ✅ Redirecionamento após login bem-sucedido
- ✅ Página home protegida (requer autenticação)
- ✅ Exibição de informações do usuário logado
- ✅ Funcionalidade de logout
- ✅ Design responsivo e moderno

## 🎯 Cobertura de Testes

A suíte de testes cobre todos os requisitos solicitados:

1. ✅ **Login com sucesso** - Validação completa do fluxo feliz
2. ✅ **Login com erro** - Múltiplos cenários de falha
3. ✅ **Botão desabilitado** - Todas as combinações de estados
4. ✅ **Campos obrigatórios** - Validações de formulário

Testes adicionais implementados:
- ✅ Proteção de rotas (home page)
- ✅ Funcionalidade de logout
- ✅ Persistência de sessão com localStorage

## 🔍 Como Funciona

### Fluxo de Autenticação

1. **Usuário acessa a página de login**
   - Campos email e senha são exibidos
   - Botão "Entrar" está desabilitado

2. **Usuário preenche os campos**
   - Validação em tempo real habilita o botão
   - Validação HTML5 verifica formato do email

3. **Usuário clica em "Entrar"**
   - Frontend envia requisição POST para `/login`
   - Backend valida credenciais no banco de dados
   - Backend retorna resposta (sucesso ou erro)

4. **Se login bem-sucedido:**
   - Mensagem de sucesso é exibida
   - Dados do usuário são salvos no localStorage
   - Redirecionamento para página home após 1 segundo

5. **Se login falhar:**
   - Mensagem de erro é exibida
   - Usuário permanece na página de login
   - Botão é reabilitado para nova tentativa

### Proteção de Rotas

A página home verifica se existe um usuário logado no localStorage:
- Se não existir, redireciona automaticamente para login
- Se existir, exibe as informações do usuário

## 🐛 Solução de Problemas

### Backend não inicia
- Verifique se a porta 3001 está disponível
- Execute `npm install` no diretório backend

### Frontend não carrega
- Verifique se o servidor HTTP está rodando na porta 8080
- Confirme que está na pasta `frontend` ao iniciar o servidor

### Testes Cypress falham
- Certifique-se de que o backend está rodando
- Certifique-se de que o frontend está sendo servido
- Verifique se o banco de dados foi inicializado
- Execute `npm install` no diretório raiz

### Erro de CORS
- Verifique se o backend está configurado com CORS habilitado
- Confirme que o frontend está acessando a URL correta da API

## 📚 Comandos Úteis

```powershell
# Backend
cd backend
npm install              # Instalar dependências
npm run init-db          # Inicializar banco de dados
npm start                # Iniciar servidor
npm run dev              # Iniciar com nodemon (auto-reload)

# Cypress
npm install              # Instalar Cypress
npm run cypress:open     # Abrir interface do Cypress
npm run cypress:run      # Executar testes no terminal
npm test                 # Atalho para cypress:run
npm run test:headed      # Executar com navegador visível
```

## 📄 Credenciais de Teste

Após executar `npm run init-db` no backend, use estas credenciais:

- **Email:** teste@exemplo.com
- **Senha:** senha123

## 🎓 Conceitos Demonstrados

- ✅ Testes E2E com Cypress
- ✅ API REST com Express
- ✅ Banco de dados SQLite
- ✅ Hash de senhas com bcrypt
- ✅ Validação de formulários
- ✅ Proteção de rotas no frontend
- ✅ Gerenciamento de estado com localStorage
- ✅ Comandos customizados do Cypress
- ✅ Data attributes para seleção de elementos
- ✅ Integração completa frontend-backend-database

---

**Desenvolvido como projeto educacional para demonstrar testes E2E com Cypress** 🚀
