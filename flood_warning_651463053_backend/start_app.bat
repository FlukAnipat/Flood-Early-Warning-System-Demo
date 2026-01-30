@echo off
title Flood Warning System Launcher
cls

echo ===================================================
echo    Flood Warning System - Mock Environment
echo ===================================================
echo.

:: Check and setup Backend
echo [1/2] Checking Backend Server...
cd server
if not exist node_modules (
    echo    - Installing server dependencies...
    call npm install
) else (
    echo    - Dependencies already installed.
)
echo    - Starting Backend Server (Port 5000)...
start "Flood Warning Backend" cmd /k "npm run dev"
cd ..

echo.

:: Check and setup Admin Dashboard
echo [2/2] Checking Admin Dashboard...
cd admin
if not exist node_modules (
    echo    - Installing admin dependencies...
    call npm install
) else (
    echo    - Dependencies already installed.
)
echo    - Starting Admin Dashboard (Port 5173)...
start "Flood Warning Admin Dashboard" cmd /k "npm run dev"
cd ..

echo.
echo ===================================================
echo    System Started Successfully!
echo ===================================================
echo.
echo Backend API:      http://localhost:5000
echo Admin Dashboard:  http://localhost:5173
echo.
echo Please keep the popup command windows open.
echo You can minimize them.
echo.
pause
