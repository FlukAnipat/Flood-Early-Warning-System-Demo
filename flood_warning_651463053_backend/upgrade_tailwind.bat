@echo off
title Upgrade Tailwind CSS v4
cls

echo ===================================================
echo   Upgrading Admin Dashboard to Tailwind CSS v4
echo ===================================================

cd admin
echo.
echo [Step 1] Removing old lockfile and node_modules...
if exist package-lock.json del package-lock.json
if exist node_modules rmdir /s /q node_modules

echo.
echo [Step 2] Installing new dependencies...
echo This will install Tailwind CSS v4 and @tailwindcss/vite
call npm install
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Installation failed!
    pause
    exit /b
)

echo.
echo [Step 3] Cleaning up old config files...
if exist tailwind.config.js del tailwind.config.js
if exist postcss.config.js del postcss.config.js

echo.
echo [SUCCESS] Upgrade complete!
echo You can now run 'start_app.bat' again to start the system.
echo.
pause
