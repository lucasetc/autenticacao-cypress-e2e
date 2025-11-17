# Script PowerShell para Executar os Testes Cypress

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Executar Testes Cypress" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "IMPORTANTE: Certifique-se de que:" -ForegroundColor Yellow
Write-Host "  ✓ Backend está rodando (porta 3001)" -ForegroundColor White
Write-Host "  ✓ Frontend está rodando (porta 8080)" -ForegroundColor White
Write-Host ""

Write-Host "Escolha o modo de execução:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Modo Interativo (cypress:open) - Recomendado" -ForegroundColor White
Write-Host "2. Modo Headless (cypress:run) - Terminal" -ForegroundColor White
Write-Host "3. Modo Headed (test:headed) - Ver navegador" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Digite sua escolha (1, 2 ou 3)"

Write-Host ""

switch ($choice) {
    "1" {
        Write-Host "Abrindo Cypress em modo interativo..." -ForegroundColor Green
        Write-Host ""
        npm run cypress:open
    }
    "2" {
        Write-Host "Executando testes em modo headless..." -ForegroundColor Green
        Write-Host ""
        npm run cypress:run
    }
    "3" {
        Write-Host "Executando testes em modo headed..." -ForegroundColor Green
        Write-Host ""
        npm run test:headed
    }
    default {
        Write-Host "Opção inválida! Abrindo modo interativo..." -ForegroundColor Yellow
        Write-Host ""
        npm run cypress:open
    }
}

Write-Host ""
Write-Host "Testes concluídos!" -ForegroundColor Green
Write-Host ""
