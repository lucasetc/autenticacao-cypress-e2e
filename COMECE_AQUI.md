# 🎯 COMEÇAR AQUI - Guia de Início Rápido

## 📁 Estrutura Criada

```
testes-de-software-cypress/
├── 📄 README.md              ← Documentação completa
├── 📄 GUIA_RAPIDO.md         ← Este guia simplificado
├── 📄 RESUMO_PROJETO.md      ← Resumo técnico detalhado
├── 📄 .gitignore             ← Configuração Git
├── 📄 package.json           ← Dependências Cypress
├── 📄 cypress.config.js      ← Configuração Cypress
│
├── 🔧 setup.ps1              ← Execute PRIMEIRO (setup inicial)
├── 🔧 run-backend.ps1        ← Inicia backend (Terminal 1)
├── 🔧 run-frontend.ps1       ← Inicia frontend (Terminal 2)
├── 🔧 run-tests.ps1          ← Executa testes (Terminal 3)
│
├── backend/                  ← API Node.js + Express + SQLite
│   ├── server.js
│   ├── initDb.js
│   └── package.json
│
├── frontend/                 ← Páginas HTML
│   ├── login.html
│   └── home.html
│
└── cypress/                  ← Testes E2E
    ├── e2e/
    │   └── auth.cy.js       ← 15 testes implementados
    └── support/
        ├── commands.js
        └── e2e.js
```

---

## 🚀 3 Passos para Começar

### ⚡ Passo 1: Setup Inicial (EXECUTAR UMA VEZ)

Abra PowerShell na pasta do projeto e execute:

```powershell
.\setup.ps1
```

Esse script vai:
1. ✅ Instalar dependências do backend
2. ✅ Instalar Cypress
3. ✅ Criar banco de dados
4. ✅ Criar usuário de teste (teste@exemplo.com / senha123)

**⏱️ Tempo estimado:** 2-5 minutos

---

### 🎮 Passo 2: Executar a Aplicação

**Você precisa de 3 terminais PowerShell:**

#### Terminal 1️⃣ - Backend
```powershell
.\run-backend.ps1
```
✅ Servidor rodando em `http://localhost:3001`

#### Terminal 2️⃣ - Frontend
```powershell
.\run-frontend.ps1
```
- Escolha opção 1 (Python) se tiver Python instalado
- Escolha opção 2 (PHP) se tiver PHP instalado
- Escolha opção 3 (Node.js) se preferir

✅ Frontend disponível em `http://localhost:8080`

#### Terminal 3️⃣ - Testes Cypress
```powershell
.\run-tests.ps1
```
- Escolha opção 1 (Interativo) - **Recomendado**
- Escolha opção 2 (Headless) - Rápido
- Escolha opção 3 (Headed) - Ver navegador

---

### 🧪 Passo 3: Ver os Testes em Ação

1. Se escolheu modo interativo:
   - Interface do Cypress abrirá
   - Escolha "E2E Testing"
   - Selecione um navegador
   - Clique em `auth.cy.js`
   - Assista os testes executarem! 🎬

2. Os testes irão:
   - ✅ Testar login com sucesso
   - ✅ Testar login com erro
   - ✅ Testar botão desabilitado/habilitado
   - ✅ Testar campos obrigatórios
   - ✅ Testar proteção de rotas
   - ✅ Testar logout

---

## 🔑 Credenciais de Teste

**Email:** `teste@exemplo.com`  
**Senha:** `senha123`

---

## 🌐 Testar Manualmente no Navegador

1. Abra `http://localhost:8080/login.html`
2. Digite:
   - Email: `teste@exemplo.com`
   - Senha: `senha123`
3. Clique em "Entrar"
4. Você será redirecionado para a página Home ✅

---

## ❓ Problemas Comuns

### "setup.ps1 cannot be loaded"
**Solução:** Execute no PowerShell como Admin:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Backend não inicia
**Causa:** Porta 3001 já está em uso  
**Solução:** 
```powershell
# Ver processos na porta 3001
netstat -ano | findstr :3001

# Matar processo (substitua <PID> pelo número mostrado)
taskkill /PID <PID> /F
```

### Frontend não carrega
**Causa:** Servidor não está rodando  
**Solução:** Verifique se você executou `.\run-frontend.ps1` e escolheu uma opção válida

### Testes falham
**Causa:** Backend ou frontend não está rodando  
**Solução:** 
1. Verifique Terminal 1 (backend rodando)
2. Verifique Terminal 2 (frontend rodando)
3. Execute os testes novamente

---

## 📚 Documentação Disponível

- **README.md** - Documentação técnica completa
- **GUIA_RAPIDO.md** - Guia de comandos e execução
- **RESUMO_PROJETO.md** - Resumo do que foi criado
- **COMECE_AQUI.md** - Este arquivo!

---

## ✅ Checklist de Sucesso

Antes de executar os testes, confirme:

- [ ] Executou `.\setup.ps1` com sucesso
- [ ] Backend está rodando (Terminal 1)
- [ ] Frontend está rodando (Terminal 2)
- [ ] Consegue acessar `http://localhost:3001/health` no navegador
- [ ] Consegue acessar `http://localhost:8080/login.html` no navegador
- [ ] Agora pode executar `.\run-tests.ps1` (Terminal 3)

---

## 🎓 O Que Este Projeto Demonstra

✅ **Backend API REST** com Express e SQLite  
✅ **Autenticação** com hash de senha (bcrypt)  
✅ **Frontend responsivo** com validações  
✅ **15 testes E2E** cobrindo todos os cenários  
✅ **Integração completa** Frontend ↔ Backend ↔ Database  
✅ **Boas práticas** de desenvolvimento e testes  

---

## 🎯 Próximos Passos

1. ✅ Execute o setup inicial
2. ✅ Rode a aplicação (3 terminais)
3. ✅ Execute os testes
4. ✅ Teste manualmente no navegador
5. 📖 Leia o README.md para detalhes técnicos
6. 🔍 Explore o código em `cypress/e2e/auth.cy.js`
7. 🎨 Customize os testes conforme necessário

---

## 📞 Comandos Rápidos de Referência

```powershell
# Setup (uma vez)
.\setup.ps1

# Backend (Terminal 1)
.\run-backend.ps1

# Frontend (Terminal 2)
.\run-frontend.ps1

# Testes (Terminal 3)
.\run-tests.ps1

# Ou manualmente:
npm run cypress:open      # Modo interativo
npm run cypress:run       # Modo headless
npm run test:headed       # Modo headed
```

---

**🎉 Pronto! Agora você tem um projeto completo de autenticação com testes E2E!**

**Dica:** Comece executando `.\setup.ps1` agora mesmo! ⚡

---

*Última atualização: 17 de Novembro de 2025*
