# Biohazard Public Beta `0.4.6.1` — Servidor Minecraft `1.20.1` (Forge `47.4.0`)

Repositorio completo con los **482 mods**, configuraciones, scripts de `KubeJS`, packs de armas (`TaCZ`), resourcepacks, shaders e instalador automático (`Instalar_Biohazard.bat`) para entrar al servidor **Biohazard 0.4.6.1**.

## Descarga e instalación rápida

Puedes descargar el paquete completo de cualquiera de estas dos formas:
1. **Desde este repositorio:** botón verde **`Code` → `Download ZIP`** (o `git clone https://github.com/147yourasZ/seRVERMINEzoMM.git`).
2. **Descarga directa desde el servidor:** http://209.145.55.183/ (o http://209.145.55.183/Biohazard_Cliente.zip).

### Pasos para jugar
1. Extrae el archivo descargado en cualquier carpeta.
2. Ejecuta **`Biohazard_Cliente\Instalar_Biohazard.bat`** (verifica/instala Java 17, instala Forge `1.20.1-47.4.0`, respalda mods previos y copia todo a `.minecraft`).
3. Abre **[SKLauncher](https://skmedix.pl/)** (o Launcher Oficial), crea una instalación con **`Forge 1.20.1 - 47.4.0`** y asigna **`8GB`** en *More Options → Maximum Memory (RAM)*.
   *(No usar TLauncher porque `WATERMeDIA` lo bloquea, ni instalar OptiFine).*
4. Entra a **Multijugador** y conéctate a: **`209.145.55.183`** (puerto `25565`).

## Contenido principal añadido al pack base
- **Kit de inicio (`starter_kit.js`):** Pistola **P320** + **14 cargadores** (`168` balas `.45 ACP`) + **1 mochila** (*Backpacked*) + **3 panes** + pico de madera + espada de piedra.
- **Armas en cofres (gun_loot.js):** armas *TaCZ* escaladas por nivel de estructura (`15%` superficie, `22%` ruinas/minas/torres, `30%` búnkeres/militar/dungeons), cargadas y con hasta 3 cargadores.
- **Balas en cofres (`ammo_loot.js`):** `65%` en cofres normales / `85%` en búnkeres y zonas profundas (con *Lootr* por jugador) + **15%** de probabilidad de que los zombies suelten poca munición del mismo calibre del arma usada (pistola si se usa granada; sin drops con lanzacohetes).
- **Mods adicionales:** *The Knocker*, *True Darkness*, *BloodBath: World Calamity*, *When Dungeons Arise*, *Explorify*, *Mowzie's Mobs*, *L_Ender's Cataclysm*, *Deeper and Darker*, *Blue Skies* y *ARACHNID 2.0* (solo **Titanoboa** en jungla cada 10 días con probabilidad extrema).
