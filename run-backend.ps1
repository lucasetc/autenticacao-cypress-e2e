# Script PowerShell para Iniciar o Backend

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  Iniciando Backend API" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location backend

Write-Host "Servidor rodando em: http://localhost:3001" -ForegroundColor Green
Write-Host "Pressione Ctrl+C para parar o servidor" -ForegroundColor Yellow
Write-Host ""

npm start
