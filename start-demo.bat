@echo off
setlocal enabledelayedexpansion
title Humiint Demo
cd /d "%~dp0"

echo.
echo  ============================================================
echo    Humiint  —  Expert Intelligence Platform  (Demo)
echo  ============================================================
echo.

:: ─── STEP 1: Check for required assets ──────────────────────
set LUCIDE_FILE=%~dp0assets\js\lucide.min.js

if exist "%LUCIDE_FILE%" (
    echo  [OK] Lucide icons  ^(local^)
) else (
    echo  [..] Lucide icons not found. Downloading...
    mkdir "%~dp0assets\js" 2>nul

    :: Try PowerShell (Windows 10+)
    powershell -Command "Invoke-WebRequest -Uri 'https://unpkg.com/lucide@latest/dist/umd/lucide.min.js' -OutFile '%LUCIDE_FILE%' -UseBasicParsing" >nul 2>&1
    if exist "%LUCIDE_FILE%" (
        echo  [OK] Lucide icons downloaded successfully.
    ) else (
        :: Try curl (Windows 10 1803+)
        curl -sSL "https://unpkg.com/lucide@latest/dist/umd/lucide.min.js" -o "%LUCIDE_FILE%" >nul 2>&1
        if exist "%LUCIDE_FILE%" (
            echo  [OK] Lucide icons downloaded via curl.
        ) else (
            echo  [WARN] Could not download Lucide icons.
            echo         Icons may not display. Requires internet on first run.
        )
    )
)

echo  [OK] No install required  ^(pure HTML/CSS/JS^)
echo  [OK] No database required  ^(IndexedDB in browser^)
echo.

:: ─── STEP 2: Find a server ───────────────────────────────────
set PORT=3000
set URL=http://localhost:%PORT%

:: Try Python
python --version >nul 2>&1
if %errorlevel% == 0 (
    echo  [SERVER] Python http.server on %URL%
    echo.
    echo  Demo accounts:
    echo    Expert  ^>  alex@example.com   / demo123
    echo    Client  ^>  aria@acme.com      / demo123
    echo    Admin   ^>  admin@humiint.com  / admin123
    echo.
    echo  Press Ctrl+C to stop.
    echo.
    start "" "%URL%/login.html"
    python -m http.server %PORT%
    goto :end
)

:: Try Python3
python3 --version >nul 2>&1
if %errorlevel% == 0 (
    echo  [SERVER] Python3 http.server on %URL%
    echo.
    echo  Demo accounts:
    echo    Expert  ^>  alex@example.com   / demo123
    echo    Client  ^>  aria@acme.com      / demo123
    echo    Admin   ^>  admin@humiint.com  / admin123
    echo.
    echo  Press Ctrl+C to stop.
    echo.
    start "" "%URL%/login.html"
    python3 -m http.server %PORT%
    goto :end
)

:: Try npx serve (Node.js)
where npx >nul 2>&1
if %errorlevel% == 0 (
    echo  [SERVER] Node.js npx serve on %URL%
    echo.
    echo  Demo accounts:
    echo    Expert  ^>  alex@example.com   / demo123
    echo    Client  ^>  aria@acme.com      / demo123
    echo    Admin   ^>  admin@humiint.com  / admin123
    echo.
    echo  Press Ctrl+C to stop.
    echo.
    start "" "%URL%/login.html"
    npx serve . -p %PORT%
    goto :end
)

:: ─── Nothing found ───────────────────────────────────────────
echo.
echo  [ERROR] No server runtime found.
echo.
echo  Please install one of the following (free):
echo.
echo    Python  (recommended)
echo      https://python.org/downloads
echo      During install: check "Add Python to PATH"
echo.
echo    Node.js
echo      https://nodejs.org
echo.
echo  After installing, double-click start-demo.bat again.
echo.
pause

:end
