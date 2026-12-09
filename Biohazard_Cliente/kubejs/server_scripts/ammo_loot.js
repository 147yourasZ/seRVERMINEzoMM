// Loot de municion TaCZ en cofres y al matar zombies:
// - Cofres normales: 65% de probabilidad
// - Lugares internos/reconditos (bunkeres, dungeons, minas, fortalezas, etc.): 85% y calibres mayores
// - Al matar un zombie (por un jugador): 15% de probabilidad (entre 10% y 20%)
//   * Con arma TaCZ: suelta poca municion del MISMO calibre del arma usada.
//   * Lanzacohetes (tacz:rpg_rocket): NO suelta municion.
//   * Granada / lanzagranadas (tacz:40mm o explosion de granada): suelta balas de pistola (9mm / 45acp).
//   * Arma cuerpo a cuerpo / otras: suelta pocas balas de pistola (9mm / 45acp).

const GUN_TO_AMMO = {
  "tacz:aa12": "tacz:12g",
  "tacz:ai_awp": "tacz:338",
  "tacz:ak47": "tacz:762x39",
  "tacz:aug": "tacz:556x45",
  "tacz:b93r": "tacz:9mm",
  "tacz:cz75": "tacz:9mm",
  "tacz:db_long": "tacz:12g",
  "tacz:db_short": "tacz:12g",
  "tacz:deagle": "tacz:50ae",
  "tacz:deagle_golden": "tacz:357mag",
  "tacz:fn_evolys": "tacz:308",
  "tacz:fn_fal": "tacz:308",
  "tacz:g36k": "tacz:556x45",
  "tacz:glock_17": "tacz:9mm",
  "tacz:hk416d": "tacz:556x45",
  "tacz:hk_g3": "tacz:308",
  "tacz:hk_mp5a5": "tacz:9mm",
  "tacz:m1014": "tacz:12g",
  "tacz:m107": "tacz:50bmg",
  "tacz:m16a1": "tacz:556x45",
  "tacz:m16a4": "tacz:556x45",
  "tacz:m1911": "tacz:45acp",
  "tacz:m249": "tacz:556x45",
  "tacz:m320": "tacz:40mm",
  "tacz:m4a1": "tacz:556x45",
  "tacz:m700": "tacz:30_06",
  "tacz:m870": "tacz:12g",
  "tacz:m95": "tacz:50bmg",
  "tacz:minigun": "tacz:308",
  "tacz:mk14": "tacz:308",
  "tacz:p320": "tacz:45acp",
  "tacz:p90": "tacz:57x28",
  "tacz:qbz_191": "tacz:58x42",
  "tacz:qbz_95": "tacz:58x42",
  "tacz:rpg7": "tacz:rpg_rocket",
  "tacz:rpk": "tacz:762x39",
  "tacz:scar_h": "tacz:308",
  "tacz:scar_l": "tacz:556x45",
  "tacz:sks_tactical": "tacz:762x39",
  "tacz:spas_12": "tacz:12g",
  "tacz:spr15hb": "tacz:556x45",
  "tacz:springfield1873": "tacz:45_70",
  "tacz:timeless50": "tacz:50ae",
  "tacz:type_81": "tacz:762x39",
  "tacz:ump45": "tacz:45acp",
  "tacz:uzi": "tacz:9mm",
  "tacz:vector45": "tacz:45acp",
  "tacz_default_gun:aa12": "tacz:12g",
  "tacz_default_gun:ai_awp": "tacz:338",
  "tacz_default_gun:ak47": "tacz:762x39",
  "tacz_default_gun:aug": "tacz:556x45",
  "tacz_default_gun:b93r": "tacz:9mm",
  "tacz_default_gun:cz75": "tacz:9mm",
  "tacz_default_gun:db_long": "tacz:12g",
  "tacz_default_gun:db_short": "tacz:12g",
  "tacz_default_gun:deagle": "tacz:50ae",
  "tacz_default_gun:deagle_golden": "tacz:357mag",
  "tacz_default_gun:fn_evolys": "tacz:308",
  "tacz_default_gun:fn_fal": "tacz:308",
  "tacz_default_gun:g36k": "tacz:556x45",
  "tacz_default_gun:glock_17": "tacz:9mm",
  "tacz_default_gun:hk416d": "tacz:556x45",
  "tacz_default_gun:hk_g3": "tacz:308",
  "tacz_default_gun:hk_mp5a5": "tacz:9mm",
  "tacz_default_gun:m1014": "tacz:12g",
  "tacz_default_gun:m107": "tacz:50bmg",
  "tacz_default_gun:m16a1": "tacz:556x45",
  "tacz_default_gun:m16a4": "tacz:556x45",
  "tacz_default_gun:m1911": "tacz:45acp",
  "tacz_default_gun:m249": "tacz:556x45",
  "tacz_default_gun:m320": "tacz:40mm",
  "tacz_default_gun:m4a1": "tacz:556x45",
  "tacz_default_gun:m700": "tacz:30_06",
  "tacz_default_gun:m870": "tacz:12g",
  "tacz_default_gun:m95": "tacz:50bmg",
  "tacz_default_gun:minigun": "tacz:308",
  "tacz_default_gun:mk14": "tacz:308",
  "tacz_default_gun:p320": "tacz:45acp",
  "tacz_default_gun:p90": "tacz:57x28",
  "tacz_default_gun:qbz_191": "tacz:58x42",
  "tacz_default_gun:qbz_95": "tacz:58x42",
  "tacz_default_gun:rpg7": "tacz:rpg_rocket",
  "tacz_default_gun:rpk": "tacz:762x39",
  "tacz_default_gun:scar_h": "tacz:308",
  "tacz_default_gun:scar_l": "tacz:556x45",
  "tacz_default_gun:sks_tactical": "tacz:762x39",
  "tacz_default_gun:spas_12": "tacz:12g",
  "tacz_default_gun:spr15hb": "tacz:556x45",
  "tacz_default_gun:springfield1873": "tacz:45_70",
  "tacz_default_gun:timeless50": "tacz:50ae",
  "tacz_default_gun:type_81": "tacz:762x39",
  "tacz_default_gun:ump45": "tacz:45acp",
  "tacz_default_gun:uzi": "tacz:9mm",
  "tacz_default_gun:vector45": "tacz:45acp"
};

