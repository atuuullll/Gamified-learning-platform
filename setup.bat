@echo off
setlocal enabledelayedexpansion

echo.
echo ========================================
echo Gamified Learning Platform - Full Setup
echo ========================================
echo.

REM Check if node and npm are installed
node --version >nul 2>&1
if errorlevel 1 (
    echo Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo [OK] Node.js found: 
node --version

echo [OK] npm found:
npm --version
echo.

REM Setup Backend
echo Setting up Backend...
cd api
if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
)

if not exist ".env" (
    echo Creating .env from .env.sample...
    copy .env.sample .env
    echo [WARNING] Please edit api\.env with your API keys
)

echo [OK] Backend setup complete
cd ..
echo.

REM Setup Frontend
echo Setting up Frontend...
cd web
if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
)

echo [OK] Frontend setup complete
cd ..
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.

echo [NEXT STEPS]
echo.
echo Terminal 1 (Backend):
echo   cd api
echo   npm run dev
echo.
echo Terminal 2 (Frontend):
echo   cd web
echo   npm run dev
echo.
echo Then open:
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:5000
echo.

pause
