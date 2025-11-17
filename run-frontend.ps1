# Script PowerShell para Iniciar o Frontend

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Iniciando Frontend Server" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location frontend

Write-Host "Escolha o servidor HTTP que deseja usar:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Python (python -m http.server)" -ForegroundColor White
Write-Host "2. PHP (php -S localhost:8080)" -ForegroundColor White
Write-Host "3. Node.js http-server (requer instalação global)" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Digite sua escolha (1, 2 ou 3)"

Write-Host ""

switch ($choice) {
    "1" {
        Write-Host "Iniciando com Python..." -ForegroundColor Green
        Write-Host "Frontend disponível em: http://localhost:8080" -ForegroundColor Green
        Write-Host "Pressione Ctrl+C para parar o servidor" -ForegroundColor Yellow
        Write-Host ""
        python -m http.server 8080
    }
    "2" {
        Write-Host "Iniciando com PHP..." -ForegroundColor Green
        Write-Host "Frontend disponível em: http://localhost:8080" -ForegroundColor Green
        Write-Host "Pressione Ctrl+C para parar o servidor" -ForegroundColor Yellow
        Write-Host ""
        php -S localhost:8080
    }
    "3" {
        Write-Host "Iniciando com http-server..." -ForegroundColor Green
        Write-Host "Frontend disponível em: http://localhost:8080" -ForegroundColor Green
        Write-Host "Pressione Ctrl+C para parar o servidor" -ForegroundColor Yellow
        Write-Host ""
        
        # Verificar se http-server está instalado
        $httpServerInstalled = Get-Command http-server -ErrorAction SilentlyContinue
        
        if ($null -eq $httpServerInstalled) {
            Write-Host "http-server não está instalado!" -ForegroundColor Red
            Write-Host "Instalando http-server globalmente..." -ForegroundColor Yellow
            npm install -g http-server
        }
        
        http-server -p 8080
    }
    default {
        Write-Host "Opção inválida! Usando Python por padrão..." -ForegroundColor Yellow
        Write-Host "Frontend disponível em: http://localhost:8080" -ForegroundColor Green
        Write-Host "Pressione Ctrl+C para parar o servidor" -ForegroundColor Yellow
        Write-Host ""
        python -m http.server 8080
    }
}
