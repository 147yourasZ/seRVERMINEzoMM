@echo off
setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title Instalador de Apariencia de Zombies - Biohazard

color 0A
echo ============================================================================
echo    INSTALADOR DE APARIENCIA DE ZOMBIES - BIOHAZARD (MC 1.20.1 Forge)
echo ============================================================================
echo.

set "SRC_DIR=%~dp0"
if "%SRC_DIR:~-1%"=="\" set "SRC_DIR=%SRC_DIR:~0,-1%"
set "REPO_RAW=https://github.com/147yourasZ/seRVERMINEzoMM/raw/main/Biohazard_Cliente"

set "MC_DIR=%APPDATA%\.minecraft"
echo Carpeta de Minecraft detectada por defecto:
echo   "%MC_DIR%"
echo.
set /p "CUSTOM_DIR=Presiona ENTER para usar esa ruta, o pega otra carpeta de instancia: "
if not "%CUSTOM_DIR%"=="" (
    set "CUSTOM_DIR=%CUSTOM_DIR:"=%"
    set "MC_DIR=%CUSTOM_DIR%"
)

:: 1. Crear carpetas necesarias si no existen
echo.
echo [1/4] Verificando y creando carpetas en "%MC_DIR%"...
for %%D in ("" "\mods" "\resourcepacks" "\config") do (
    if not exist "%MC_DIR%%%~D" (
        mkdir "%MC_DIR%%%~D"
        echo   + Creada: "%MC_DIR%%%~D"
    )
)

:: 2. Copiar o descargar mods ETF y EMF
echo.
echo [2/4] Instalando mods de texturas y modelos (ETF / EMF)...
for %%M in (
    "entity_texture_features_1.20.1-forge-7.1.jar"
    "entity_model_features-3.2.4-1.20.1-forge.jar"
) do (
    if exist "%SRC_DIR%\mods\%%~M" (
        copy /y "%SRC_DIR%\mods\%%~M" "%MC_DIR%\mods\%%~M" >nul
        echo   [OK] Copiado: %%~M
    ) else (
        echo   [DESCARGA] Descargando %%~M desde GitHub...
        curl.exe -sSL -o "%MC_DIR%\mods\%%~M" "%REPO_RAW%/mods/%%~M"
        if exist "%MC_DIR%\mods\%%~M" (echo   [OK] Descargado: %%~M) else (echo   [ERROR] No se pudo obtener: %%~M)
    )
)

:: 3. Copiar o descargar configuraciones ETF y EMF
echo.
echo [3/4] Instalando configuraciones (config)...
for %%C in (
    "entity_texture_features.json"
    "entity_model_features.json"
) do (
    if exist "%SRC_DIR%\config\%%~C" (
        copy /y "%SRC_DIR%\config\%%~C" "%MC_DIR%\config\%%~C" >nul
        echo   [OK] Copiado: %%~C
    ) else (
        curl.exe -sSL -o "%MC_DIR%\config\%%~C" "%REPO_RAW%/config/%%~C"
        if exist "%MC_DIR%\config\%%~C" echo   [OK] Descargado: %%~C
    )
)

:: 4. Copiar o descargar Resource Packs de zombies y animaciones
echo.
echo [4/4] Instalando Resource Packs de apariencia de zombies...
call :INSTALL_RP "TZP_1.20.1_2.7.zip" "TZP_1.20.1_2.7.zip"
call :INSTALL_RP "TZP Mutant 1.20.1-1.3.zip" "TZP%%20Mutant%%201.20.1-1.3.zip"
call :INSTALL_RP "FreshAnimations_v1.9.2.zip" "FreshAnimations_v1.9.2.zip"
call :INSTALL_RP "-1.21.2 Fresh Moves v3.1 (With Animated Eyes).zip" "-1.21.2%%20Fresh%%20Moves%%20v3.1%%20(With%%20Animated%%20Eyes).zip"
call :INSTALL_RP "BiohazardCustoms.zip" "BiohazardCustoms.zip"

:: 5. Activar automaticamente los packs en options.txt
echo.
echo [INFO] Activando los Resource Packs en "%MC_DIR%\options.txt"...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$opt = Join-Path '%MC_DIR%' 'options.txt';" ^
  "$packs = @('vanilla','mod_resources','file/TZP_1.20.1_2.7.zip','file/TZP Mutant 1.20.1-1.3.zip','file/FreshAnimations_v1.9.2.zip','file/-1.21.2 Fresh Moves v3.1 (With Animated Eyes).zip','file/BiohazardCustoms.zip');" ^
  "$json = '[' + (($packs | ForEach-Object { '\"' + $_ + '\"' }) -join ',') + ']';" ^
  "if (Test-Path $opt) {" ^
  "  $lines = Get-Content $opt -Encoding UTF8;" ^
  "  $found = $false;" ^
  "  $lines = $lines | ForEach-Object { if ($_ -match '^resourcePacks:') { $found = $true; 'resourcePacks:' + $json } else { $_ } };" ^
  "  if (-not $found) { $lines += ('resourcePacks:' + $json) };" ^
  "  [System.IO.File]::WriteAllLines($opt, $lines, (New-Object System.Text.UTF8Encoding $false));" ^
  "} else {" ^
  "  [System.IO.File]::WriteAllLines($opt, @('resourcePacks:' + $json, 'incompatibleResourcePacks:[]'), (New-Object System.Text.UTF8Encoding $false));" ^
  "}"

echo.
echo ============================================================================
echo    LISTO! Apariencia de zombies instalada y activada en:
echo    "%MC_DIR%"
echo ============================================================================
echo Si tenias Minecraft abierto, reinicialo para ver las nuevas apariencias.
echo.
pause
exit /b 0

:INSTALL_RP
set "RP_FILE=%~1"
set "RP_URL=%~2"
if exist "%SRC_DIR%\resourcepacks\%RP_FILE%" (
    copy /y "%SRC_DIR%\resourcepacks\%RP_FILE%" "%MC_DIR%\resourcepacks\%RP_FILE%" >nul
    echo   [OK] Copiado: %RP_FILE%
) else (
    echo   [DESCARGA] Descargando %RP_FILE% desde GitHub...
    curl.exe -sSL -o "%MC_DIR%\resourcepacks\%RP_FILE%" "%REPO_RAW%/resourcepacks/%RP_URL%"
    if exist "%MC_DIR%\resourcepacks\%RP_FILE%" (echo   [OK] Descargado: %RP_FILE%) else (echo   [ERROR] No se pudo obtener: %RP_FILE%)
)
exit /b 0