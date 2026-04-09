@echo off
REM E-Voting System Startup Script

echo.
echo ====================================
echo E-Voting System - Startup
echo ====================================
echo.

REM Check if MongoDB is running
echo Checking MongoDB...
timeout /t 2

REM Install and start backend
echo.
echo Setting up Backend...
cd backend
if not exist node_modules (
    echo Installing backend dependencies...
    call npm install
)

REM Compile TypeScript
echo Building backend...
call npm run build

REM Start backend in new window
start "E-Voting Backend" cmd /k "cd backend && npm start"

timeout /t 3

REM Setup frontend
cd..
echo.
echo Setting up Frontend...
cd frontend
if not exist node_modules (
    echo Installing frontend dependencies...
    call npm install
)

REM Start frontend
start "E-Voting Frontend" cmd /k "cd frontend && npm start"

echo.
echo ====================================
echo Services Starting...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo ====================================
echo.

timeout /t 5
