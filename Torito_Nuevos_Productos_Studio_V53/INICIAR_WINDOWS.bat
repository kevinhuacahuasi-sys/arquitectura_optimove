@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (echo Instala Node.js 22 LTS desde nodejs.org & pause & exit /b 1)
if not exist node_modules (call npm install || (echo Error de instalacion. Comprueba Internet. & pause & exit /b 1))
call npm run dev
pause
