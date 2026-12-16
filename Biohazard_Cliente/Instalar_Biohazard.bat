@echo off
setlocal EnableExtensions
title Instalador Automatico - Biohazard Public Beta 0.4.6.1

color 0A
echo ============================================================================
echo    INSTALADOR AUTOMATICO - BIOHAZARD PUBLIC BETA 0.4.6.1 (MC 1.20.1)
echo    Servidor: 209.145.55.183:25565
echo ============================================================================
echo.

set "SRC_DIR=%~dp0"
if "%SRC_DIR:~-1%"=="\" set "SRC_DIR=%SRC_DIR:~0,-1%"

if not exist "%SRC_DIR%\mods" (
    color 0C
    echo [ERROR] No se encontro la carpeta "mods" junto a este archivo .bat.
    echo Asegurate de haber extraido TODO el archivo .zip antes de ejecutarlo.
    echo.
    if not defined BIOHAZARD_NO_PAUSE pause
    exit /b 1
)

set "MC_DIR=%APPDATA%\.minecraft"
echo Ruta de Minecraft detectada por defecto:
echo   "%MC_DIR%"
echo.
set /p "CUSTOM_DIR=Presiona ENTER para usar esa ruta, o pega otra carpeta de instancia: "
if not "%CUSTOM_DIR%"=="" set "MC_DIR=%CUSTOM_DIR:"=%"
if "%MC_DIR:~-1%"=="\" set "MC_DIR=%MC_DIR:~0,-1%"

if not exist "%MC_DIR%" (
    echo.
    echo [INFO] La carpeta "%MC_DIR%" no existe todavia. Se creara automaticamente...
    mkdir "%MC_DIR%"
)

if not exist "%MC_DIR%\launcher_profiles.json" (
    echo [INFO] Creando launcher_profiles.json inicial...
    powershell -NoProfile -Command "[System.IO.File]::WriteAllText('%MC_DIR%\launcher_profiles.json', '{\"profiles\":{}}', (New-Object System.Text.UTF8Encoding $false))"
)

set "FORGE_JSON=%MC_DIR%\versions\1.20.1-forge-47.4.0\1.20.1-forge-47.4.0.json"
if exist "%FORGE_JSON%" goto :FORGE_OK

echo.
echo [INFO] Forge 1.20.1-47.4.0 no esta instalado. Se instalara automaticamente...
set "BIO_MC=%MC_DIR%"
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference = 'Stop';" ^
  "$mc = $env:BIO_MC;" ^
  "$java = $null;" ^
  "$candidates = @(" ^
  "  (Join-Path $mc 'runtime\java-runtime-gamma\windows\java-runtime-gamma\bin\java.exe')" ^
  ");" ^
  "foreach ($root in @('C:\Program Files\Java','C:\Program Files\Eclipse Adoptium','C:\Program Files\Microsoft')) {" ^
  "  if (Test-Path $root) { Get-ChildItem $root -Directory -Filter '*17*' -ErrorAction SilentlyContinue | ForEach-Object { $candidates += (Join-Path $_.FullName 'bin\java.exe') } }" ^
  "}" ^
  "foreach ($c in $candidates) { if (Test-Path -LiteralPath $c) { $java = $c; break } }" ^
  "if (-not $java) {" ^
  "  $w = (Get-Command java -ErrorAction SilentlyContinue);" ^
  "  if ($w) { $v = (& $w.Source -version 2>&1 | Out-String); if ($v -match '\"(17|21)\.') { $java = $w.Source } }" ^
  "}" ^
  "if (-not $java) {" ^
  "  Write-Host '[INFO] No se detecto Java 17. Descargando Java 17 portable de Adoptium...';" ^
  "  $jtmp = Join-Path $env:TEMP 'biohazard_java17';" ^
  "  New-Item -ItemType Directory -Force -Path $jtmp | Out-Null;" ^
  "  $jzip = Join-Path $jtmp 'jre17.zip';" ^
  "  curl.exe -sSL -o $jzip 'https://api.adoptium.net/v3/binary/latest/17/ga/windows/x64/jre/hotspot/normal/eclipse?project=jdk';" ^
  "  Expand-Archive -Path $jzip -DestinationPath $jtmp -Force;" ^
  "  $found = Get-ChildItem $jtmp -Recurse -Filter 'java.exe' | Select-Object -First 1;" ^
  "  if ($found) { $java = $found.FullName }" ^
  "}" ^
  "if (-not $java) { throw 'No se pudo preparar Java 17.' };" ^
  "Write-Host ('[OK] Usando Java: ' + $java);" ^
  "$finst = Join-Path $env:TEMP 'forge-1.20.1-47.4.0-installer.jar';" ^
  "Write-Host '[INFO] Descargando instalador oficial de Forge 1.20.1-47.4.0...';" ^
  "curl.exe -sSL -o $finst 'https://maven.minecraftforge.net/net/minecraftforge/forge/1.20.1-47.4.0/forge-1.20.1-47.4.0-installer.jar';" ^
  "Write-Host ('[INFO] Instalando Forge 1.20.1-47.4.0 en ' + $mc + ' (espera ~30-60 seg)...');" ^
  "& $java -jar $finst --installClient $mc;" ^
  "Remove-Item $finst -Force -ErrorAction SilentlyContinue"

