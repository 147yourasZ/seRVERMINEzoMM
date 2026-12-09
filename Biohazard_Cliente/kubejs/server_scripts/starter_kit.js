// Kit de supervivencia inicial para cada jugador en el mundo:
// - Pistola P320 (cargada con 12 balas)
// - 14 cargadores adicionales (168 balas .45 ACP)
// - 3 panes, 1 pico de madera, 1 espada de piedra
// - 1 mochila (Backpacked)

PlayerEvents.loggedIn(event => {
  const player = event.player;

  if (!player.stages.has('biohazard_starter_kit_v2')) {
    player.give(Item.of('tacz:modern_kinetic_gun', {
      GunId: 'tacz:p320',
      GunCurrentAmmoCount: 12,
      GunFireMode: 'SEMI',
      HasBulletInBarrel: 1
    }));
    player.give(Item.of('tacz:ammo', 60, { AmmoId: 'tacz:45acp' }));
    player.give(Item.of('tacz:ammo', 60, { AmmoId: 'tacz:45acp' }));
    player.give(Item.of('tacz:ammo', 48, { AmmoId: 'tacz:45acp' }));
    player.give(Item.of('minecraft:bread', 3));
    player.give('minecraft:wooden_pickaxe');
    player.give('minecraft:stone_sword');
    player.stages.add('biohazard_starter_kit_v2');
  }

  if (!player.stages.has('biohazard_backpack_v1')) {
    player.give('backpacked:backpack');
    player.stages.add('biohazard_backpack_v1');
  }
});