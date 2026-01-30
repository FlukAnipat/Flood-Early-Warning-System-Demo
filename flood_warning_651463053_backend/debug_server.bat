@echo off
title Flood Warning Backend Debug Setup
cls

echo [DEBUG] Setup Backend Server...
cd server

echo [DEBUG] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] npm install failed!
    pause
    exit /b %errorlevel%
)

echo [DEBUG] Starting server...
npm run dev
pause
