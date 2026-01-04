@echo off
REM Batch script to start Docker services
REM Make sure Docker Desktop is running before executing this script

echo Starting Microservices E-commerce Docker Services...
echo.

REM Check if Docker is running
docker ps >nul 2>&1
if errorlevel 1 (
    echo Docker Desktop is not running!
    echo Please start Docker Desktop and try again.
    pause
    exit /b 1
)

echo Docker is running
echo.
echo Building and starting all services...
echo This may take 5-10 minutes on first run...
echo.

REM Start all services in detached mode
docker-compose up --build -d

if errorlevel 1 (
    echo.
    echo Failed to start services. Check the error messages above.
    pause
    exit /b 1
)

echo.
echo All services started successfully!
echo.
echo Services are running on:
echo   - Frontend:        http://localhost:8080
echo   - API Gateway:     http://localhost:3000
echo   - Product Service: http://localhost:3001
echo   - Order Service:   http://localhost:3002
echo   - Cart Service:    http://localhost:3003
echo   - User Service:    http://localhost:3004
echo   - Admin Service:   http://localhost:3005
echo   - Seller Service:  http://localhost:3006
echo.
echo To view logs: docker-compose logs -f
echo To stop services: docker-compose down
pause

