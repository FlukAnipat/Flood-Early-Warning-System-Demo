@echo off
title Setup Flood Warning Backend
cls
echo ===================================================
echo   System Setup Assistant
echo ===================================================

cd server
echo.
echo [Step 1] Checking location...
echo Current Dir: %CD%
echo.

echo [Step 2] Installing dependencies (This may take 1-5 minutes)...
echo Please wait... do not close...
call npm install --verbose
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Installation failed!
    echo Please check your internet connection.
    pause
    exit /b
)

echo.
echo [Step 3] Dependencies installed successfully!
echo.
echo [Step 4] Starting Server...
npm run dev

pause
