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

  const keys = ["abandoned_cabins:chests/abandonedcabinloot", "abandoned_cabins:chests/freshcabinloot", "betterdungeons:skeleton_dungeon/chests/common", "betterdungeons:skeleton_dungeon/chests/middle", "betterdungeons:small_dungeon/chests/loot_piles", "betterdungeons:small_nether_dungeon/chests/common", "betterdungeons:spider_dungeon/chests/egg_room", "betterdungeons:zombie_dungeon/chests/common", "betterdungeons:zombie_dungeon/chests/special", "betterdungeons:zombie_dungeon/chests/tombstone", "betterjungletemples:chests/campsite", "betterjungletemples:chests/treasure", "betteroceanmonuments:chests/upper_side_chamber", "blue_skies:chests/blinding_dungeon/library_chest", "blue_skies:chests/blinding_dungeon/library_chest_key", "blue_skies:chests/blinding_dungeon/prison_chest_everbright", "blue_skies:chests/blinding_dungeon/prison_chest_everdawn", "blue_skies:chests/blinding_dungeon/study_chest", "blue_skies:chests/bunker/common", "blue_skies:chests/bunker/rare", "blue_skies:chests/cave_spawner/chest_everbright", "blue_skies:chests/cave_spawner/chest_everdawn", "blue_skies:chests/gatekeeper_house/book", "blue_skies:chests/gatekeeper_house/mountain", "blue_skies:chests/gatekeeper_house/plains", "blue_skies:chests/gatekeeper_house/snowy", "blue_skies:chests/nature_dungeon/chest", "blue_skies:chests/nature_dungeon/chest_key", "blue_skies:chests/poison_dungeon/chest", "blue_skies:chests/poison_dungeon/chest_key", "blue_skies:chests/village/brightlands", "blue_skies:chests/village/calming_skies", "blue_skies:chests/village/crystal_dunes", "blue_skies:chests/village/profession/everbright/armorer", "blue_skies:chests/village/profession/everbright/butcher", "blue_skies:chests/village/profession/everbright/cartographer", "blue_skies:chests/village/profession/everbright/farm", "blue_skies:chests/village/profession/everbright/fisher", "blue_skies:chests/village/profession/everbright/fletcher", "blue_skies:chests/village/profession/everbright/library", "blue_skies:chests/village/profession/everbright/mason", "blue_skies:chests/village/profession/everbright/nightwatcher", "blue_skies:chests/village/profession/everbright/shepherd", "blue_skies:chests/village/profession/everbright/shoveler", "blue_skies:chests/village/profession/everbright/stargazer", "blue_skies:chests/village/profession/everbright/tannery", "blue_skies:chests/village/profession/everbright/temple", "blue_skies:chests/village/profession/everbright/toolsmith", "blue_skies:chests/village/profession/everbright/weaponsmith", "blue_skies:chests/village/profession/everbright/wrangler", "blue_skies:chests/village/profession/everdawn/armorer", "blue_skies:chests/village/profession/everdawn/butcher", "blue_skies:chests/village/profession/everdawn/cartographer", "blue_skies:chests/village/profession/everdawn/farm", "blue_skies:chests/village/profession/everdawn/fisher", "blue_skies:chests/village/profession/everdawn/fletcher", "blue_skies:chests/village/profession/everdawn/library", "blue_skies:chests/village/profession/everdawn/mason", "blue_skies:chests/village/profession/everdawn/nightwatcher", "blue_skies:chests/village/profession/everdawn/shepherd", "blue_skies:chests/village/profession/everdawn/shoveler", "blue_skies:chests/village/profession/everdawn/stargazer", "blue_skies:chests/village/profession/everdawn/tannery", "blue_skies:chests/village/profession/everdawn/temple", "blue_skies:chests/village/profession/everdawn/toolsmith", "blue_skies:chests/village/profession/everdawn/weaponsmith", "blue_skies:chests/village/profession/everdawn/wrangler", "blue_skies:chests/village/shaded_woodlands", "blue_skies:chests/village/slushlands", "blue_skies:chests/village/sunset_maple_forest", "bunker_down:chests/bunker_chest_1", "bunker_down:chests/farm_bunker_chest", "bunker_down:chests/portal_bunker_chest", "bunker_down:chests/redstone_bunker_chest", "cataclysm:chests/abandoned", "cataclysm:chests/abandoned_treasure", "cataclysm:chests/acropolis_treasure", "cataclysm:chests/amethyst_nest_chest", "cataclysm:chests/desert_treasure", "cataclysm:chests/frosted_prison_treasure", "chalk:chests/abandoned_mineshaft_chalk_loot", "chalk:chests/desert_pyramid_chalk_loot", "chalk:chests/simple_dungeon_chalk_loot", "chalk:chests/village_chalk_loot", "deeperdarker:chests/ancient_temple_apex", "deeperdarker:chests/ancient_temple_basement", "deeperdarker:chests/ancient_temple_fountain", "deeperdarker:chests/ancient_temple_secret", "deeperdarker:chests/ancient_temple_storage", "deeperdarker:chests/crystallized_amber", "dungeons_arise:chests/abandoned_temple/abandoned_temple_entrance", "dungeons_arise:chests/abandoned_temple/abandoned_temple_map", "dungeons_arise:chests/abandoned_temple/abandoned_temple_top", "dungeons_arise:chests/aviary/aviary_barrels", "dungeons_arise:chests/aviary/aviary_normal", "dungeons_arise:chests/aviary/aviary_treasure", "dungeons_arise:chests/bandit_towers/bandit_towers_barrels", "dungeons_arise:chests/bandit_towers/bandit_towers_gardens", "dungeons_arise:chests/bandit_towers/bandit_towers_normal", "dungeons_arise:chests/bandit_towers/bandit_towers_rooms", "dungeons_arise:chests/bandit_towers/bandit_towers_supply", "dungeons_arise:chests/bandit_towers/bandit_towers_treasure", "dungeons_arise:chests/bandit_village/bandit_village_barrels", "dungeons_arise:chests/bandit_village/bandit_village_normal", "dungeons_arise:chests/bandit_village/bandit_village_supply", "dungeons_arise:chests/bandit_village/bandit_village_tents", "dungeons_arise:chests/bathhouse/bathhouse_barrels", "dungeons_arise:chests/bathhouse/bathhouse_normal", "dungeons_arise:chests/ceryneian_hind/ceryneian_hind_treasure", "dungeons_arise:chests/foundry/foundry_chains", "dungeons_arise:chests/foundry/foundry_lava_pit", "dungeons_arise:chests/foundry/foundry_normal", "dungeons_arise:chests/foundry/foundry_passage_exterior", "dungeons_arise:chests/foundry/foundry_passage_normal", "dungeons_arise:chests/foundry/foundry_treasure", "dungeons_arise:chests/giant_mushroom/red_giant_mushroom", "dungeons_arise:chests/giant_mushroom/twin_giant_mushroom", "dungeons_arise:chests/greenwood_pub/greenwood_pub_barrels_hallways", "dungeons_arise:chests/greenwood_pub/greenwood_pub_barrels_normal", "dungeons_arise:chests/greenwood_pub/greenwood_pub_normal", "dungeons_arise:chests/heavenly_challenger/heavenly_challenger_normal", "dungeons_arise:chests/heavenly_challenger/heavenly_challenger_supply", "dungeons_arise:chests/heavenly_challenger/heavenly_challenger_theater", "dungeons_arise:chests/heavenly_challenger/heavenly_challenger_treasure", "dungeons_arise:chests/heavenly_conqueror/heavenly_conqueror_barrels", "dungeons_arise:chests/heavenly_conqueror/heavenly_conqueror_normal", "dungeons_arise:chests/heavenly_conqueror/heavenly_conqueror_treasure", "dungeons_arise:chests/heavenly_rider/heavenly_rider_barrels", "dungeons_arise:chests/heavenly_rider/heavenly_rider_normal", "dungeons_arise:chests/heavenly_rider/heavenly_rider_treasure", "dungeons_arise:chests/illager_campsite/illager_campsite_map", "dungeons_arise:chests/illager_campsite/illager_campsite_supply", "dungeons_arise:chests/illager_campsite/illager_campsite_tent", "dungeons_arise:chests/illager_corsair/illager_corsair_barrels", "dungeons_arise:chests/illager_corsair/illager_corsair_supply", "dungeons_arise:chests/illager_corsair/illager_corsair_treasure", "dungeons_arise:chests/illager_fort/illager_fort_barrels", "dungeons_arise:chests/illager_fort/illager_fort_normal", "dungeons_arise:chests/illager_fort/illager_fort_treasure", "dungeons_arise:chests/illager_galley/illager_galley_barrels", "dungeons_arise:chests/illager_galley/illager_galley_supply", "dungeons_arise:chests/illager_galley/illager_galley_treasure", "dungeons_arise:chests/illager_windmill/illager_windmill_barrels", "dungeons_arise:chests/illager_windmill/illager_windmill_treasure", "dungeons_arise:chests/infested_temple/infested_temple_room_bookshelf", "dungeons_arise:chests/infested_temple/infested_temple_room_forge", "dungeons_arise:chests/infested_temple/infested_temple_room_garden", "dungeons_arise:chests/infested_temple/infested_temple_room_normal", "dungeons_arise:chests/infested_temple/infested_temple_room_supply", "dungeons_arise:chests/infested_temple/infested_temple_room_table", "dungeons_arise:chests/infested_temple/infested_temple_top_treasure", "dungeons_arise:chests/jungle_tree_house/jungle_tree_house_barrels", "dungeons_arise:chests/jungle_tree_house/jungle_tree_house_normal", "dungeons_arise:chests/jungle_tree_house/jungle_tree_house_treasure", "dungeons_arise:chests/keep_kayra/keep_kayra_garden_normal", "dungeons_arise:chests/keep_kayra/keep_kayra_garden_treasure", "dungeons_arise:chests/keep_kayra/keep_kayra_library_normal", "dungeons_arise:chests/keep_kayra/keep_kayra_library_treasure", "dungeons_arise:chests/keep_kayra/keep_kayra_normal", "dungeons_arise:chests/keep_kayra/keep_kayra_treasure", "dungeons_arise:chests/lighthouse/lighthouse_top", "dungeons_arise:chests/mechanical_nest/mechanical_nest_equipment", "dungeons_arise:chests/mechanical_nest/mechanical_nest_normal", "dungeons_arise:chests/mechanical_nest/mechanical_nest_supply", "dungeons_arise:chests/mechanical_nest/mechanical_nest_treasure", "dungeons_arise:chests/merchant_campsite/merchant_campsite_map", "dungeons_arise:chests/merchant_campsite/merchant_campsite_supply", "dungeons_arise:chests/merchant_campsite/merchant_campsite_tent", "dungeons_arise:chests/mines_treasure_big", "dungeons_arise:chests/mines_treasure_medium", "dungeons_arise:chests/mines_treasure_small", "dungeons_arise:chests/mining_system/mining_system_barrels", "dungeons_arise:chests/mining_system/mining_system_treasure", "dungeons_arise:chests/monastery/monastery_barrels", "dungeons_arise:chests/monastery/monastery_bridges", "dungeons_arise:chests/monastery/monastery_map", "dungeons_arise:chests/mushroom_house/mushroom_house_barrels", "dungeons_arise:chests/mushroom_house/mushroom_house_normal", "dungeons_arise:chests/mushroom_house/mushroom_house_treasure", "dungeons_arise:chests/mushroom_mines/mushroom_mines_barrels", "dungeons_arise:chests/mushroom_mines/mushroom_mines_ores", "dungeons_arise:chests/mushroom_mines/mushroom_mines_tools", "dungeons_arise:chests/mushroom_mines/mushroom_mines_treasure", "dungeons_arise:chests/mushroom_village/mushroom_village_barrels", "dungeons_arise:chests/mushroom_village/mushroom_village_treasure", "dungeons_arise:chests/plague_asylum/plague_asylum_barrels", "dungeons_arise:chests/plague_asylum/plague_asylum_cells", "dungeons_arise:chests/plague_asylum/plague_asylum_normal", "dungeons_arise:chests/plague_asylum/plague_asylum_potions", "dungeons_arise:chests/plague_asylum/plague_asylum_storage", "dungeons_arise:chests/plague_asylum/plague_asylum_treasure", "dungeons_arise:chests/scorched_mines/scorched_mines_barrels", "dungeons_arise:chests/scorched_mines/scorched_mines_housing", "dungeons_arise:chests/scorched_mines/scorched_mines_hub", "dungeons_arise:chests/scorched_mines/scorched_mines_normal", "dungeons_arise:chests/scorched_mines/scorched_mines_treasure", "dungeons_arise:chests/shiraz_palace/shiraz_palace_elite", "dungeons_arise:chests/shiraz_palace/shiraz_palace_gardens", "dungeons_arise:chests/shiraz_palace/shiraz_palace_library", "dungeons_arise:chests/shiraz_palace/shiraz_palace_normal", "dungeons_arise:chests/shiraz_palace/shiraz_palace_rooms", "dungeons_arise:chests/shiraz_palace/shiraz_palace_supply", "dungeons_arise:chests/shiraz_palace/shiraz_palace_towers", "dungeons_arise:chests/shiraz_palace/shiraz_palace_treasure", "dungeons_arise:chests/small_blimp/small_blimp_coal_storage", "dungeons_arise:chests/small_blimp/small_blimp_redstone_chamber", "dungeons_arise:chests/small_blimp/small_blimp_treasure", "dungeons_arise:chests/small_prairie_house/small_prairie_house_barrels", "dungeons_arise:chests/small_prairie_house/small_prairie_house_normal", "dungeons_arise:chests/small_prairie_house/small_prairie_house_ruined", "dungeons_arise:chests/thornborn_towers/thornborn_towers_barrels", "dungeons_arise:chests/thornborn_towers/thornborn_towers_rooms", "dungeons_arise:chests/thornborn_towers/thornborn_towers_top_rooms", "dungeons_arise:chests/thornborn_towers/thornborn_towers_top_treasure", "dungeons_arise:chests/typhon/typhon_treasure", "dungeons_arise:chests/undead_pirate_ship/undead_pirate_ship_barrels", "dungeons_arise:chests/undead_pirate_ship/undead_pirate_ship_enchants", "dungeons_arise:chests/undead_pirate_ship/undead_pirate_ship_supply", "dungeons_arise:chests/undead_pirate_ship/undead_pirate_ship_treasure", "dustrial_decor:chests/dungeon", "dyairdrop:chests/largeairdrop1", "dyairdrop:chests/largeairdrop2", "dyairdrop:chests/largeairdrop3", "dyairdrop:chests/largeairdrop4", "dyairdrop:chests/largeairdrop5", "dyairdrop:chests/medicalairdrop1", "dyairdrop:chests/medicalairdrop2", "dyairdrop:chests/medicalairdrop3", "dyairdrop:chests/medicalairdrop4", "dyairdrop:chests/medicalairdrop5", "dyairdrop:chests/smallairdrop1", "dyairdrop:chests/smallairdrop2", "dyairdrop:chests/smallairdrop3", "dyairdrop:chests/smallairdrop4", "dyairdrop:chests/smallairdrop5", "dyairdrop:chests/weaponairdrop1", "dyairdrop:chests/weaponairdrop2", "dyairdrop:chests/weaponairdrop3", "dyairdrop:chests/weaponairdrop4", "dyairdrop:chests/weaponairdrop5", "explorify:chest/dark_forest_settlement", "explorify:chest/mausoleum_pot", "explorify:chest/supply_cache", "farmersdelight:chests/fd_abandoned_mineshaft", "farmersdelight:chests/fd_bastion_hoglin_stable", "farmersdelight:chests/fd_bastion_treasure", "farmersdelight:chests/fd_end_city_treasure", "farmersdelight:chests/fd_pillager_outpost", "farmersdelight:chests/fd_ruined_portal", "farmersdelight:chests/fd_shipwreck_supply", "farmersdelight:chests/fd_simple_dungeon", "farmersdelight:chests/fd_village_butcher", "farmersdelight:chests/fd_village_desert_house", "farmersdelight:chests/fd_village_plains_house", "farmersdelight:chests/fd_village_savanna_house", "farmersdelight:chests/fd_village_snowy_house", "farmersdelight:chests/fd_village_taiga_house", "forsaken:treasure/cartographer", "forsaken:treasure/kanji", "forsaken:treasure/pottery", "hunters_return:chests/illager_woodhut", "hunters_return:chests/illager_woodhut_arrow", "hunters_return:chests/illager_woodhut_barrel", "immersive_weathering:injects/buried_treasure", "immersive_weathering:injects/shipwreck_supply", "immersive_weathering:injects/shipwreck_treasure", "jeffs_cursed_walking_structures:chests/ammo_chest", "jeffs_cursed_walking_structures:chests/ammo_tacz", "jeffs_cursed_walking_structures:chests/ammo_tacz_2", "jeffs_cursed_walking_structures:chests/gear_chest", "jeffs_cursed_walking_structures:chests/gun_2", "jeffs_cursed_walking_structures:chests/guntreasure", "jeffs_cursed_walking_structures:chests/resource_chest", "jeffs_cursed_walking_structures:chests/strange_chest", "jeffs_cursed_walking_structures:chests/supplychest", "keerdm_zombie_essentials:chests/abandoned_car_advanced_tacz", "keerdm_zombie_essentials:chests/abandoned_car_advanced_vics", "keerdm_zombie_essentials:chests/abandoned_car_basic_tacz", "keerdm_zombie_essentials:chests/abandoned_car_basic_vics", "keerdm_zombie_essentials:chests/abandoned_car_emergency_tacz", "keerdm_zombie_essentials:chests/abandoned_car_emergency_vics", "keerdm_zombie_essentials:chests/apartment_bathroom_vics", "keerdm_zombie_essentials:chests/tacz_ammochest", "keerdm_zombie_essentials:chests/tacz_gunchest", "keerdm_zombie_essentials:chests/vics_point_blank_ammochest", "keerdm_zombie_essentials:chests/vics_point_blank_gunchest", "library_of_exile:chests/tier_1_dungeon", "library_of_exile:chests/tier_2_dungeon", "library_of_exile:chests/tier_3_dungeon", "library_of_exile:chests/tier_4_dungeon", "library_of_exile:chests/tier_5_dungeon", "lootintegrations:chests/easy", "lootintegrations:chests/empty", "lootintegrations:chests/hard", "lootintegrations:chests/medium", "lootintegrations:chests/nether", "lootintegrations:chests/village", "lootintegrations:chests/water", "lootr:chests/elytra", "lostcities:chests/lostcitychest", "lostcities:chests/raildungeonchest", "minecraft:chests/abandoned_mineshaft", "minecraft:chests/ancient_city", "minecraft:chests/ancient_city_ice_box", "minecraft:chests/bastion_bridge", "minecraft:chests/bastion_hoglin_stable", "minecraft:chests/bastion_other", "minecraft:chests/bastion_treasure", "minecraft:chests/buried_treasure", "minecraft:chests/desert_pyramid", "minecraft:chests/end_city_treasure", "minecraft:chests/igloo_chest", "minecraft:chests/jungle_temple", "minecraft:chests/nether_bridge", "minecraft:chests/pillager_outpost", "minecraft:chests/ruined_portal", "minecraft:chests/shipwreck_map", "minecraft:chests/shipwreck_supply", "minecraft:chests/shipwreck_treasure", "minecraft:chests/simple_dungeon", "minecraft:chests/spawn_bonus_chest", "minecraft:chests/stronghold_corridor", "minecraft:chests/stronghold_crossing", "minecraft:chests/stronghold_library", "minecraft:chests/underwater_ruin_big", "minecraft:chests/underwater_ruin_small", "minecraft:chests/village/village_armorer", "minecraft:chests/village/village_butcher", "minecraft:chests/village/village_cartographer", "minecraft:chests/village/village_desert_house", "minecraft:chests/village/village_fisher", "minecraft:chests/village/village_fletcher", "minecraft:chests/village/village_mason", "minecraft:chests/village/village_plains_house", "minecraft:chests/village/village_savanna_house", "minecraft:chests/village/village_shepherd", "minecraft:chests/village/village_snowy_house", "minecraft:chests/village/village_taiga_house", "minecraft:chests/village/village_tannery", "minecraft:chests/village/village_temple", "minecraft:chests/village/village_toolsmith", "minecraft:chests/village/village_weaponsmith", "minecraft:chests/woodland_mansion", "miners_delight:chests/md_abandoned_mineshaft", "minetraps:chest_bomb", "mowziesmobs:chests/monastery_chest", "mowziesmobs:chests/umvuthana_grove_chest", "nova_structures:chests/badland_miner_outpost", "nova_structures:chests/badland_miner_outpost_forge", "nova_structures:chests/badland_miner_outpost_towers", "nova_structures:chests/dungeon_1", "nova_structures:chests/dungeon_2", "nova_structures:chests/dungeon_3", "nova_structures:chests/dungeon_4", "nova_structures:chests/dungeon_5", "nova_structures:chests/dungeon_6", "nova_structures:chests/dungeon_7", "nova_structures:chests/food_supply", "nova_structures:chests/illager_camp", "nova_structures:chests/illager_hideout_brewing", "nova_structures:chests/illager_hideout_heart_loot", "nova_structures:chests/illager_hideout_lesser_tresure", "nova_structures:chests/illager_hideout_library", "nova_structures:chests/illager_hideout_meat", "nova_structures:chests/illager_hideout_random", "nova_structures:chests/illager_hideout_raw_ores", "nova_structures:chests/illager_hideout_trash", "nova_structures:chests/illager_hideout_tresure", "nova_structures:chests/illager_hideout_utility", "nova_structures:chests/illager_hideout_vegitarian", "nova_structures:chests/illager_hideout_weaponry", "nova_structures:chests/mangrove_witchhud", "nova_structures:chests/mining_supply", "nova_structures:chests/pillager_outpost_kitchen", "nova_structures:chests/pillager_outpost_treasure", "nova_structures:chests/ruin_loot_master", "nova_structures:chests/water_supply", "philipsruins:chest/ancient_ruins", "philipsruins:chest/ancient_ruins_loot", "philipsruins:chest/badlands_dungeon_loot_high", "philipsruins:chest/badlands_dungeon_loot_low", "philipsruins:chest/bone_dungeon_loot", "philipsruins:chest/desert_pyramid_loot", "philipsruins:chest/end_ruins_loot", "philipsruins:chest/level_one_ruins_loot", "philipsruins:chest/level_three_ruins_loot", "philipsruins:chest/lost_soul_city_loot", "philipsruins:chest/nether_lava_ruins_loot", "philipsruins:chest/nether_ruins_low", "philipsruins:chest/ocean_ruin_fortress", "philipsruins:chest/ocean_ruins_loot", "philipsruins:chest/ruin_loot", "philipsruins:chest/ruin_loot_value", "philipsruins:chest/sculk_dungeon_loot", "ribbits:chests/fisherman_main", "ribbits:chests/fisherman_storage", "ribbits:chests/gardener", "ribbits:chests/merchant", "ribbits:chests/nitwit", "ribbits:chests/sorcerer", "spore:chests/document_chest", "spore:chests/equipment_chest", "spore:chests/food_chest", "spore:chests/ice_chest", "spore:chests/organ_chest", "structory:harvest/manor2/treasure", "structory:harvest/old_manor/treasure", "structory:outcast/farm_ruin", "structory:outcast/ruin/ruin", "structory:ruin/ruin", "structory:ruin/swamp/loot", "structory:ruin/taiga/illager_high", "structory:ruin/taiga/illager_low", "structory:ruin/taiga/illager_treasure", "structory:ruin/taiga/loot", "supplementaries:inject/dungeon_blue_bomb", "supplementaries:inject/dungeon_flax", "supplementaries:inject/dungeon_quiver", "supplementaries:inject/shipwreck_treasure_globe", "table_top_craft:injections/chess_piece_simple_dungeon", "takesapillage:chests/bastille/center", "takesapillage:chests/bastille/church", "takesapillage:chests/bastille/farm", "takesapillage:chests/bastille/gallows", "takesapillage:chests/bastille/graveyard", "terralith:mage/treasure", "terralith:ruin/glacial/junk", "terralith:ruin/glacial/main_cs", "terralith:spire/treasure", "terralith:underground/chest", "terralith:village/desert/treasure", "terralith:village/fortified/treasure", "terralith:village/treasure/diamond", "terralith:village/treasure/emerald", "terralith:village/treasure/golem", "underground_bunkers:chests/underground_bunker/underground_bunker_normal", "underground_bunkers:chests/underground_bunker/underground_bunker_supply", "underground_bunkers:chests/underground_bunker/underground_bunker_treasure", "watchtower_building:chests/fresh_towerloot", "watchtower_building:chests/towerloot", "zombiekit:chests/largeairdrop1", "zombiekit:chests/largeairdrop2", "zombiekit:chests/largeairdrop3", "zombiekit:chests/largeairdrop4", "zombiekit:chests/largeairdrop5", "zombiekit:chests/medicalairdrop1", "zombiekit:chests/medicalairdrop2", "zombiekit:chests/medicalairdrop3", "zombiekit:chests/medicalairdrop4", "zombiekit:chests/medicalairdrop5", "zombiekit:chests/smallairdrop1", "zombiekit:chests/smallairdrop2", "zombiekit:chests/smallairdrop3", "zombiekit:chests/smallairdrop4", "zombiekit:chests/smallairdrop5", "zombiekit:chests/weaponairdrop1", "zombiekit:chests/weaponairdrop2", "zombiekit:chests/weaponairdrop3", "zombiekit:chests/weaponairdrop4", "zombiekit:chests/weaponairdrop5"];
  keys.forEach(rl => {
    const idStr = String(rl || '');
    const lower = idStr.toLowerCase();
    const isDeep = DEEP_KEYWORDS.some(k => lower.includes(k));
    const chance = isDeep ? 0.85 : 0.65;
    const list = isDeep ? DEEP_AMMO : COMMON_AMMO;

    event.modify(rl, table => {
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
