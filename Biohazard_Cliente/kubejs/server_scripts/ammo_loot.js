// Loot de municion TaCZ en cofres de estructuras y al matar zombies:
// - Cofres normales: 65% de probabilidad
// - Lugares internos/reconditos (bunkeres, dungeons, minas, fortalezas, etc.): 85% y calibres mayores
// - Al matar un zombie (por un jugador): 40% de probabilidad de soltar entre 4 y 12 balas

ServerEvents.chestLootTables(event => {
  const DEEP_KEYWORDS = [
    'bunker', 'dungeon', 'mineshaft', 'stronghold', 'bastion',
    'end_city', 'ancient_city', 'underground', 'ruin', 'mansion',
    'treasure', 'vault', 'military', 'dungeons_arise', 'explorify',
    'pillager', 'outpost', 'crypt', 'catacomb', 'temple'
  ];

  const COMMON_AMMO = [
    { id: 'tacz:9mm', min: 10, max: 24, weight: 30 },
    { id: 'tacz:45acp', min: 8, max: 20, weight: 25 },
    { id: 'tacz:12g', min: 6, max: 14, weight: 20 },
    { id: 'tacz:357mag', min: 6, max: 16, weight: 12 },
    { id: 'tacz:556x45', min: 8, max: 18, weight: 8 },
    { id: 'tacz:762x39', min: 8, max: 18, weight: 5 }
  ];

  const DEEP_AMMO = [
    { id: 'tacz:556x45', min: 12, max: 30, weight: 25 },
    { id: 'tacz:762x39', min: 12, max: 28, weight: 22 },
    { id: 'tacz:545x39', min: 12, max: 26, weight: 15 },
    { id: 'tacz:12g', min: 8, max: 18, weight: 12 },
    { id: 'tacz:9mm', min: 14, max: 32, weight: 10 },
    { id: 'tacz:308', min: 6, max: 14, weight: 7 },
    { id: 'tacz:30_06', min: 5, max: 12, weight: 4 },
    { id: 'tacz:50ae', min: 5, max: 12, weight: 3 },
    { id: 'tacz:50bmg', min: 3, max: 8, weight: 2 }
  ];

  event.modify(/.*/, table => {
    const idStr = String(table.id || '');
    const lower = idStr.toLowerCase();
    const isDeep = DEEP_KEYWORDS.some(k => lower.includes(k));
    const chance = isDeep ? 0.85 : 0.65;
    const list = isDeep ? DEEP_AMMO : COMMON_AMMO;

    table.addPool(pool => {
      pool.rolls = 1;
      pool.randomChance(chance);
      list.forEach(entry => {
        pool.addItem(Item.of('tacz:ammo', { AmmoId: entry.id }), entry.weight)
          .count([entry.min, entry.max]);
      });
    });
  });
});

EntityEvents.death(event => {
  const entity = event.entity;
  if (!entity || !event.source) return;

  const attacker = event.source.actual;
  if (!attacker || !attacker.isPlayer()) return;

  const typeId = String(entity.type || '').toLowerCase();
  const isZombie =
    typeId.includes('zombie') ||
    typeId.includes('husk') ||
    typeId.includes('drowned') ||
    typeId.startsWith('undead_revamp2:') ||
    typeId.startsWith('hordes:');

  if (!isZombie) return;
  if (Math.random() > 0.40) return;

  const ZOMBIE_AMMO = [
    { id: 'tacz:45acp', min: 5, max: 12, weight: 30 },
    { id: 'tacz:9mm', min: 6, max: 12, weight: 30 },
    { id: 'tacz:12g', min: 4, max: 8, weight: 15 },
    { id: 'tacz:357mag', min: 4, max: 8, weight: 10 },
    { id: 'tacz:556x45', min: 4, max: 10, weight: 10 },
    { id: 'tacz:762x39', min: 4, max: 10, weight: 5 }
  ];

  let totalWeight = 0;
  ZOMBIE_AMMO.forEach(a => totalWeight += a.weight);
  let roll = Math.random() * totalWeight;
  let picked = ZOMBIE_AMMO[0];
  for (let i = 0; i < ZOMBIE_AMMO.length; i++) {
    roll -= ZOMBIE_AMMO[i].weight;
    if (roll <= 0) {
      picked = ZOMBIE_AMMO[i];
      break;
    }
  }

  const count = picked.min + Math.floor(Math.random() * (picked.max - picked.min + 1));
  entity.block.popItem(Item.of('tacz:ammo', count, { AmmoId: picked.id }));
});