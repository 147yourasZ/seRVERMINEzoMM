@echo off
setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title Instalador Automatico - Biohazard Public Beta 0.4.6.1

color 0A
echo ============================================================================
echo    INSTALADOR AUTOMATICO - BIOHAZARD PUBLIC BETA 0.4.6.1 (MC 1.20.1)
echo    Servidor: 209.145.55.183:25565
echo ============================================================================
echo.

set "SRC_DIR=%~dp0"
if "%SRC_DIR:~-1%"=="\" set "SRC_DIR=%SRC_DIR:~0,-1%"

:: ---------------------------------------------------------------------------
:: 1. Verificar que la carpeta contenga los archivos del modpack
:: ---------------------------------------------------------------------------
if not exist "%SRC_DIR%\mods" (
    color 0C
    echo [ERROR] No se encontro la carpeta "mods" junto a este archivo .bat.
    echo Asegurate de haber extraido TODO el archivo .zip antes de ejecutarlo.
    echo.
    pause
    exit /b 1
)

:: ---------------------------------------------------------------------------
:: 2. Elegir ruta de .minecraft
:: ---------------------------------------------------------------------------
set "MC_DIR=%APPDATA%\.minecraft"
echo Ruta de Minecraft detectada por defecto:
echo   "%MC_DIR%"
echo.
set /p "CUSTOM_DIR=Presiona ENTER para usar esa ruta, o pega otra carpeta de instancia: "
if not "%CUSTOM_DIR%"=="" (
    set "CUSTOM_DIR=%CUSTOM_DIR:"=%"
    set "MC_DIR=%CUSTOM_DIR%"
)

if not exist "%MC_DIR%" (
    echo.
    echo [INFO] La carpeta "%MC_DIR%" no existe todavia. Se creara automaticamente...
    mkdir "%MC_DIR%"
)

:: ---------------------------------------------------------------------------
:: 3. Verificar o crear launcher_profiles.json (necesario para Forge installer)
:: ---------------------------------------------------------------------------
if not exist "%MC_DIR%\launcher_profiles.json" (
    echo [INFO] Creando launcher_profiles.json inicial...
    >"%MC_DIR%\launcher_profiles.json" echo {"profiles":{}}
)

:: ---------------------------------------------------------------------------
:: 4. Verificar si Forge 1.20.1-47.4.0 ya esta instalado
:: ---------------------------------------------------------------------------
set "FORGE_JSON=%MC_DIR%\versions\1.20.1-forge-47.4.0\1.20.1-forge-47.4.0.json"
if exist "%FORGE_JSON%" (
    echo [OK] Forge 1.20.1-47.4.0 ya esta instalado en tu .minecraft.
    goto :COPY_MODPACK
)

echo.
echo [INFO] Forge 1.20.1-47.4.0 no esta instalado. Se instalara automaticamente...

:: Buscar Java 17 en runtimes de Minecraft, Program Files o PATH
set "JAVA_EXE="

if exist "%MC_DIR%\runtime\java-runtime-gamma\windows\java-runtime-gamma\bin\java.exe" (
    set "JAVA_EXE=%MC_DIR%\runtime\java-runtime-gamma\windows\java-runtime-gamma\bin\java.exe"
)

if not defined JAVA_EXE (
    for /d %%D in ("C:\Program Files\Java\jdk-17*" "C:\Program Files\Java\jre-17*" "C:\Program Files\Eclipse Adoptium\jdk-17*" "C:\Program Files\Eclipse Adoptium\jre-17*" "C:\Program Files\Microsoft\jdk-17*") do (
        if exist "%%~D\bin\java.exe" set "JAVA_EXE=%%~D\bin\java.exe"
    )
)

if not defined JAVA_EXE (
    for /f "delims=" %%J in ('where java 2^>nul') do (
        if not defined JAVA_EXE (
            "%%J" -version 2>&1 | findstr /r "\"17\. \"21\." >nul && set "JAVA_EXE=%%J"
        )
    )
)

