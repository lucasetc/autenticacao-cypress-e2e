# Script PowerShell para Setup Inicial
# Execute este script UMA VEZ para configurar o projeto

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Setup do Projeto de Autenticação" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# 1. Instalar dependências do backend
Write-Host "1. Instalando dependências do backend..." -ForegroundColor Yellow
Set-Location backend
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "   ✓ Backend instalado com sucesso!" -ForegroundColor Green
} else {
    Write-Host "   ✗ Erro ao instalar backend" -ForegroundColor Red
    exit 1
}
Set-Location ..

Write-Host ""

# 2. Instalar Cypress
Write-Host "2. Instalando Cypress..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "   ✓ Cypress instalado com sucesso!" -ForegroundColor Green
} else {
    Write-Host "   ✗ Erro ao instalar Cypress" -ForegroundColor Red
    exit 1
}

Write-Host ""

# 3. Inicializar banco de dados
Write-Host "3. Inicializando banco de dados..." -ForegroundColor Yellow
Set-Location backend
npm run init-db
if ($LASTEXITCODE -eq 0) {
    Write-Host "   ✓ Banco de dados criado com sucesso!" -ForegroundColor Green
} else {
    Write-Host "   ✗ Erro ao criar banco de dados" -ForegroundColor Red
    exit 1
}
Set-Location ..

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Setup concluído com sucesso!" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Credenciais de teste criadas:" -ForegroundColor Yellow
Write-Host "  Email: teste@exemplo.com" -ForegroundColor White
Write-Host "  Senha: senha123" -ForegroundColor White
Write-Host ""
Write-Host "Próximos passos:" -ForegroundColor Yellow
Write-Host "  1. Execute: .\run-backend.ps1" -ForegroundColor White
Write-Host "  2. Execute: .\run-frontend.ps1 (em outro terminal)" -ForegroundColor White
Write-Host "  3. Execute: npm run cypress:open (em outro terminal)" -ForegroundColor White
Write-Host ""
