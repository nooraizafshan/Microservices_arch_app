# PowerShell script to start Docker services
# Make sure Docker Desktop is running before executing this script

Write-Host "Starting Microservices E-commerce Docker Services..." -ForegroundColor Green
Write-Host ""

# Check if Docker is running
try {
    docker ps | Out-Null
    Write-Host "✓ Docker is running" -ForegroundColor Green
} catch {
    Write-Host "✗ Docker Desktop is not running!" -ForegroundColor Red
    Write-Host "Please start Docker Desktop and try again." -ForegroundColor Yellow
    exit 1
}

# Navigate to the project directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptPath

Write-Host "Building and starting all services..." -ForegroundColor Cyan
Write-Host "This may take 5-10 minutes on first run..." -ForegroundColor Yellow
Write-Host ""

# Start all services in detached mode
docker-compose up --build -d

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✓ All services started successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Services are running on:" -ForegroundColor Cyan
    Write-Host "  - Frontend:        http://localhost:8080" -ForegroundColor White
    Write-Host "  - API Gateway:     http://localhost:3000" -ForegroundColor White
    Write-Host "  - Product Service: http://localhost:3001" -ForegroundColor White
    Write-Host "  - Order Service:   http://localhost:3002" -ForegroundColor White
    Write-Host "  - Cart Service:    http://localhost:3003" -ForegroundColor White
    Write-Host "  - User Service:    http://localhost:3004" -ForegroundColor White
    Write-Host "  - Admin Service:   http://localhost:3005" -ForegroundColor White
    Write-Host "  - Seller Service:  http://localhost:3006" -ForegroundColor White
    Write-Host ""
    Write-Host "To view logs: docker-compose logs -f" -ForegroundColor Yellow
    Write-Host "To stop services: docker-compose down" -ForegroundColor Yellow
} else {
    Write-Host ""
    Write-Host "✗ Failed to start services. Check the error messages above." -ForegroundColor Red
}