if not exist "%FORGE_JSON%" (
    color 0C
    echo [ERROR] La instalacion de Forge no genero "%FORGE_JSON%".
    if not defined BIOHAZARD_NO_PAUSE pause
    exit /b 1
)
:FORGE_OK
echo [OK] Forge 1.20.1-47.4.0 listo en "%MC_DIR%".

:COPY_MODPACK
set "BIO_SRC=%SRC_DIR%"
set "BIO_MC=%MC_DIR%"

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$ErrorActionPreference = 'Stop';" ^
  "$src = $env:BIO_SRC;" ^
  "$mc = $env:BIO_MC;" ^
  "$modsDir = Join-Path $mc 'mods';" ^
  "if (Test-Path -LiteralPath $modsDir) {" ^
  "  $existing = @(Get-ChildItem -LiteralPath $modsDir -Filter '*.jar' -ErrorAction SilentlyContinue);" ^
  "  if ($existing.Count -gt 0 -and $existing.Count -lt 400) {" ^
  "    $bk = Join-Path $mc 'mods_backup_anterior';" ^
  "    Write-Host ('[INFO] Respaldando ' + $existing.Count + ' mods anteriores en ' + $bk + '...');" ^
  "    if (-not (Test-Path -LiteralPath $bk)) { New-Item -ItemType Directory -Force -Path $bk | Out-Null };" ^
  "    Get-ChildItem -LiteralPath $modsDir | Move-Item -Destination $bk -Force;" ^
  "  } elseif ($existing.Count -ge 400) {" ^
  "    Write-Host ('[INFO] Se detectaron ' + $existing.Count + ' mods existentes en ' + $modsDir + ' (se actualizaran/completaran).');" ^
  "    $oldGrising = Join-Path $modsDir 'grising-1.0.0-forge-1.20.1.jar'; $oldXmFp = Join-Path $modsDir 'Xaeros_Minimap_FP24.2.0_Forge_1.20.jar'; if (Test-Path -LiteralPath $oldXmFp) { Remove-Item -LiteralPath $oldXmFp -Force }; $oldBb = Join-Path $modsDir 'bloodbath-1.20.1-0.23.0.jar'; if (Test-Path -LiteralPath $oldBb) { Remove-Item -LiteralPath $oldBb -Force };" ^
  "    if (Test-Path -LiteralPath $oldGrising) { Remove-Item -LiteralPath $oldGrising -Force };" ^
  "  }" ^
  "}" ^
  "Write-Host ''; Write-Host '[INFO] Copiando mods, configs, scripts, armas (tacz), resourcepacks y shaders...';" ^
  "$folders = @('mods','config','defaultconfigs','kubejs','scripts','tacz','emotes','quests_structures','resourcepacks','shaderpacks');" ^
  "foreach ($f in $folders) {" ^
  "  $s = Join-Path $src $f;" ^
  "  $d = Join-Path $mc $f;" ^
  "  if (Test-Path -LiteralPath $s) {" ^
  "    Write-Host ('  - Copiando ' + $f + '...');" ^
  "    if (-not (Test-Path -LiteralPath $d)) { New-Item -ItemType Directory -Force -Path $d | Out-Null };" ^
  "    & robocopy $s $d /E /NFL /NDL /NJH /NJS /NC /NS | Out-Null;" ^
  "    if ($LASTEXITCODE -ge 8) { Copy-Item -LiteralPath (Join-Path $s '*') -Destination $d -Recurse -Force }" ^
  "  }" ^
  "}" ^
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
  "}"

set "FINAL_MODS=0"
for %%F in ("%MC_DIR%\mods\*.jar") do set /a FINAL_MODS+=1

echo.
echo ============================================================================
echo    VERIFICACION FINAL
echo ============================================================================
echo   Carpeta Minecraft : "%MC_DIR%"
if exist "%FORGE_JSON%" (
    echo   Forge 1.20.1-47.4.0: [OK] Instalado
) else (
    echo   Forge 1.20.1-47.4.0: [FALTA]
)
echo   Mods (.jar)       : %FINAL_MODS% archivos instalados
echo ============================================================================
echo.
echo COMO ENTRAR A JUGAR:
echo   1. Usa SKLauncher (https://skmedix.pl/) o Launcher Oficial.
echo      (NO uses TLauncher porque el mod WATERMeDIA lo bloquea).
echo   2. Crea una instalacion con Forge 1.20.1 - 47.4.0.
echo   3. En "More Options -> Maximum Memory (RAM)" pon 8GB (o 6GB minimo).
echo   4. Inicia el juego -> Multijugador -> Agregar servidor:
echo         IP: 209.145.55.183
echo.
if not def  ined BIOHAZARD_NO_PAUSE pause
exit /b 0