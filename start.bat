@echo off
REM Study Helper - Start Application Script

echo.
echo ========================================
echo   Study Helper - PDF Chat Application
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    pause
    exit /b 1
)

echo Starting backend server...
start cmd /k "cd backend && npm start"

timeout /t 3 /nobreak

echo Starting frontend application...
start cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo Backend will run on: http://localhost:5000
echo Frontend will run on: http://localhost:3000
echo ========================================
echo.
pause