if not defined JAVA_EXE (
    echo [INFO] No se detecto Java 17. Descargando Java 17 portable de Adoptium...
    set "JAVA_TMP=%TEMP%\biohazard_java17"
    if not exist "!JAVA_TMP!" mkdir "!JAVA_TMP!"
    curl.exe -L -o "!JAVA_TMP!\jre17.zip" "https://api.adoptium.net/v3/binary/latest/17/ga/windows/x64/jre/hotspot/normal/eclipse?project=jdk"
    if errorlevel 1 (
        color 0C
        echo [ERROR] No se pudo descargar Java 17. Revisa tu conexion a internet.
        pause
        exit /b 1
    )
    echo [INFO] Extrayendo Java 17...
    powershell -NoProfile -Command "Expand-Archive -Path '!JAVA_TMP!\jre17.zip' -DestinationPath '!JAVA_TMP!' -Force"
    for /d %%D in ("!JAVA_TMP!\jdk-17*") do (
        if exist "%%~D\bin\java.exe" set "JAVA_EXE=%%~D\bin\java.exe"
    )
)

if not defined JAVA_EXE (
    color 0C
    echo [ERROR] No se pudo preparar Java 17 para instalar Forge.
    echo Instala Java 17 manualmente desde https://adoptium.net/ y vuelve a ejecutar este archivo.
    pause
    exit /b 1
)

echo [OK] Usando Java: "%JAVA_EXE%"

:: Descargar e instalar Forge 1.20.1-47.4.0
set "FORGE_INST=%TEMP%\forge-1.20.1-47.4.0-installer.jar"
echo [INFO] Descargando instalador oficial de Forge 1.20.1-47.4.0...
curl.exe -sSL -o "%FORGE_INST%" "https://maven.minecraftforge.net/net/minecraftforge/forge/1.20.1-47.4.0/forge-1.20.1-47.4.0-installer.jar"
if errorlevel 1 (
    color 0C
    echo [ERROR] No se pudo descargar Forge 1.20.1-47.4.0. Revisa tu internet.
    pause
    exit /b 1
)

echo [INFO] Instalando Forge 1.20.1-47.4.0 en "%MC_DIR%" (espera ~30-60 seg)...
"%JAVA_EXE%" -jar "%FORGE_INST%" --installClient "%MC_DIR%"
del /q "%FORGE_INST%" >nul 2>&1

if not exist "%FORGE_JSON%" (
    color 0C
    echo [ERROR] La instalacion de Forge no genero "%FORGE_JSON%".
    pause
    exit /b 1
)
echo [OK] Forge 1.20.1-47.4.0 instalado correctamente.

:COPY_MODPACK
:: ---------------------------------------------------------------------------
:: 5. Respaldar mods anteriores (si existen y no son los de Biohazard)
:: ---------------------------------------------------------------------------
echo.
if exist "%MC_DIR%\mods" (
    set "MOD_COUNT=0"
    for %%F in ("%MC_DIR%\mods\*.jar") do set /a MOD_COUNT+=1
    if !MOD_COUNT! GTR 0 (
        if !MOD_COUNT! LSS 400 (
            set "BK_DIR=%MC_DIR%\mods_backup_anterior"
            echo [INFO] Respaldando !MOD_COUNT! mods anteriores en "!BK_DIR!"...
            if not exist "!BK_DIR!" mkdir "!BK_DIR!"
            move /y "%MC_DIR%\mods\*" "!BK_DIR!\" >nul 2>&1
        ) else (
            echo [INFO] Se detectaron !MOD_COUNT! mods existentes en "%MC_DIR%\mods" (se actualizaran/completaran).
            if exist "%MC_DIR%\mods\grising-1.0.0-forge-1.20.1.jar" del /q "%MC_DIR%\mods\grising-1.0.0-forge-1.20.1.jar" >nul 2>&1
        )
    )
)

:: ---------------------------------------------------------------------------
:: 6. Copiar todas las carpetas del modpack a .minecraft
:: ---------------------------------------------------------------------------
echo.
echo [INFO] Copiando mods, configs, scripts, armas (tacz), resourcepacks y shaders...
for %%F in (mods config defaultconfigs kubejs scripts tacz emotes quests_structures resourcepacks shaderpacks) do (
    if exist "%SRC_DIR%\%%F" (
        echo   - Copiando %%F...
        robocopy "%SRC_DIR%\%%F" "%MC_DIR%\%%F" /E /NFL /NDL /NJH /NJS /NC /NS >nul
    )
)

:: ---------------------------------------------------------------------------
:: 7. Verificacion final de archivos
:: ---------------------------------------------------------------------------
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
echo   Mods (.jar)       : !FINAL_MODS! archivos instalados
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
pause
exit /b 0
