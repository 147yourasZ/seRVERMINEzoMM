// Control de Spore Mod:
// 1. Elimina el efecto de infeccion (spore:mycelium_ef) al recibir dano o morir
//    para que ninguna criatura (zombies, esqueletos, aldeanos, jugadores, etc.)
//    se infecte ni se transforme; pueden atacarse y morir normalmente.
// 2. Cuenta cofres/barriles/Lootr distintos abiertos por los jugadores.
//    Hasta abrir 50 cofres distintos, bloquea spawns naturales extra de Spore
//    (permitiendo las entidades iniciales de estructuras/chunks).

const SPORE_CHEST_GOAL = 50;

EntityEvents.hurt(event => {
  const entity = event.entity;
  if (!entity || !entity.isLiving()) return;
  if (entity.hasEffect('spore:mycelium_ef')) {
    entity.removeEffect('spore:mycelium_ef');
  }
});

EntityEvents.death(event => {
  const entity = event.entity;
  if (!entity || !entity.isLiving()) return;
  if (entity.hasEffect('spore:mycelium_ef')) {
    entity.removeEffect('spore:mycelium_ef');
  }
});

BlockEvents.rightClicked(event => {
  const block = event.block;
  if (!block || !event.player) return;

  const id = String(block.id || '').toLowerCase();
  const isContainer =
    id.includes('chest') ||
    id.includes('barrel') ||
    id.includes('lootr') ||
    id.includes('crate');

  if (!isContainer) return;

  const server = event.server;
  if (!server) return;

  const pData = server.persistentData;
  const current = pData.getInt('spore_chests_opened');
  if (current >= SPORE_CHEST_GOAL) return;

  const posKey = `${String(block.level.dimension)}_${block.x}_${block.y}_${block.z}`;
  let seen = pData.getString('spore_chests_seen_list') || '';
  if (seen.indexOf(posKey + ';') !== -1) return;

  // Limitar tamano de historial en NBT manteniendo registro reciente
  if (seen.length > 4000) {
    seen = seen.slice(seen.length - 2000);
  }
  pData.putString('spore_chests_seen_list', seen + posKey + ';');
  pData.putInt('spore_chests_opened', current + 1);
});

EntityEvents.spawned(event => {
  const entity = event.entity;
  if (!entity) return;

  const typeId = String(entity.type || '').toLowerCase();
  if (!typeId.startsWith('spore:')) return;

  // Nunca permitir que Spore transforme mobs en versiones infectadas basicas por conversion
  // ni que aparezcan scents/evoluciones extra antes de abrir muchos cofres
  const server = entity.server;
  if (!server) return;

  const opened = server.persistentData.getInt('spore_chests_opened');
  if (opened < SPORE_CHEST_GOAL) {
    // Bloquear spawns secundarios/evolutivos y oleadas de Spore antes de la meta de cofres
    if (
      typeId === 'spore:scent' ||
      typeId === 'spore:proto' ||
      typeId === 'spore:reconstructor' ||
      typeId === 'spore:mound'
    ) {
      event.cancel();
    }
  }
});