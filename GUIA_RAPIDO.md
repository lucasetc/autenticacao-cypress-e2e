# Guia Rápido de Execução

## 🚀 Setup Inicial (Execute uma vez)

### 1. Instalar todas as dependências
```powershell
# Backend
cd backend
npm install
cd ..

# Cypress (raiz do projeto)
npm install
```

### 2. Inicializar o banco de dados
```powershell
cd backend
npm run init-db
```

**Credenciais criadas:**
- Email: `teste@exemplo.com`
- Senha: `senha123`

---

## ▶️ Execução Diária

### Passo 1: Iniciar o Backend (Terminal 1)
```powershell
cd backend
npm start
```
✅ Servidor rodando em `http://localhost:3001`

### Passo 2: Iniciar o Frontend (Terminal 2)

**Opção A - Python (mais comum):**
```powershell
cd frontend
python -m http.server 8080
```

**Opção B - Node.js http-server:**
```powershell
# Instalar globalmente (uma vez):
npm install -g http-server

# Usar:
cd frontend
http-server -p 8080
```

**Opção C - PHP:**
```powershell
cd frontend
php -S localhost:8080
```

✅ Frontend disponível em `http://localhost:8080`

### Passo 3: Executar os Testes Cypress (Terminal 3)

**Modo Interativo (Recomendado):**
```powershell
npm run cypress:open
```
- Interface visual
- Veja os testes em execução
- Ótimo para debug

**Modo Headless (Terminal):**
```powershell
npm run cypress:run
```
- Execução rápida
- Ideal para CI/CD

**Modo Headed (Ver navegador):**
```powershell
npm run test:headed
```
- Vê o navegador executando
- Sem interface do Cypress

---

## 🧪 Testar Manualmente

1. Abra `http://localhost:8080/login.html` no navegador
2. Use as credenciais:
   - Email: `teste@exemplo.com`
   - Senha: `senha123`
3. Clique em "Entrar"
4. Você será redirecionado para a página Home

---

## 📝 Checklist de Execução

Antes de executar os testes, verifique:

- [ ] Backend instalado (`cd backend && npm install`)
- [ ] Cypress instalado (`npm install` na raiz)
- [ ] Banco de dados inicializado (`cd backend && npm run init-db`)
- [ ] Backend rodando na porta 3001
- [ ] Frontend servido na porta 8080
- [ ] Ambos os servidores acessíveis nos navegadores

---

## 🔧 Comandos Úteis

```powershell
# Ver status da porta 3001 (backend)
netstat -ano | findstr :3001

# Ver status da porta 8080 (frontend)
netstat -ano | findstr :8080

# Matar processo na porta (se necessário)
# Encontre o PID com netstat acima, então:
taskkill /PID <número_do_pid> /F

# Reiniciar banco de dados
cd backend
npm run init-db
```

---

## ❌ Problemas Comuns

### Backend não inicia
```
Erro: Porta 3001 já em uso
```
**Solução:** Mate o processo na porta 3001 ou altere a porta no `server.js`

### Frontend não carrega
```
Erro: Cannot GET /login.html
```
**Solução:** Certifique-se de estar servindo a pasta `frontend`, não a raiz

### Testes falham
```
Erro: cy.visit() failed trying to load
```
**Solução:** Verifique se backend e frontend estão rodando

### CORS Error
```
Erro: CORS policy
```
**Solução:** Confirme que o backend tem `cors` habilitado (já configurado)

---

## 📊 Estrutura dos Testes

Os testes cobrem 4 requisitos principais + testes extras:

1. ✅ **Login com sucesso** - Fluxo completo de autenticação
2. ✅ **Login com erro** - Credenciais inválidas
3. ✅ **Botão desabilitado** - Estados do botão de submit
4. ✅ **Campos obrigatórios** - Validações de formulário
5. ✅ **Proteção de rotas** - Acesso à home sem login
6. ✅ **Logout** - Desautenticação

Total: **15 casos de teste** implementados

---

## 🎯 Próximos Passos

Após executar com sucesso:

1. Explore os relatórios do Cypress em `cypress/videos/`
2. Veja os screenshots de falhas em `cypress/screenshots/`
3. Modifique os testes em `cypress/e2e/auth.cy.js`
4. Adicione novos casos de teste conforme necessário

---

**Boa sorte com os testes! 🚀**
