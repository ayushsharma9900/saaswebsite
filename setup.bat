@echo off
cls
echo.
echo ╔══════════════════════════════════════════════════════════════════╗
echo ║                                                                  ║
echo ║              FlowMate - Automated Setup Script                  ║
echo ║                                                                  ║
echo ╚══════════════════════════════════════════════════════════════════╝
echo.
echo.

echo 📋 Prerequisites Checklist:
echo ✓ Node.js installed
echo ✓ npm install completed
echo ✓ .env file exists
echo.

echo ══════════════════════════════════════════════════════════════════
echo.
echo 🔑 STEP 1: Get Your Supabase Database URL
echo.
echo    1. Go to https://supabase.com
echo    2. Create a free account (GitHub sign-in recommended)
echo    3. Create new project named "flowmate"
echo    4. Wait 2 minutes for it to initialize
echo    5. Go to Settings ^> Database ^> Connection String ^> URI
echo    6. Copy the connection string
echo    7. Replace [YOUR-PASSWORD] with your actual password
echo.
echo ══════════════════════════════════════════════════════════════════
echo.

set /p DATABASE_URL="📝 Paste your Supabase DATABASE_URL here: "

if "%DATABASE_URL%"=="" (
    echo.
    echo ❌ Error: DATABASE_URL cannot be empty
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ Database URL received!
echo.

echo 🔧 Updating .env file...
echo.

REM Create a temporary PowerShell script to update .env
echo $content = Get-Content .env > update_env.ps1
echo $content = $content -replace '^DATABASE_URL=.*', 'DATABASE_URL="%DATABASE_URL%"' >> update_env.ps1
echo $content ^| Set-Content .env >> update_env.ps1

powershell -ExecutionPolicy Bypass -File update_env.ps1
del update_env.ps1

echo ✅ .env file updated!
echo.

echo ══════════════════════════════════════════════════════════════════
echo.
echo 🗄️  Initializing database...
echo.

call npx prisma db push

if errorlevel 1 (
    echo.
    echo ❌ Database initialization failed!
    echo.
    echo 💡 Common issues:
    echo    - Check your DATABASE_URL is correct
    echo    - Ensure database password has no special characters issues
    echo    - Verify database is accessible
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ Database initialized successfully!
echo.

echo ══════════════════════════════════════════════════════════════════
echo.
echo 🎉 Setup Complete! Starting the application...
echo.
echo    Your app will be available at:
echo    👉 http://localhost:3000
echo.
echo    Press Ctrl+C to stop the server
echo.
echo ══════════════════════════════════════════════════════════════════
echo.

timeout /t 3 /nobreak > nul

echo Starting development server...
echo.

call npm run dev