const HEAVY_LOW_COUNT_AMMO = [
  'tacz:12g', 'tacz:308', 'tacz:30_06', 'tacz:338', 'tacz:50ae', 'tacz:50bmg', 'tacz:45_70'
];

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

  // Probabilidad entre 10% y 20% -> 15%
  if (Math.random() > 0.15) return;

  const PISTOL_AMMO = ['tacz:9mm', 'tacz:45acp'];
  const randomPistol = () => PISTOL_AMMO[Math.floor(Math.random() * PISTOL_AMMO.length)];

  const sourceMsg = String(event.source.type().msgId() || '').toLowerCase();
  const immediateId = event.source.immediate ? String(event.source.immediate.type || '').toLowerCase() : '';
  const held = attacker.mainHandItem;
  const heldId = held ? String(held.id || '').toLowerCase() : '';

  let ammoId = null;

  // Si murio por granada / explosion de granada o lanzagranadas: dar balas de pistola
  if (
    immediateId.includes('grenade') ||
    sourceMsg.includes('grenade') ||
    heldId.includes('grenade')
  ) {
    ammoId = randomPistol();
  } else if (held && heldId === 'tacz:modern_kinetic_gun' && held.nbt && held.nbt.contains('GunId')) {
    const gunId = String(held.nbt.getString('GunId'));
    const mapped = GUN_TO_AMMO[gunId];
    if (mapped === 'tacz:rpg_rocket') {
      // Lanzacohetes: NO suelta municion
      return;
    } else if (mapped === 'tacz:40mm') {
      // Lanzagranadas: suelta balas de pistola
      ammoId = randomPistol();
    } else if (mapped) {
      ammoId = mapped;
    } else {
      ammoId = randomPistol();
    }
  } else {
    // Otras armas (cuerpo a cuerpo, etc.): pocas balas de pistola
    ammoId = randomPistol();
  }

  if (!ammoId) return;

  const isHeavy = HEAVY_LOW_COUNT_AMMO.indexOf(ammoId) !== -1;
  const minCount = isHeavy ? 1 : 2;
  const maxCount = isHeavy ? 3 : 5;
  const count = minCount + Math.floor(Math.random() * (maxCount - minCount + 1));

  entity.block.popItem(Item.of('tacz:ammo', count, { AmmoId: ammoId }));
});
