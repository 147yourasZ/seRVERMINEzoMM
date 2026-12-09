// Loot de municion TaCZ en cofres de estructuras
// - Cofres normales: 38% de probabilidad (35%-40%)
// - Lugares internos/reconditos (bunkeres, dungeons, minas, fortalezas, etc.): 60% y calibres mayores

ServerEvents.chestLootTables(event => {
  const DEEP_KEYWORDS = [
    'bunker', 'dungeon', 'mineshaft', 'stronghold', 'bastion',
    'end_city', 'ancient_city', 'underground', 'ruin', 'mansion',
    'treasure', 'vault', 'military', 'dungeons_arise', 'explorify',
    'pillager', 'outpost', 'crypt', 'catacomb', 'temple'
  ];

  const COMMON_AMMO = [
    { id: 'tacz:9mm', min: 8, max: 20, weight: 30 },
    { id: 'tacz:45acp', min: 6, max: 16, weight: 25 },
    { id: 'tacz:12g', min: 4, max: 12, weight: 20 },
    { id: 'tacz:357mag', min: 6, max: 14, weight: 12 },
    { id: 'tacz:556x45', min: 6, max: 16, weight: 8 },
    { id: 'tacz:762x39', min: 6, max: 16, weight: 5 }
  ];

  const DEEP_AMMO = [
    { id: 'tacz:556x45', min: 10, max: 26, weight: 25 },
    { id: 'tacz:762x39', min: 10, max: 24, weight: 22 },
    { id: 'tacz:545x39', min: 10, max: 24, weight: 15 },
    { id: 'tacz:12g', min: 6, max: 16, weight: 12 },
    { id: 'tacz:9mm', min: 12, max: 28, weight: 10 },
    { id: 'tacz:308', min: 5, max: 12, weight: 7 },
    { id: 'tacz:30_06', min: 4, max: 10, weight: 4 },
    { id: 'tacz:50ae', min: 4, max: 10, weight: 3 },
    { id: 'tacz:50bmg', min: 2, max: 6, weight: 2 }
  ];

  event.modify(/.*/, table => {
    const idStr = String(table.id || '');
    const lower = idStr.toLowerCase();
    const isDeep = DEEP_KEYWORDS.some(k => lower.includes(k));
    const chance = isDeep ? 0.60 : 0.38;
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
