@echo off
echo.
echo ================================
echo Iniciando Servidor de Login...
echo ================================
echo.

REM Verificar si Node.js está instalado
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js no está instalado o no está en el PATH
    echo.
    echo Solución: Instala Node.js desde https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Cambiar a la carpeta del proyecto
cd /d "c:\Users\Nanu\Desktop\pagina login"

REM Verificar si estamos en la carpeta correcta
if not exist "server.js" (
    echo [ERROR] No se encontró server.js
    echo Carpeta actual: %cd%
    echo.
    pause
    exit /b 1
)

echo.
echo Verificando dependencias...
echo.

REM Instalar dependencias SIEMPRE (para asegurar que estén correctas)
call npm install --save nodemailer dotenv

echo.
echo Revisando vulnerabilidades...
echo.
call npm audit fix --silent

echo.
echo Iniciando servidor en puerto 3000...
echo.
echo Accede a: http://localhost:3000
echo.
call npm start

pause