@echo off
setlocal
cd /d "%~dp0"
echo ==========================================
echo Instalando dependencias do BACKEND...
echo ==========================================
cd /d "%~dp0backend-doacoes"
if exist package-lock.json (
  call npm ci
) else (
  call npm install
)
if errorlevel 1 (
  echo.
  echo ERRO ao instalar dependencias do backend.
  echo Confira internet, Node.js e npm. Veja a mensagem acima.
  pause
  exit /b 1
)

echo.
echo ==========================================
echo Instalando dependencias do FRONTEND...
echo ==========================================
cd /d "%~dp0frontend-doacoes"
if exist package-lock.json (
  call npm ci
) else (
  call npm install
)
if errorlevel 1 (
  echo.
  echo ERRO ao instalar dependencias do frontend.
  echo Confira internet, Node.js e npm. Veja a mensagem acima.
  pause
  exit /b 1
)
echo.
echo Dependencias instaladas nos dois projetos.
echo Agora abra dois terminais separados para executar BACKEND e FRONTEND.
pause
