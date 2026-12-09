@echo off
setlocal EnableExtensions
title Instalador de Apariencia de Zombies - Biohazard

color 0A
echo ============================================================================
echo    INSTALADOR DE APARIENCIA DE ZOMBIES - BIOHAZARD (MC 1.20.1 Forge)
echo ============================================================================
echo.

set "SRC_DIR=%~dp0"
if "%SRC_DIR:~-1%"=="\" set "SRC_DIR=%SRC_DIR:~0,-1%"

set "MC_DIR=%APPDATA%\.minecraft"
echo Carpeta de Minecraft detectada por defecto:
echo   "%MC_DIR%"
echo.
set /p "CUSTOM_DIR=Presiona ENTER para usar esa ruta, o pega otra carpeta de instancia: "
if not "%CUSTOM_DIR%"=="" set "MC_DIR=%CUSTOM_DIR:"=%"
if "%MC_DIR:~-1%"=="\" set "MC_DIR=%MC_DIR:~0,-1%"

set "BIO_SRC=%SRC_DIR%"
set "BIO_MC=%MC_DIR%"

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference = 'Stop';" ^
  "$src = $env:BIO_SRC;" ^
  "$mc = $env:BIO_MC;" ^
  "$repo = 'https://github.com/147yourasZ/seRVERMINEzoMM/raw/main/Biohazard_Cliente';" ^
  "Write-Host '';" ^
  "Write-Host ('[1/4] Verificando y creando carpetas en: ' + $mc);" ^
  "foreach ($sub in @('', 'mods', 'resourcepacks', 'config')) {" ^
  "  $dir = if ($sub -eq '') { $mc } else { Join-Path $mc $sub };" ^
  "  if (-not (Test-Path -LiteralPath $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null; Write-Host ('  + Creada: ' + $dir) }" ^
  "}" ^
  "function Install-Item($relFolder, $fileName) {" ^
  "  $localFile = Join-Path (Join-Path $src $relFolder) $fileName;" ^
  "  $destFile = Join-Path (Join-Path $mc $relFolder) $fileName;" ^
  "  if (Test-Path -LiteralPath $localFile) {" ^
  "    Copy-Item -LiteralPath $localFile -Destination $destFile -Force;" ^
  "    Write-Host ('  [OK] Copiado: ' + $fileName);" ^
  "  } else {" ^
  "    $url = $repo + '/' + $relFolder + '/' + [Uri]::EscapeDataString($fileName);" ^
  "    Write-Host ('  [DESCARGA] Descargando ' + $fileName + '...');" ^
  "    curl.exe -sSL -o $destFile $url;" ^
  "    if (Test-Path -LiteralPath $destFile) { Write-Host ('  [OK] Descargado: ' + $fileName) } else { Write-Host ('  [ERROR] No se pudo obtener: ' + $fileName) }" ^
  "  }" ^
  "}" ^
  "Write-Host ''; Write-Host '[2/4] Instalando mods de texturas y modelos (ETF / EMF)...';" ^
  "Install-Item 'mods' 'entity_texture_features_1.20.1-forge-7.1.jar';" ^
  "Install-Item 'mods' 'entity_model_features-3.2.4-1.20.1-forge.jar';" ^
  "Write-Host ''; Write-Host '[3/4] Instalando configuraciones (config)...';" ^
  "Install-Item 'config' 'entity_texture_features.json';" ^
  "Install-Item 'config' 'entity_model_features.json';" ^
  "Write-Host ''; Write-Host '[4/4] Instalando Resource Packs de apariencia de zombies...';" ^
  "$rps = @('TZP_1.20.1_2.7.zip','TZP Mutant 1.20.1-1.3.zip','FreshAnimations_v1.9.2.zip','-1.21.2 Fresh Moves v3.1 (With Animated Eyes).zip','BiohazardCustoms.zip');" ^
  "foreach ($rp in $rps) { Install-Item 'resourcepacks' $rp }" ^
  "Write-Host ''; Write-Host ('[INFO] Activando Resource Packs en ' + (Join-Path $mc 'options.txt') + '...');" ^
  "$opt = Join-Path $mc 'options.txt';" ^
  "$packs = @('vanilla','mod_resources','file/TZP_1.20.1_2.7.zip','file/TZP Mutant 1.20.1-1.3.zip','file/FreshAnimations_v1.9.2.zip','file/-1.21.2 Fresh Moves v3.1 (With Animated Eyes).zip','file/BiohazardCustoms.zip');" ^
  "$json = '[' + (($packs | ForEach-Object { '\"' + $_ + '\"' }) -join ',') + ']';" ^
  "if (Test-Path -LiteralPath $opt) {" ^
  "  $lines = Get-Content -LiteralPath $opt -Encoding UTF8;" ^
  "  $found = $false;" ^
  "  $lines = @($lines | ForEach-Object { if ($_ -match '^resourcePacks:') { $found = $true; 'resourcePacks:' + $json } else { $_ } });" ^
  "  if (-not $found) { $lines += ('resourcePacks:' + $json) };" ^
  "  [System.IO.File]::WriteAllLines($opt, $lines, (New-Object System.Text.UTF8Encoding $false));" ^
  "} else {" ^
  "  [System.IO.File]::WriteAllLines($opt, @('resourcePacks:' + $json, 'incompatibleResourcePacks:[]'), (New-Object System.Text.UTF8Encoding $false));" ^
  "}" ^
  "Write-Host '  [OK] Resource Packs activados en options.txt.'"

echo.
echo ============================================================================
echo    LISTO! Apariencia de zombies instalada y activada en:
echo    "%MC_DIR%"
echo ============================================================================
echo Si tenias Minecraft abierto, reinicialo para ver las nuevas apariencias.
echo.
if not defined BIOHAZARD_NO_PAUSE pause
exit /b 0