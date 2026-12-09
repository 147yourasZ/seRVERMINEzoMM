// Reglas exclusivas para ARACHNID 2.0:
// 1. Bloquea TODAS las aranas del mod (solo existe la serpiente Titanoboa).
// 2. Bloquea spawns naturales aleatorios de Titanoboa.
// 3. Cada 10 dias de juego, si hay jugadores en un bioma de jungla (Overworld),
//    evalua una probabilidad extrema del 0.2% (20% de 1%) de aparecer cerca.

const BLOCKED_ARACHNIDS = [
  'arachnid:black_widow',
  'arachnid:cellar_spider',
  'arachnid:giant_spider',
  'arachnid:goliath_birdeater',
  'arachnid:jumping_spider',
  'arachnid:wolf_spider'
];

EntityEvents.spawned(event => {
  const entity = event.entity;
  if (!entity) return;

  const typeId = String(entity.type || '').toLowerCase();
  if (BLOCKED_ARACHNIDS.indexOf(typeId) !== -1) {
    event.cancel();
    return;
  }

  if (typeId === 'arachnid:titanoboa') {
    if (!entity.tags.contains('biohazard_titanoboa_allowed')) {
      event.cancel();
    }
  }
});

let lastTitanoboaCheckTick = 0;

ServerEvents.tick(event => {
  const server = event.server;
  const tickCount = server.tickCount;
  if (tickCount - lastTitanoboaCheckTick < 200) return;
  lastTitanoboaCheckTick = tickCount;

  const overworld = server.overworld();
  if (!overworld) return;

  const currentDay = Math.floor(overworld.dayTime() / 24000);
  if (currentDay <= 0 || currentDay % 10 !== 0) return;

  const pData = server.persistentData;
  const lastDay = pData.getInt('titanoboa_last_checked_day');
  if (lastDay === currentDay) return;
  pData.putInt('titanoboa_last_checked_day', currentDay);

  // Probabilidad extrema: 20% de 1% = 0.002 (0.2%)
  if (Math.random() >= 0.002) return;

  const junglePlayers = [];
  server.players.forEach(player => {
    if (String(player.level.dimension) !== 'minecraft:overworld') return;
    const biomeId = String(player.level.getBiome(player.blockPosition()).unwrapKey().map(k => k.location().toString()).orElse('')).toLowerCase();
    if (biomeId.includes('jungle')) {
      junglePlayers.push(player);
    }
  });

  if (junglePlayers.length === 0) return;

  const target = junglePlayers[Math.floor(Math.random() * junglePlayers.length)];
  const angle = Math.random() * Math.PI * 2;
  const dist = 28 + Math.random() * 14;
  const sx = Math.floor(target.x + Math.cos(angle) * dist);
  const sz = Math.floor(target.z + Math.sin(angle) * dist);
  const sy = overworld.getHeight('motion_blocking_no_leaves', sx, sz);

  const snake = overworld.createEntity('arachnid:titanoboa');
  if (snake) {
    snake.addTag('biohazard_titanoboa_allowed');
    snake.setPosition(sx + 0.5, sy + 1, sz + 0.5);
    snake.spawn();
  }
});