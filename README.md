# Biohazard Public Beta `0.4.6.1` — Servidor Minecraft `1.20.1` (Forge `47.4.0`)

Repositorio con la configuración, scripts de `KubeJS` e instalador automático del servidor **Biohazard 0.4.6.1** (modificado).

## Conexión y descarga del pack completo

- **Página web del servidor:** http://209.145.55.183/
- **Descarga directa (482 mods + instalador):** http://209.145.55.183/Biohazard_Cliente.zip
- **IP del servidor:** `209.145.55.183` (puerto `25565`)
- **Versión:** Minecraft `1.20.1` — Forge `47.4.0` (**no** usar OptiFine)
- **Launcher recomendado:** [SKLauncher](https://skmedix.pl/) o Launcher Oficial *(no usar TLauncher porque `WATERMeDIA` lo bloquea)*

## Instalación rápida

1. Descarga `Biohazard_Cliente.zip` desde http://209.145.55.183/ y extráelo en una carpeta.
2. Ejecuta `Biohazard_Cliente/Instalar_Biohazard.bat` (verifica/instala Java 17, Forge `1.20.1-47.4.0`, respalda mods previos y copia todo a `.minecraft`).
3. En **SKLauncher**, crea una instalación con **`Forge 1.20.1 - 47.4.0`**, asigna **`8GB`** en *More Options → Maximum Memory (RAM)* y entra a `209.145.55.183`.

## Qué incluye este repositorio

- `Biohazard_Cliente/Instalar_Biohazard.bat` — Instalador automático para Windows.
- `Biohazard_Cliente/kubejs/server_scripts/starter_kit.js` — Kit inicial (P320 + 5 cargadores `.45 ACP` + 1 mochila *Backpacked* + 3 panes + pico de madera + hacha de piedra).
- `Biohazard_Cliente/kubejs/server_scripts/ammo_loot.js` — Munición *TaCZ* en cofres (`38%` normal / `60%` en zonas profundas y búnkeres).
- `Biohazard_Cliente/config/` — Configuraciones de mods (`norest`, `bloodbath`, `incontrol`, `hordes`, `lootr`, etc.).
