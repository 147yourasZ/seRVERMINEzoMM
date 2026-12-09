// Loot de armas de fuego TaCZ en cofres de estructuras segun el tipo de lugar.
// Cada arma aparece cargada y acompanada de hasta 3 cargadores de su propia municion.

const TIER1_COMMON = [
  { gun: 'tacz:p320', ammo: 'tacz:45acp', mag: 12, mode: 'SEMI', weight: 20 },
  { gun: 'tacz:glock_17', ammo: 'tacz:9mm', mag: 17, mode: 'SEMI', weight: 20 },
  { gun: 'tacz:m1911', ammo: 'tacz:45acp', mag: 7, mode: 'SEMI', weight: 18 },
  { gun: 'tacz:cz75', ammo: 'tacz:9mm', mag: 16, mode: 'AUTO', weight: 15 },
  { gun: 'tacz:db_short', ammo: 'tacz:12g', mag: 2, mode: 'BURST', weight: 10 },
  { gun: 'tacz:db_long', ammo: 'tacz:12g', mag: 2, mode: 'SEMI', weight: 10 },
  { gun: 'tacz:uzi', ammo: 'tacz:9mm', mag: 20, mode: 'AUTO', weight: 7 }
];

const TIER2_MEDIUM = [
  { gun: 'tacz:hk_mp5a5', ammo: 'tacz:9mm', mag: 30, mode: 'AUTO', weight: 18 },
  { gun: 'tacz:ump45', ammo: 'tacz:45acp', mag: 25, mode: 'AUTO', weight: 16 },
  { gun: 'tacz:m870', ammo: 'tacz:12g', mag: 5, mode: 'SEMI', weight: 15 },
  { gun: 'tacz:spas_12', ammo: 'tacz:12g', mag: 5, mode: 'SEMI', weight: 12 },
  { gun: 'tacz:sks_tactical', ammo: 'tacz:762x39', mag: 10, mode: 'SEMI', weight: 14 },
  { gun: 'tacz:ak47', ammo: 'tacz:762x39', mag: 30, mode: 'SEMI', weight: 10 },
  { gun: 'tacz:m16a1', ammo: 'tacz:556x45', mag: 20, mode: 'AUTO', weight: 10 },
  { gun: 'tacz:deagle', ammo: 'tacz:50ae', mag: 7, mode: 'SEMI', weight: 5 }
];

const TIER3_DEEP = [
  { gun: 'tacz:m4a1', ammo: 'tacz:556x45', mag: 30, mode: 'AUTO', weight: 14 },
  { gun: 'tacz:hk416d', ammo: 'tacz:556x45', mag: 30, mode: 'AUTO', weight: 13 },
  { gun: 'tacz:aug', ammo: 'tacz:556x45', mag: 30, mode: 'AUTO', weight: 11 },
  { gun: 'tacz:scar_l', ammo: 'tacz:556x45', mag: 30, mode: 'AUTO', weight: 11 },
  { gun: 'tacz:scar_h', ammo: 'tacz:308', mag: 20, mode: 'SEMI', weight: 9 },
  { gun: 'tacz:vector45', ammo: 'tacz:45acp', mag: 20, mode: 'AUTO', weight: 9 },
  { gun: 'tacz:p90', ammo: 'tacz:57x28', mag: 50, mode: 'AUTO', weight: 8 },
  { gun: 'tacz:aa12', ammo: 'tacz:12g', mag: 8, mode: 'SEMI', weight: 7 },
  { gun: 'tacz:m700', ammo: 'tacz:30_06', mag: 5, mode: 'SEMI', weight: 6 },
  { gun: 'tacz:ai_awp', ammo: 'tacz:338', mag: 5, mode: 'SEMI', weight: 4 },
  { gun: 'tacz:m249', ammo: 'tacz:556x45', mag: 75, mode: 'AUTO', weight: 4 },
  { gun: 'tacz:rpk', ammo: 'tacz:762x39', mag: 40, mode: 'SEMI', weight: 4 }
];

const DEEP_KEYWORDS = [
  'bunker', 'military', 'underground', 'stronghold', 'bastion',
  'ancient_city', 'end_city', 'dungeons_arise', 'vault', 'catacomb',
  'crypt', 'mansion', 'treasure', 'dungeon'
];

const MEDIUM_KEYWORDS = [
  'ruin', 'tower', 'mineshaft', 'outpost', 'pillager',
  'temple', 'shipwreck', 'explorify', 'weaponsmith', 'armorer'
];

ServerEvents.chestLootTables(event => {
  event.modify(/.*/, table => {
    const idStr = String(table.id || '').toLowerCase();
    const isDeep = DEEP_KEYWORDS.some(k => idStr.includes(k));
    const isMedium = !isDeep && MEDIUM_KEYWORDS.some(k => idStr.includes(k));

    const tier = isDeep ? TIER3_DEEP : (isMedium ? TIER2_MEDIUM : TIER1_COMMON);
    const chance = isDeep ? 0.30 : (isMedium ? 0.22 : 0.15);

    table.addPool(pool => {
      pool.rolls = 1;
      pool.randomChance(chance);

      tier.forEach(entry => {
        const ammoCount = Math.min(60, entry.mag * 3);
        const gunNbt = `{GunId:"${entry.gun}",GunCurrentAmmoCount:${entry.mag},GunFireMode:"${entry.mode}",HasBulletInBarrel:1b}`;
        const ammoNbt = `{AmmoId:"${entry.ammo}"}`;

        pool.addEntry({
          type: 'minecraft:group',
          weight: entry.weight,
          children: [
            {
              type: 'minecraft:item',
              name: 'tacz:modern_kinetic_gun',
              functions: [
                { function: 'minecraft:set_nbt', tag: gunNbt }
              ]
            },
            {
              type: 'minecraft:item',
              name: 'tacz:ammo',
              functions: [
                { function: 'minecraft:set_nbt', tag: ammoNbt },
                { function: 'minecraft:set_count', count: ammoCount }
              ]
            }
          ]
        });
      });
    });
  });
});