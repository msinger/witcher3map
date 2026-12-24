{ let getMapData = function(i) { return {
	// ----------------- Abandoned Sites ----------------
	abandoned: [{
		coords:      [124.281,217.484],  // 1x Erynia (L13), 4x(?) Harpy (L13)
		name:        "harpy",
		level:       "#13"
	}, {
		coords:      [126.938,212.594],  // 4x White Wolf (L15) (in hindardfjall/sk51_island_hut)
		id:          "abandonedIslandHut",
		name:        "whitewolf",
		level:       "#15"
	}, {
		coords:      [99.438,149.766],   // 4x Siren (L13), 1x Ekhidna (L19) (in ard_skellig/sk75_burned_tavern)
		id:          "abandonedBurnedTavernNest",
		name:        "ekhidna",
		level:       "#13 & 19"
	}, {
		coords:      [115.312,116.500],  // (in ard_skellig/sk33_blind_eye_lumbermill)
		id:          "abandonedLumbermill"
	}, {
		coords:      [134.359,137.641],  // 5x Mucknixer (L15), 1x Drowned Dead (L15) (in ard_skellig/sk10_woodcutters_lodge)
		id:          "abandonedWoodcuttersLodge",
		name:        "mucknixer",
		level:       "#15"
	}],
	// ----------------- Alchemy Supplies ---------------
	alchemy: [{
		coords:      [136.875,218.109]
	}, {
		coords:      [130.828,133.157],
		weakBefore:  "sidequest.nithing"
	}, {
		coords:      [137.453,164.062],
		sells:       ["alchemy", "recipes", "runestones", "clearancePotion"],
		extraLabel:  "s:alchemy.gremist.label",
		after:       "sidequest.practicum"
	}],
	// ----------------- Armorers -----------------------
	armorer: [{
		coords:      [[130.156,221.844],
		             [192.109,179.656]],
		extraLabel:  "craftlevel.amateur"
	}, {
		coords:      [94.406,124.938],
		extraLabel:  "craftlevel.journeyman",
		weakBefore:  "mainquest.bpreparations"
	}, {
		coords:      [153.859,123.156],
		extraLabel:  "craftlevel.journeyman"
	}],
	// ----------------- Armorer's Tables ---------------
	armorerstable: [{
		coords:      [[130.437,224.953],
		             [130.328,221.483],
		             [127.031,212.032],
		             [193.203,179.860],
		             [177.110,72.500],
		             [94.965,125.172],
		             [121.170,106.860],
		             [153.760,122.597],
		             [130.172,222.203]]
	}],
	// ----------------- Bandit Camps -------------------
	banditcamp: [{
		coords:      [[166.875,179.375],
		             [141.281,171.562]]
	}, {
		coords:      [129.812,139.031],  // 2x Axe (L12), 1x Bow (L12) (in ard_skellig/sk28_dead_gryphon_campfire)
		id:          "deadGryphonCamp",
		level:       "#12"
	}, {
		coords:      [155.750,162.813],  // 3x Sword (L12), 2x Hammer-2H (L14), 3x Axe (L12), 2x Bow (L12) (ard_skellig/whateyards/sk10_giants_foot)
		id:          "giantsFootCamp",
		level:       "#12 & 14"
	}, {
		coords:      [167.687,65.672],   // 4x Sword (L12), 1x Hammer-2H (L14), 1x Mace-Shield (L14), 2x Bow (L12) (in spikeroog/sk111_ruined_watchtower)
		id:          "ruinedWatchtowerCamp",
		level:       "#12 & 14"
	}, {
		coords:      [96.265,115.719],
		id:          "holmsteinCamp"
	}, {
		coords:      [[198.063,172.602], // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _an_skellig/an_skellig_01)
		             [189.898,174.820],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _an_skellig/an_skellig_01)
		             [192.297,184.656],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _an_skellig/an_skellig_01)
		             [125.727,102.461],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ard_skellig/ard_skellig_01)
		             [110.516,104.891],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ard_skellig/ard_skellig_02)
		             [99.484,115.359],   // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ard_skellig/ard_skellig_05)
		             [81.672,133.594],   // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ard_skellig/ard_skellig_06)
		             [146.047,163.813],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ard_skellig/ard_skellig_18)
		             [57.438,206.867],   // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _faroe/faroe_01)
		             [57.797,209.242],   // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _faroe/faroe_01)
		             [58.016,188.469],   // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _faroe/faroes_02)
		             [57.688,186.344],   // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _faroe/faroes_02)
		             [122.813,224.703],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _hindarsfjall/hindarsfjall_01)
		             [121.172,222.766],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _hindarsfjall/hindarsfjall_01)
		             [132.922,219.719],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _hindarsfjall/hindarsfjall_02)
		             [121.422,218.516],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _hindarsfjall/hindarsfjall_03)
		             [194.875,102.109],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _small_islands/small_islands_02)
		             [196.313,114.937]], // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _small_islands/small_islands_03)
		level:       "#13, 14 & 16",
		notInGame:   true
	}, {
		disabled:    true, // Broken, because the race doesn't enable it.
		coords:      [119.906,150.094],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ard_skellig/ard_skellig_16)
		level:       "#13, 14 & 16",
		notInGame:   true
	}, {
		disabled:    true, // Broken, because guard area and spawn points have wrong tags.
		coords:      [117.453,129.281],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ard_skellig/ard_skellig_10)
		level:       "#13, 14 & 16",
		notInGame:   true
	}, {
		coords:      [132.305,103.641],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ard_skellig/ard_skellig_01)
		level:       "#13, 14 & 16",
		notInGame:   true,
		notDuring:   "sidequest.pearl"
	}, {
		coords:      [[137.375,124.641], // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ard_skellig/ard_skellig_11)
		             [142.828,126.906]], // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ard_skellig/ard_skellig_11)
		level:       "#13, 14 & 16",
		notInGame:   true,
		notDuring:   "sidequest.gambit" // Only disabled when doing Cerys' path.
	}, {
		coords:      [[197.906,174.555], // 1x Spear-2H (L24), 1x Axe-Shield (L24), 1x Axe-2H (L24) (in _an_skellig/an_skellig_01)
		             [158.094,161.336]], // 1x Spear-2H (L24), 1x Axe-Shield (L24), 1x Axe-2H (L24) (in _ard_skellig/ard_skellig_14)
		level:       "#24",
		notInGame:   true
	}, {
		coords:      [[105.492,68.359],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ice_giant_island/sk_ice_giant_island_01)
		             [105.688,73.109],   // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ice_giant_island/sk_ice_giant_island_01)
		             [105.453,59.031],   // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ice_giant_island/sk_ice_giant_island_02)
		             [102.781,53.703],   // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ice_giant_island/sk_ice_giant_island_03)
		             [104.422,53.781],   // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ice_giant_island/sk_ice_giant_island_03)
		             [103.109,69.359]],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _ice_giant_island/sk_ice_giant_island_04)
		level:       "#13, 14 & 16",
		notInGame:   true,
		after:       "sidequest.undvik",
		before:      "mainquest.ice"
	}, {
		coords:      [136.414,143.094],  // 2x Axe (L16), 2x Club (L13) (in _ard_skellig/ard_skellig_12/mounted_bandits)
		level:       "#13 & 16",
		mounted:     true,
		notInGame:   true,
		notDuring:   ["sidequest.blade"/*, "sidequest.practicum"*/], // I think practicum disables the bandits only during a cutscene for whatever reason.
		notBefore:   "sidequest.hardtimes",
		routes: [{
			name: "banditcamp.mounted.route",
			coords: [[136.414,143.094], [136.734,143.508], [136.930,143.969], [136.922,144.359], [137.094,144.633],
			        [137.055,144.938], [136.516,145.148], [136.031,145.508], [135.609,145.789], [135.078,145.844],
			        [134.555,145.633], [134.008,145.250], [133.703,144.969], [133.336,144.813], [132.852,144.703],
			        [132.148,144.328], [131.695,143.930], [131.461,143.500], [130.969,143.055], [131.367,142.922],
			        [131.586,142.945], [131.789,142.758], [131.906,142.750], [132.039,142.633], [132.297,142.617],
			        [132.555,142.516], [132.602,142.344], [132.859,142.102], [133.180,142.055], [133.617,142.211],
			        [133.813,142.328], [134.039,142.375], [134.289,142.352], [134.500,142.461], [134.844,142.461],
			        [135.070,142.609], [135.180,142.609], [135.445,142.445], [135.641,142.414], [135.773,142.531],
			        [136.109,142.641], [136.125,142.742], [136.188,142.914], [136.414,143.094]]
		}]
	}],
	// ----------------- Barbers ------------------------
	barber: [{
		coords:      [175.016,72.125]
	}, {
		coords:      [149.188,127.375],
		id:          "sjustaBarber",
		extraLabel:  "s:shopkeeper.sjusta.label"
	}],
	// ----------------- Blacksmiths --------------------
	blacksmith: [{
		coords:      [[61.998,187.407],
		             [130.500,224.609],
		             [193.643,178.781],
		             [176.719,72.312],
		             [121.125,106.490],
		             [102.250,140.719],
		             [153.985,122.844]],
		extraLabel:  "craftlevel.amateur"
	}, {
		coords:      [95.147,124.797],
		extraLabel:  "craftlevel.journeyman",
		weakBefore:  "mainquest.bpreparations"
	}, {
		coords:      [123.157,128.984],
		extraLabel:  "craftlevel.amateur",
		rescueFrom:  "blacksmith_pid"
	}, {
		coords:      [108.157,73.688],
		extraLabel:  "craftlevel.amateur",
		notBefore:   "mainquest.bpreparations"
	}],
	// ----------------- Boats --------------------------
	boat: [{
		coords:      [[109.157,74.250],
		             [57.689,201.250],
		             [128.469,209.406],
		             [132.376,222.156],
		             [179.484,140.906],
		             [190.500,172.062],
		             [191.093,178.281],
		             [191.250,179.125],
		             [145.735,84.876],
		             [183.281,71.407],
		             [90.266,116.883],
		             [124.273,107.594],
		             [135.172,98.109],
		             [102.000,142.063],
		             [98.798,149.969],
		             [115.297,170.343],
		             [143.906,170.406],
		             [129.704,131.188],
		             [159.781,136.008],
		             [151.094,125.282],
		             [147.078,122.719],
		             [146.750,122.750],
		             [128.595,171.750],
		             [160.968,160.187],
		             [140.813,212.562],
		             [174.719,73.750],
		             [121.906,105.312],
		             [141.312,52.375],
		             [62.281,200.906]]
	}, {
		coords:      [117.719,53.875],
		after:       "mainquest.mists"
	}, {
		coords:      [150.641,210.211],
		after:       "sidequest.last"
	}],
	// ----------------- Contracts ----------------------
	contract: [{
		coords:      [104.141,141.094],
		name:        "dragon"
	}, {
		coords:      [175.797,72.844],
		name:        "groom"
	}, {
		coords:      [128.985,150.625],
		name:        "miners"
	}, {
		coords:      [130.157,132.953],
		name:        "missing"
	}, {
		coords:      [[147.110,125.407],
		             [146.836,126.328]],
		name:        "muire"
	}, {
		coords:      [103.578,141.266],
		name:        "wanted"
	}, {
		coords:      [129.829,221.578],
		name:        "beast"
	}, {
		coords:      [117.954,107.203],
		name:        "eldberg"
	}, {
		coords:      [[121.641,129.047],
		             [146.828,126.523]],
		name:        "heart"
	}],
	// ----------------- Entrances ----------------------
	entrance: [{
		coords:      [[58.327,182.672],
		             [139.453,216.625],
		             [138.172,214.343],
		             [133.219,217.719],
		             [130.969,215.687],
		             [138.438,124.156],
		             [105.239,160.969],
		             [113.641,164.172],
		             [116.765,156.266]]
	}, {
		coords:      [[135.938,165.328],
		             [189.781,174.469],
		             [130.984,147.969],
		             [127.375,226.437],
		             [128.656,226.266],
		             [135.578,162.547],
		             [135.687,161.625]],
		notInGame:   true
	}, {
		coords:      [[138.875,216.234],
		             [140.891,120.438]],
		underwater:  true,
		notInGame:   true
	}, {
		coords:      [138.125,229.031],
		underwater:  true,
		during:      "sidequest.last"
	}, {
		coords:      [129.406,218.688],
		groupId:     "fame_cave"
	}, {
		coords:      [193.281,175.422],
		groupId:     "slide_trophy_cave"
	}, {
		coords:      [164.188,63.828],
		groupId:     "old_watchtower_cave"
	}, {
		coords:      [164.719,66.313],
		notInGame:   true,
		groupId:     "old_watchtower_cave"
	}, {
		coords:      [140.500,52.875],
		notBefore:   "mainquest.elderblood"
	}, {
		coords:      [96.954,61.172],
		groupId:     "urskar_tordarroch_cave"
	}, {
		coords:      [102.266,63.328],
		groupId:     "urskar_boothouse_cave"
	}, {
		coords:      [99.344,72.594],
		groupId:     "ice_giant_cave",
		notBefore:   "sidequest.undvik"
	}, {
		coords:      [78.640,145.688],
		groupId:     "elverum_lighthouse_cave"
	}, {
		coords:      [81.547,145.703],
		notInGame:   true,
		groupId:     "elverum_lighthouse_cave"
	}, {
		coords:      [81.172,134.750],
		groupId:     "shroom_cave"
	}, {
		coords:      [107.859,121.547],
		notBefore:   "sidequest.gambit",
		before:      "mainquest.mists"
	}, {
		coords:      [115.109,130.235],
		groupId:     "fornhala_den"
	}, {
		coords:      [134.688,103.407],
		groupId:     "pearls_cave",
		underwater:  true
	}, {
		coords:      [102.437,168.375],
		groupId:     "grotto"
	}, {
		coords:      [142.250,132.125],
		groupId:     "disturbed_crypt"
	}, {
		coords:      [137.187,164.156]
	}, {
		coords:      [150.469,150.968],
		groupId:     "yustianna_grotto"
	}, {
		coords:      [158.844,135.986],
		notBefore:   "mainquest.sunstone",
		groupId:     "sunstone_cave"
	}, {
		coords:      [145.203,131.781],
		notInGame:   true,
		groupId:     "disturbed_crypt"
	}, {
		coords:      [196.218,176.125],
		notInGame:   true,
		groupId:     "slide_trophy_cave"
	}, {
		coords:      [132.906,148.140],
		notInGame:   true,
		groupId:     "blandare_grave"
	}, {
		coords:      [102.156,116.328],
		notInGame:   true,
		groupId:     "fart_cave"
	}, {
		coords:      [114.265,110.500],
		notInGame:   true,
		groupId:     "arinbjorn_grave"
	}, {
		coords:      [153.891,121.656],
		notInGame:   true,
		during:      "sidequest.gambit",
		groupId:     "trolde_passage"
	}, {
		coords:      [95.793,64.699],
		groupId:     "urskar_tordarroch_cave"
	}, {
		coords:      [[96.172,64.910],
		             [97.070,64.121],
		             [97.086,63.742]],
		notInGame:   true,
		groupId:     "tordarroch_cave"
	}, {
		coords:      [[97.477,62.664],
		             [96.531,58.937]],
		notInGame:   true,
		groupId:     "urskar_tordarroch_cave"
	}, {
		coords:      [93.968,58.750],
		notInGame:   true,
		groupId:     "urskar_tordarroch_cave_back"
	}, {
		coords:      [106.609,145.125],
		notInGame:   true,
		during:      "contract.wanted"
	}, {
		coords:      [104.531,148.312],
		notBefore:   "contract.wanted"
	}, {
		coords:      [121.766,137.391],
		notInGame:   true,
		groupId:     "boxholm_ruins"
	}, {
		coords:      [197.312,179.128],
		notInGame:   true,
		groupId:     "yngvars_fang_ruins"
	}, {
		coords:      [102.500,64.140],
		notInGame:   true,
		groupId:     "urskar_boothouse_cave"
	}, {
		coords:      [142.500,142.031],
		groupId:     "miners_cave"
	}, {
		coords:      [62.452,183.172],
		groupId:     "faroe_troll_cave"
	}, {
		coords:      [108.633,56.195],
		groupId:     "ice_troll_cave"
	}, {
		coords:      [[109.133,53.117],
		             [114.093,54.250]],
		notInGame:   true,
		groupId:     "ice_troll_cave"
	}, {
		coords:      [[112.648,54.500],
		             [111.523,55.906]],
		notInGame:   true,
		groupId:     "ice_troll_cave_balcony"
	}, {
		coords:      [135.860,163.703],
		notInGame:   true,
		groupId:     "yolar_cave"
	}],
	// ----------------- Events -------------------------
	event: [{
		coords:      [117.001,109.313],
		name:        "wild"
	}, {
		coords:      [101.484,118.141],
		name:        "farting",
		underground: true,
		entrances:   "fart_cave"
	}, {
		coords:      [117.453,112.922],
		name:        "children2"
	}, {
		coords:      [121.079,114.047],
		name:        "siren"
	}, {
		coords:      [64.829,197.109],
		name:        "hemdall"
	}, {
		coords:      [114.126,146.844],
		name:        "woe"
	}, {
		coords:      [150.828,122.359],
		name:        "hammond"
	}, {
		coords:      [150.141,151.422],
		name:        "yustianna",
		underground: true,
		entrances:   "yustianna_grotto"
	}, {
		coords:      [147.704,137.938],
		name:        "punishment2"
	}],
	// ----------------- Grindstones --------------------
	grindstone: [{
		coords:      [[62.112,187.766],
		             [130.657,224.368],
		             [130.244,221.264],
		             [126.875,212.125],
		             [193.484,180.078],
		             [176.922,72.563],
		             [94.563,125.328],
		             [121.297,106.953],
		             [134.500,137.157],
		             [153.547,122.625]]
	}],
	// ----------------- Guarded Treasure ---------------
	guarded: [{
		coords:      [72.344,166.219]
	}, {
		coords:      [132.281,148.093],
		name:        "wraith",
		level:       "#23",
		underground: true,
		entrances:   "blandare_grave"
	}, {
		coords:      [113.984,124.984],  // 1x Ekhidna (L19) (in ard_skellig/sk32_siren_date)
		id:          "guardedEkhidna",
		name:        "ekhidna",
		level:       "#19"
	}, {
		coords:      [106.813,106.656],  // 1x Cyclops (L21) (in ard_skellig/sk72_wild_shore)
		id:          "guardedCyclops",
		name:        "cyclops",
		level:       "#21"
	}, {
		coords:      [79.189,147.750],   // 2x Siren (L13), 1x Ekhidna (L19) (in ard_skellig/sk37_southern_lighthouse)
		id:          "guardedLighthouse",
		name:        "ekhidna",
		level:       "#13 & 19"
	}, {
		coords:      [135.953,128.485],  // 1x Wyvern (L14) (in ard_skellig/sk22_path_of_power)
		id:          "guardedWyvern",
		name:        "wyvern",
		level:       "#14"
	}, {
		coords:      [155.875,139.125],  // 2x Gargoyle (L13), 1x Ice Elemental (L30) (in ard_skellig/sk18_mountain_path)
		id:          "guardedIceElemental",
		name:        "iceelemental",
		level:       "#13 & 30"
	}, {
		coords:      [134.344,168.312],  // 1x Earth Elemental (L27) (in _ard_skellig/ard_skellig_18/elemental_group1)
		id:          "guardedEarthElemental",
		name:        "earthelemental",
		level:       "#27"
	}, {
		coords:      [66.421,182.922],   // 1x Cyclpos (L21) (in faroe/sk110_abandoned_fisherman_hut)
		id:          "guardedCyclops2",
		name:        "cyclops",
		level:       "#21"
	}, {
		coords:      [114.688,66.000],   // 3x Siren (L13), 1x Ekhidna (L19) (in ard_skellig/sk43_fossil)
		id:          "guardedEkhidna2",
		name:        "ekhidna",
		level:       "#13 & 19"
	}, {
		coords:      [172.594,216.750],  // 1x Bear (L16) (in an_skellig/sk1_avallanchs_cave)
		name:        "bear",
		level:       "#16"
	}, {
		coords:      [141.968,120.812],  // 3x Wraith (L7) (in ard_skellig/sk23_grave_of_unknown_warrior)
		name:        "wraith",
		level:       "#7"
	}, {
		coords:      [135.344,212.469],  // 1x Wraith (L16)
		name:        "wraith",
		level:       "#16"
	}, {
		coords:      [81.298,37.812],    // 1x Cyclpos (L21)
		name:        "cyclops",
		level:       "#21"
	}, {
		coords:      [87.718,140.438],   // 2x Siren (L13), 1x Ekhidna (L19)
		name:        "ekhidna",
		level:       "#13 & 19"
	}, {
		coords:      [[80.593,177.031],  // Drowned Dead (L18)
		             [199.125,122.688],
		             [197.313,106.000],
		             [204.875,133.063]],
		name:        "drowneddead",
		level:       "#18"
	}, {
		coords:      [202.438,150.562],  // 1x Basilisk (L32)
		name:        "basilisk",
		level:       "#32"
	}, {
		coords:      [[206.937,139.125], // Ekhidna (L16)
		             [199.813,129.937]],
		name:        "ekhidna",
		level:       "#16"
	}],
	// ----------------- Gwent Players ------------------
	gwent: [{
		coords:      [130.199,223.567],
		extraLabel:  "innkeep.label"
	}, {
		coords:      [[62.128,187.478],
		             [130.581,224.751],
		             [193.710,178.917],
		             [176.804,72.170],
		             [121.217,106.604],
		             [102.380,140.861],
		             [154.056,122.986]],
		extraLabel:  "blacksmith.label"
	}, {
		coords:      [[130.019,222.621],
		             [175.255,72.919],
		             [92.019,117.799],
		             [122.871,130.533],
		             [102.910,141.986],
		             [128.895,149.986]],
		extraLabel:  "shopkeeper.label"
	}, {
		coords:      [[130.238,221.986],
		             [192.174,179.798],
		             [153.945,123.298]],
		extraLabel:  "armorer.label"
	}, {
		coords:      [123.246,129.127],
		extraLabel:  "blacksmith.label",
		rescueFrom:  "blacksmith_pid"
	}, {
		coords:      [147.478,127.283],
		extraLabel:  "herbalist.label"
	}, {
		coords:      [121.266,146.750],
		extraLabel:  "herbalist.label",
		rescueFrom:  "herbalist_pid"
	}, {
		coords:      [118.752,107.751],
		id:          "arinbjornInnkeepGwent",
		extraLabel:  "innkeep.label"
	}, {
		coords:      [61.786,186.756],
		id:          "harvikenInnkeepGwent",
		extraLabel:  "innkeep.label"
	}, {
		coords:      [193.674,180.642],
		id:          "uriallaHerborInnkeepGwent",
		extraLabel:  "innkeep.label"
	}, {
		coords:      [175.256,71.537],
		id:          "svorlagInnkeepGwent",
		extraLabel:  "innkeep.label"
	}, {
		coords:      [149.478,126.173],
		id:          "jonasGwent",
		extraLabel:  "s:innkeep.jonas.label"
	}, {
		coords:      [95.283,124.903],
		extraLabel:  "blacksmith.label",
		weakBefore:  "mainquest.bpreparations"
	}, {
		coords:      [94.483,125.023],
		extraLabel:  "armorer.label",
		weakBefore:  "mainquest.bpreparations"
	}],
	// ----------------- Gwent Quests -------------------
	gwentquest: [{
		coords:      [135.672,161.859],
		name:        "ermion",
		quest:       "sidequest.gw_skellige",
		after:       "mainquest.echoes"
	}, {
		coords:      [137.453,164.250],
		name:        "gremist",
		extraDesc:   "gwentquest.afterPlayer",
		quest:       "sidequest.gw_skellige",
		afterQuest:  "sidequest.gw_skellige",
		afterPlayer: "ermion",
		after:       "sidequest.practicum"
	}, {
		coords:      [151.375,122.390],
		name:        "crach",
		extraDesc:   "gwentquest.afterPlayer",
		quest:       "sidequest.gw_skellige",
		afterQuest:  "sidequest.gw_skellige",
		afterPlayer: "ermion",
		notBefore:   "sidequest.gambit",
		before:      "mainquest.ice"
	}, {
		coords:      [149.141,127.609],
		name:        "sjusta",
		extraDesc:   "gwentquest.afterPlayer",
		quest:       "sidequest.gw_skellige",
		afterQuest:  "sidequest.gw_skellige",
		afterPlayer: "crach"
	}, {
		coords:      [94.187,123.985],
		name:        "lugos",
		extraDesc:   "gwentquest.afterPlayer",
		quest:       "sidequest.gw_skellige",
		afterQuest:  "sidequest.gw_skellige",
		afterPlayer: "gremist",
		after:       "mainquest.king",
		weakBefore:  "mainquest.bpreparations"
	}],
	// ----------------- Harbors ------------------------
	harbor: [{
		coords:      [159.813,135.391],
		name:        "s:signpost.ancientCrypt"
	}, {
		coords:      [141.344,51.438],
		name:        "s:signpost.thePaliGapCoast"
	}, {
		coords:      [147.422,122.953],
		name:        "s:signpost.kaerTroldeHarbor"
	}, {
		coords:      [130.593,131.344],
		name:        "s:signpost.rannvaig"
	}, {
		coords:      [109.485,75.860],
		name:        "s:signpost.marlinCoast"
	}, {
		coords:      [127.781,170.906],
		name:        "s:signpost.redgill"
	}, {
		coords:      [102.093,170.094],
		name:        "s:signpost.grotto"
	}, {
		coords:      [98.156,149.656],
		name:        "s:signpost.ruinedInn"
	}, {
		coords:      [91.937,114.625],
		name:        "s:signpost.holmsteinsPort"
	}, {
		coords:      [122.031,105.141],
		name:        "s:signpost.arinbjorn"
	}, {
		coords:      [134.625,98.141],
		name:        "s:signpost.eldbergLighthouse"
	}, {
		coords:      [64.813,189.719],
		name:        "s:signpost.harviken"
	}, {
		coords:      [132.844,223.407],
		name:        "s:signpost.larvik"
	}, {
		coords:      [190.469,179.219],
		name:        "s:signpost.uriallaHarbor"
	}, {
		coords:      [176.438,74.968],
		name:        "s:signpost.svorlag"
	}, {
		coords:      [100.719,142.968],
		name:        "s:signpost.fyresdal"
	}, {
		coords:      [124.625,210.500],
		name:        "s:harbor.lofotenBay"
	}, {
		coords:      [117.203,69.047],
		name:        "s:harbor.undvikBoatyards"
	}],
	// ----------------- Herbalists ---------------------
	herbalist: [{
		coords:      [[127.312,162.219],
		             [147.406,127.141]]
	}, {
		coords:      [99.094,149.110],
		liberate:    true
	}, {
		coords:      [121.500,146.797],
		rescueFrom:  "herbalist_pid"
	}, {
		coords:      [135.383,163.398],
		extraLabel:  "s:herbalist.yolar.label",
		sells:       ["alchemy", "clearancePotion"],
		underground: true,
		entrances:   "yolar_cave"
	}],
	// ----------------- Hidden Treasure ----------------
	hidden: [{
		coords:      [[59.812,121.906],
		             [210.938,89.063]]
	}, {
		coords:      [[143.125,81.563],
		             [127.469,115.656],
		             [76.063,155.531]],
		guarded:     true
	}, {
		coords:      [153.187,136.312],
		underground: true,
		entrances:   "sunstone_cave",
		notBefore:   "mainquest.sunstone"
	}, {
		coords:      [171.719,83.500],   // 10x Siren (L13) (in sk_poe_038)
		guarded:     true,
		name:        "siren",
		level:       "#13"
	}, {
		coords:      [[154.656,96.125],  // 4x-6x Drowned Dead (L18) (in sk_poe_200)
		             [175.406,105.125]], // Drowned Dead (L18)
		guarded:     true,
		name:        "drowneddead",
		level:       "#18"
	}, {
		coords:      [135.906,173.437],  // 1x Cyclops (L30) (in _ard_skellig/ard_skellig_18/cyclop_group1)
		guarded:     true,
		name:        "cyclops",
		level:       "#30"
	}, {
		coords:      [103.062,45.031],   // 2x Bear (L16)
		guarded:     true,
		name:        "bear",
		level:       "#16"
	}, {
		coords:      [193.343,146.406],  // Ekhidna (L16)
		guarded:     true,
		name:        "ekhidna",
		level:       "#16"
	}],
	// ----------------- Hollow Trees -------------------
	hollow: [{
		coords:      [[134.812,145.000],
		             [133.844,144.359],
		             [134.141,144.656],
		             [135.406,145.547],
		             [135.875,144.906],
		             [138.468,144.812],
		             [141.453,146.582],
		             [141.328,146.547],
		             [141.145,146.512],
		             [144.125,145.969],
		             [140.844,142.813],
		             [139.281,144.875],
		             [135.547,146.406],
		             [134.203,146.484],
		             [133.562,145.937],
		             [129.735,144.687],
		             [133.984,148.844],
		             [128.625,143.234],
		             [129.828,143.109],
		             [134.172,143.047],
		             [148.625,147.031],
		             [117.219,121.938],
		             [180.375,81.328],
		             [181.890,137.141],
		             [202.765,149.890],
		             [202.063,150.578],
		             [155.875,191.750],
		             [108.000,106.343],
		             [111.547,69.218],
		             [105.719,70.844],
		             [109.953,63.641],
		             [98.406,56.375],
		             [98.531,67.719],
		             [135.813,134.188],
		             [130.000,135.969],
		             [117.891,122.641],
		             [113.016,119.297],
		             [114.203,122.188],
		             [118.703,167.515],
		             [119.984,165.641],
		             [120.000,166.516],
		             [103.766,109.922],
		             [104.891,108.984],
		             [109.610,105.484],
		             [111.485,106.156],
		             [179.719,81.500],
		             [180.218,79.203],
		             [118.594,165.844],
		             [108.063,109.812],
		             [115.078,104.625],
		             [129.391,148.234],
		             [181.000,136.703],
		             [180.828,139.391],
		             [108.121,72.379],
		             [108.157,70.688],
		             [112.031,67.969],
		             [109.359,54.375],
		             [104.593,69.031],
		             [102.531,73.765],
		             [100.367,63.797],
		             [203.281,150.766],
		             [108.246,71.852],
		             [133.961,144.254],
		             [130.023,143.117],
		             [132.750,215.469],
		             [108.078,107.672],
		             [183.359,72.281],
		             [104.477,72.695],
		             [104.797,76.047],
		             [108.586,76.820],
		             [106.371,74.457],
		             [100.547,55.250],
		             [98.273,61.172],
		             [202.762,149.773]]
	}],
	// ----------------- Honeycombs ---------------------
	honeycomb: [{
		coords:      [[143.109,127.188],
		             [117.734,126.453],
		             [118.406,126.297],
		             [98.172,111.625],
		             [99.297,114.953],
		             [99.703,115.000],
		             [117.375,106.078],
		             [116.859,106.500],
		             [81.238,146.020],
		             [81.332,146.207],
		             [98.527,154.703],
		             [98.473,154.520]]
	}],
	// ----------------- Innkeeps -----------------------
	innkeep: [{
		coords:      [61.688,186.599],
		id:          "harvikenInnkeep",
		extraLabel:  "s:innkeep.harvikenInn.label",
		sells:       ["gwent", "food", "drinks"]
	}, {
		coords:      [130.125,223.375],
		extraLabel:  "s:innkeep.houseOfWarriors.label",
		sells:       ["food", "drinks"]
	}, {
		coords:      [193.562,180.500],
		id:          "uriallaHarborInnkeep",
		extraLabel:  "s:innkeep.uriallaHarborInn.label",
		sells:       ["gwent", "food", "drinks"]
	}, {
		coords:      [175.156,71.360],
		id:          "svorlagInnkeep",
		extraLabel:  "s:innkeep.svorlagInn.label",
		sells:       ["gwent", "food", "drinks"]
	}, {
		coords:      [118.656,107.609],
		id:          "arinbjornInnkeep",
		extraLabel:  "s:innkeep.arinbjornInn.label",
		sells:       ["gwent", "food", "drinks"]
	}, {
		coords:      [149.406,126.031],
		id:          "jonas",
		extraLabel:  ["s:innkeep.theNewPort.label", "s:innkeep.jonas.label"],
		sells:       ["gwent", "food", "drinks"]
	}],
	// ----------------- Interiors ----------------------
	interior: [{
		label:       "s:interior.icegiant_troll_cave.label",
		floors: [{
			label:     "interior.levelB1.label",
			entrances: ["ice_troll_cave", "ice_troll_cave_balcony"],
			images: [{
				bounds: i.troll.t01,
				file:   "s/interiors/ice_giant_island_troll_tunnels_01.png"
			}, {
				bounds: i.troll.t03,
				file:   "s/interiors/ice_giant_island_troll_tunnels_03_mod.png"
			}]
		}]
	}, {
		label:       "s:interior.icegiant_village_cave.label",
		floors: [{
			label:     "interior.levelB3.label",
			images: [{
				bounds: i.villageMain.g02,
				file:   "s/interiors/ice_giant_island_village_cave_02.png"
			}]
		}, {
			label:     "interior.levelB2.label",
			entrances: "urskar_tordarroch_cave_back",
			images: [{
				bounds: i.villageMain.g03,
				file:   "s/interiors/ice_giant_island_village_cave_03.png"
			}, {
				bounds: i.villageMain.g04,
				file:   "s/interiors/ice_giant_island_village_cave_04.png"
			}]
		}, {
			label:     "interior.levelB1.label",
			entrances: ["urskar_tordarroch_cave", "tordarroch_cave"],
			images: [{
				bounds: i.villageMain.g05,
				file:   "s/interiors/ice_giant_island_village_cave_05.png"
			}, {
				bounds: i.villageSmith.g01,
				file:   "s/interiors/ice_giant_island_village_cave_01.png"
			}, {
				bounds: i.villageDrop1.g06,
				file:   "s/interiors/ice_giant_island_village_cave_06.png"
			}, {
				bounds: i.villageDrop2.g07,
				file:   "s/interiors/ice_giant_island_village_cave_07.png"
			}]
		}]
	}, {
		label:       "s:interior.sunstone_cave.label",
		floors: [{
			label:     "interior.levelB3.label",
			entrances: "sunstone_cave",
			images: [{
				bounds: i.sunstone.s01,
				file:   "s/interiors/skellige_elven_hidden_cave_entrance_tile_17_19_01_merge.png"
			}, {
				bounds: i.sunstone.s03,
				file:   "s/interiors/skellige_elven_hidden_cave_entrance_tile_17_19_03_mod.png"
			}, {
				bounds: i.sunstone.m01,
				file:   "s/interiors/mirrors_chamber_01_mod.png"
			}]
		}, {
			label:     "interior.levelB2.label",
			images: [{
				bounds: i.sunstone.e01,
				file:   "s/interiors/hidden_elven_cave_exit_route_01.png"
			}]
		}, {
			label:     "interior.levelB1.label",
			entrances: "sunstone_den",
			images: [{
				bounds: i.sunstone.e02,
				file:   "s/interiors/hidden_elven_cave_exit_route_02.png"
			}]
		}]
	}],
	// ----------------- Monsters -----------------------
	monster: [{
		coords:      [62.563,122.563],  // 7x Siren (L13) (in lw_sk_poe_153)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[65.750,117.250], [65.750,127.563], [57.063,127.563], [57.063,117.250]]
		}]
	}, {
		coords:      [68.813,95.281],   // 6x Siren (L13) (in lw_sk_poe_155)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[75.156,95.719], [70.063,101.500], [64.313,95.563], [69.438,90.094]]
		}]
	}, {
		coords:      [174.906,86.813],  // 10x Siren (L13) (in sk_poe_037)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[177.250,85.781], [176.625,89.250], [171.625,87.719], [173.375,84.688]]
		}]
	}, {
		coords:      [165.672,52.469],  // 4x Siren (L13) (in sk_poe_044)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[166.734,51.578], [166.734,53.453], [164.469,53.453], [164.469,51.578]]
		}]
	}, {
		coords:      [166.797,48.938],  // 6x Siren (L13) (in sk_poe_046)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[167.719,47.891], [167.719,50.063], [165.953,50.063], [165.953,47.891]]
		}]
	}, {
		coords:      [187.500,67.031],  // 12x Siren (L13) (in sk_poe_052)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[185.469,70.734], [183.969,65.547], [185.375,63.594], [187.797,63.172], [190.250,66.344],
			        [189.781,70.234], [186.766,71.344]]
		}]
	}, {
		coords:      [185.688,74.484],  // 5x Drowner (L10) (in sk_poe_061)
		name:        "drowner",
		level:       "#10",
		underwater:  true,
		areas: [{
			name: "monster.spawn",
			coords: [[186.703,74.234], [186.703,75.656], [185.375,75.656], [185.375,74.234]]
		}]
	}, {
		coords:      [180.625,188.219], // 7x Siren (L13) (in sk_poe_065)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[183.156,186.156], [182.906,190.000], [178.156,190.250], [178.281,185.906]]
		}]
	}, {
		coords:      [199.578,182.844], // 5x Siren (L13) (in sk_poe_069)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[199.203,181.172], [201.156,182.984], [199.953,184.688], [197.781,183.063]]
		}]
	}, {
		coords:      [191.297,196.203], // 6x Drowner (L10) (in sk_poe_076)
		name:        "drowner",
		level:       "#10",
		underwater:  true,
		areas: [{
			name: "monster.spawn",
			coords: [[192.391,195.188], [192.391,197.297], [190.219,197.297], [190.219,195.188]]
		}]
	}, {
		coords:      [150.586,209.469], // 10x Siren (L13) (in sk_poe_079)
		name:        "siren",
		level:       "#13",
		notDuring:   "sidequest.last",
		areas: [{
			name: "monster.spawn",
			coords: [[152.258,208.258], [153.016,209.414], [152.234,211.492], [150.531,211.984], [149.023,210.664],
			        [149.117,209.164], [150.617,207.727]]
		}]
	}, {
		coords:      [155.031,190.625], // 7x Siren (L13) (in sk_poe_081)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[158.375,189.313], [158.375,193.906], [151.844,193.906], [151.844,189.313]]
		}]
	}, {
		coords:      [123.500,198.563], // 7x Siren (L13) (in sk_poe_098)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[132.469,193.781], [130.344,201.531], [128.625,203.531], [117.063,203.813], [116.844,195.094]]
		}]
	}, {
		coords:      [100.188,193.250], // 9x Siren (L13) (in sk_poe_115)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[102.344,191.844], [100.875,195.094], [97.438,193.406], [99.094,190.031]]
		}]
	}, {
		coords:      [83.750,198.313],  // 9x Siren (L13) (in sk_poe_116)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[91.000,198.813], [85.625,206.000], [77.000,199.563], [82.438,191.875]]
		}]
	}, {
		disabled:    true, // Broken, because it checks for the fact 'br202_won', which is never set anywhere.
		coords:      [87.313,180.500],  // 7x Siren (L13) (in sk_poe_118)
		name:        "siren",
		level:       "#13",
		fromTime:    "#22",
		toTime:      "#6",
		areas: [{
			name: "monster.spawn",
			coords: [[88.813,179.031], [88.813,182.219], [85.875,182.219], [85.875,179.031]]
		}]
	}, {
		coords:      [84.344,185.406],  // 7x Siren (L13) (in sk_poe_119)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[84.938,182.656], [87.563,186.125], [83.125,188.844], [80.938,184.906]]
		}]
	}, {
		coords:      [67.516,192.063],  // 8x Siren (L13) (in sk_poe_136)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[68.813,190.422], [68.813,193.906], [66.188,193.906], [66.188,190.422]]
		}]
	}, {
		coords:      [69.156,182.094],  // 8x Siren (L13) (in sk_poe_146)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[71.781,179.844], [71.656,185.438], [66.344,184.969], [66.688,179.219]]
		}]
	}, {
		coords:      [70.906,169.188],  // 6x Siren (L13) (in sk_poe_151)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[75.844,163.281], [74.531,175.531], [66.313,174.719], [68.063,162.781]]
		}]
	}, {
		coords:      [73.813,154.875],  // 7x Siren (L13) (in sk_poe_152)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[76.563,149.250], [80.594,158.688], [71.438,161.781], [68.375,151.844]]
		}]
	}, {
		coords:      [101.688,65.266],  // 9x Siren (L13) (in sk_poe_173)
		name:        "siren",
		level:       "#13",
		after:       "treasurehunt.shortcut",
		areas: [{
			name: "monster.spawn",
			coords: [[101.906,63.156], [103.000,64.828], [103.547,65.828], [102.906,67.766], [101.266,66.828],
			        [100.656,66.016], [100.125,63.906], [100.922,63.109]]
		}]
	}, {
		coords:      [95.094,45.125],   // 7x Siren (L13) (in sk_poe_175)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[99.281,40.938], [98.906,50.375], [90.438,49.938], [90.844,40.313]]
		}]
	}, {
		coords:      [110.719,32.500],  // 13x Siren (L13) (in sk_poe_176)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[116.656,27.813], [117.031,37.938], [104.875,38.438], [104.156,27.563]]
		}]
	}, {
		disabled:    true, // Encounter is disabled.
		coords:      [104.250,49.531],  // 15x Siren (L13) (in sk_poe_177)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[107.531,46.906], [107.375,52.656], [100.938,52.656], [100.938,46.906]]
		}]
	}, {
		coords:      [116.000,47.469],  // 18x Siren (L13) (in sk_poe_178)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[119.656,44.906], [119.656,50.781], [112.656,50.781], [112.656,44.906]]
		}]
	}, {
		coords:      [131.406,32.500],  // 18x Siren (L13) (in sk_poe_179)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[136.063,28.875], [136.063,36.781], [126.563,36.781], [126.563,28.875]]
		}]
	}, {
		coords:      [131.344,54.156],  // 18x Siren (L13) (in sk_poe_180)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[137.125,49.031], [137.125,59.594], [125.063,59.594], [125.063,49.031]]
		}]
	}, {
		coords:      [137.813,75.781],  // 18x Siren (L13) (in sk_poe_181)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[140.875,72.375], [140.875,81.156], [132.219,81.156], [132.219,72.375]]
		}]
	}, {
		coords:      [154.625,64.000],  // 13x Siren (L13) (in sk_poe_182)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[158.063,61.063], [158.063,71.313], [147.813,71.313], [147.813,61.063]]
		}]
	}, {
		coords:      [151.469,52.688],  // 15x Siren (L13) (in sk_poe_183)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[156.625,48.281], [157.469,57.594], [146.000,57.594], [146.281,48.281]]
		}]
	}, {
		coords:      [180.813,36.063],  // 15x Siren (L13) (in sk_poe_184)
		name:        "siren",
		level:       "#13",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[187.125,30.250], [187.125,41.800], [174.750,41.800], [174.750,30.250]]
		}]
	}, {
		coords:      [186.000,122.250], // 15x Siren (L13) (in sk_poe_185)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[191.063,117.000], [192.313,127.375], [179.750,127.375], [180.938,116.875]]
		}]
	}, {
		coords:      [164.969,128.813], // 18x Siren (L13) (in sk_poe_186)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[167.625,125.531], [167.625,130.750], [161.063,130.750], [160.563,124.688]]
		}]
	}, {
		coords:      [176.250,155.625], // 13x Siren (L13) (in sk_poe_187)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[176.188,152.938], [179.750,154.563], [180.313,160.125], [176.813,161.813],
			        [172.313,160.688], [172.000,155.563]]
		}]
	}, {
		coords:      [180.938,182.719], // 6x Siren (L13) (in sk_poe_188)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[181.750,181.438], [181.750,184.031], [179.531,184.031], [179.531,181.438]]
		}]
	}, {
		coords:      [161.156,215.906], // 7x Siren (L13) (in sk_poe_189)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[163.938,213.094], [163.938,218.906], [158.250,218.906], [158.250,213.094]]
		}]
	}, {
		coords:      [179.813,197.688], // 11x Siren (L13) (in sk_poe_189)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[[182.438,195.688], [182.438,199.750], [177.375,199.750], [177.375,195.688]],
			        [[187.719,197.750], [187.719,202.688], [183.813,202.688], [183.813,197.750]]]
		}]
	}, {
		coords:      [169.000,198.688], // 15x Siren (L13) (in sk_poe_189)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[[170.875,196.938], [170.875,200.500], [167.125,200.500], [167.125,196.938]],
			        [[173.188,201.219], [173.188,204.219], [170.188,204.219], [170.188,201.219]],
			        [[167.813,201.188], [167.813,204.188], [164.625,204.188], [164.625,201.188]]]
		}]
	}, {
		coords:      [133.688,184.750], // 12x Siren (L13) (in sk_poe_190)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[[136.188,182.250], [136.188,187.513], [131.063,187.513], [131.063,182.250]],
			        [[136.875,191.188], [136.875,197.000], [129.813,197.000], [129.813,191.188]]]
		}]
	}, {
		coords:      [89.125,204.438],  // 11x Drowner (L10) (in sk_poe_191)
		name:        "drowner",
		level:       "#10",
		underwater:  true,
		areas: [{
			name: "monster.spawn",
			coords: [[[90.563,203.125], [90.563,205.750], [87.750,205.750], [87.750,203.125]],
			        [[94.500,206.813], [94.500,209.188], [91.438,209.188], [91.438,206.813]]]
		}]
	}, {
		coords:      [83.500,169.188],  // 11x Siren (L13) (in sk_poe_192)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[[84.688,167.719], [84.688,171.063], [81.875,171.063], [81.875,167.719]],
			        [[81.313,164.219], [81.313,166.844], [78.813,166.844], [78.813,164.219]]]
		}]
	}, {
		coords:      [73.375,136.875],  // 17x Siren (L13) (in sk_poe_193)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[[75.313,134.313], [75.313,139.563], [71.125,139.563], [71.125,134.313]],
			        [[71.594,128.969], [71.594,132.938], [67.563,132.938], [67.563,128.969]],
			        [[68.219,134.188], [68.219,138.781], [64.094,138.781], [64.094,134.188]]]
		}]
	}, {
		coords:      [77.438,76.813],   // 17x Siren (L13) (in sk_poe_195)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[[80.188,74.000], [80.188,79.688], [74.625,79.688], [74.625,74.000]],
			        [[76.281,67.875], [76.281,72.375], [71.906,72.375], [71.906,67.875]],
			        [[72.719,73.938], [72.719,79.344], [68.250,79.344], [68.250,73.938]]]
		}]
	}, {
		coords:      [86.875,49.875],   // 17x Siren (L13) (in sk_poe_196)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[[96.219,49.125], [96.219,52.188], [92.031,52.188], [92.031,49.125]],
			        [[92.281,42.875], [92.281,46.531], [88.344,46.531], [88.344,42.875]],
			        [[88.688,48.125], [88.688,51.563], [84.906,51.563], [84.906,48.125]]]
		}]
	}, {
		coords:      [105.938,90.813],  // 17x Siren (L13) (in sk_poe_197)
		name:        "siren",
		level:       "#13",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[[112.000,95.500], [112.000,99.188], [108.063,99.188], [108.063,95.500]],
			        [[108.625,88.625], [108.625,93.188], [103.125,93.188], [103.125,88.625]],
			        [[104.313,94.250], [104.313,98.500], [99.438,98.500], [99.438,94.250]]]
		}]
	}, {
		coords:      [136.375,111.125], // 18x Siren (L13) (in sk_poe_198)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[[141.094,115.688], [141.094,119.281], [137.344,119.281], [137.344,115.688]],
			        [[137.500,108.813], [137.500,112.656], [133.281,112.656], [133.281,108.813]],
			        [[134.250,114.844], [134.250,118.313], [129.625,118.313], [129.625,114.844]]]
		}]
	}, {
		coords:      [170.188,102.000], // 6x Siren (L13) (in sk_poe_199)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[173.000,102.938], [169.000,105.250], [165.375,104.938], [164.000,101.250],
			        [165.000,97.000], [170.438,96.375], [173.813,99.000]]
		}]
	}, {
		coords:      [194.406,184.734], // 1x Bear (L16) (in _an_skellig/an_skellig_01/bear_01)
		name:        "bear",
		level:       "#16",
		areas: [{
			name: "monster.spawn",
			coords: [[195.359,183.594], [195.359,185.813], [193.328,185.813], [193.328,183.891]]
		}]
	}, {
		coords:      [190.063,170.234], // 4x-6x Drowned Dead (L18) (in _an_skellig/an_skellig_01/drowner_01)
		name:        "drowneddead",
		level:       "#18",
		areas: [{
			name: "monster.spawn",
			coords: [[191.578,169.078], [191.578,173.359], [188.250,173.359], [188.250,169.078]]
		}]
	}, {
		coords:      [192.172,174.688], // 7x White Wolf (L15) (in _an_skellig/an_skellig_01/wolves_01)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[191.453,173.500], [194.016,174.438], [192.734,176.922], [190.734,176.156], [190.797,174.391]]
		}]
	}, {
		coords:      [195.391,171.719], // 5x-7x Ekhidna (L19) (in _an_skellig/an_skellig_01/siren_01)
		name:        "ekhidna",
		level:       "#19",
		after:       "sidequest.nowheres",
		areas: [{
			name: "monster.spawn",
			coords: [[197.875,171.578], [196.094,173.391], [193.109,173.141], [194.156,170.766], [196.531,169.656]]
		}]
	}, {
		coords:      [189.047,183.203], // 5x-7x Harpy (L13) (in _an_skellig/an_skellig_01/harpy_01)
		name:        "harpy",
		level:       "#13",
		after:       "treasurehunt.nilf",
		areas: [{
			name: "monster.spawn",
			coords: [[190.547,181.484], [191.703,185.250], [186.813,185.250], [186.813,181.484]]
		}]
	}, {
		coords:      [196.859,184.563], // 1x Rabid rock troll (L16) (in _an_skellig/an_skellig_01/troll_01)
		name:        "rabidrocktroll",
		level:       "#16",
		once:        true,
		notDuring:   "sidequest.warriors",
		areas: [{
			name: "monster.spawn",
			coords: [[197.297,184.109], [197.375,184.875], [195.859,185.203], [195.922,184.547]]
		}]
	}, {
		coords:      [194.547,175.484], // 1x Cyclops (L21) (in _an_skellig/an_skellig_01/cyclop_01)
		name:        "cyclops",
		level:       "#21",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[195.641,175.078], [194.938,176.859], [193.297,176.219], [194.250,174.469]]
		}]
	}, {
		coords:      [191.625,181.891], // 5x-7x Harpy (L13) (in _an_skellig/an_skellig_01/harpy_02)
		name:        "harpy",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[192.328,181.047], [192.734,182.234], [191.141,182.828], [190.594,181.531]]
		}]
	}, {
		coords:      [192.797,183.039], // 4x-5x Endrega Warrior (L11) (in _an_skellig/an_skellig_01/endriagas_01)
		name:        "endrega",
		level:       "#11",
		areas: [{
			name: "monster.spawn",
			coords: [[193.422,182.320], [193.797,183.578], [192.016,183.539], [191.820,182.695]]
		}]
	}, {
		coords:      [128.031,102.391], // 1x Cockatrice (L20) (in _ard_skellig/ard_skellig_01/cockatrice_01)
		name:        "cockatrice",
		level:       "#20",
		after:       "contract.eldberg",
		areas: [{
			name: "monster.spawn",
			coords: [[128.532,101.548], [129.032,102.783], [127.532,103.329], [127.016,102.017]]
		}]
	}, {
		coords:      [137.203,102.031], // 1x Bear (L16) (in _ard_skellig/ard_skellig_01/bear_01)
		name:        "bear",
		level:       "#16",
		after:       "contract.eldberg",
		areas: [{
			name: "monster.spawn",
			coords: [[137.828,100.484], [138.594,103.141], [136.531,103.641], [135.797,100.969]]
		}]
	}, {
		coords:      [131.773,100.000], // 1x-2x Drowned Dead (L18) (in _ard_skellig/ard_skellig_01/drowner_01)
		name:        "drowneddead",
		level:       "#18",
		after:       "contract.eldberg",
		notDuring:   "sidequest.pearl",
		areas: [{
			name: "monster.spawn",
			coords: [[132.484,99.898], [131.344,100.766], [130.914,100.102], [132.156,99.297]]
		}]
	}, {
		coords:      [135.758,98.797],  // 1x Bilge Hag (L20) (in _ard_skellig/ard_skellig_01/waterhag_01)
		name:        "bilgehag",
		level:       "#20",
		once:        true,
		after:       "contract.eldberg",
		areas: [{
			name: "monster.spawn",
			coords: [[135.070,97.617], [136.672,98.445], [136.000,99.703], [134.508,98.945]]
		}]
	}, {
		coords:      [142.109,101.016], // 6x-8x Harpy (L19) (in _ard_skellig/ard_skellig_01/harpy_01)
		name:        "harpy",
		level:       "#19",
		after:       "contract.eldberg",
		notDuring:   "sidequest.pearl",
		areas: [{
			name: "monster.spawn",
			coords: [[143.266,100.828], [141.984,103.250], [138.922,101.641], [140.109,99.391]]
		}]
	}, {
		disabled:    true, // Broken, I don't know why
		coords:      [134.164,99.836],  // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_01/wolves_01)
		name:        "whitewolf",
		level:       "#15",
		after:       ["contract.eldberg", "treasurehunt.pearls"],
		areas: [{
			name: "monster.spawn",
			coords: [[135.383,99.852], [135.078,100.813], [132.852,99.898], [133.180,99.023]]
		}]
	}, {
		coords:      [125.672,106.938], // 5x-7x Ekhidna (L19) (in _ard_skellig/ard_skellig_02/siren_01)
		name:        "ekhidna",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[127.313,104.859], [127.313,110.641], [124.875,110.641], [124.875,104.859]]
		}]
	}, {
		coords:      [115.656,105.625], // 2x Bear (L16) (in _ard_skellig/ard_skellig_02/bear_01)
		name:        "bear",
		level:       "#16",
		before:      "mainquest.sunstone",
		areas: [{
			name: "monster.spawn",
			coords: [[116.594,103.875], [116.594,106.500], [113.875,106.500], [113.875,103.875]]
		}]
	}, {
		coords:      [114.125,111.891], // 1x Nightwraith (L15) (in _ard_skellig/ard_skellig_02/wraith_01)
		name:        "nightwraith",
		level:       "#15",
		fromTime:    "#19",
		fromTimeM:   "#30",
		toTime:      "#5",
		areas: [{
			name: "monster.spawn",
			coords: [[116.047,110.625], [114.578,113.875], [112.375,112.828], [113.891,109.328]]
		}]
	}, {
		coords:      [109.172,108.688], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_02/wolf_01)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[110.297,106.859], [110.297,110.453], [108.141,111.563], [108.141,106.875]]
		}]
	}, {
		coords:      [111.000,112.734], // 4x-6x Endrega Drone (L20) (in _ard_skellig/ard_skellig_02/endriga_01)
		name:        "endrega",
		level:       "#20",
		areas: [{
			name: "monster.spawn",
			coords: [[112.063,111.609], [112.063,113.719], [109.766,113.719], [109.766,112.031]]
		}]
	}, {
		coords:      [108.828,105.656], // 1x Bilge Hag (L20) (in _ard_skellig/ard_skellig_02/waterhag_01)
		name:        "bilgehag",
		level:       "#20",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[109.969,104.688], [109.969,106.125], [108.422,106.125], [108.422,104.703]]
		}]
	}, {
		coords:      [119.672,113.078], // 1x Forktail (L18) (in _ard_skellig/ard_skellig_02/basalisk_01)
		name:        "forktail",
		level:       "#18",
		after:       "event.siren",
		areas: [{
			name: "monster.spawn",
			coords: [[121.250,111.453], [120.500,114.906], [118.453,114.906], [118.453,111.453]]
		}]
	}, {
		id:          "event.wild",
		coords:      [116.781,109.047], // 1x Werewolf (L17) (in _ard_skellig/ard_skellig_02/lycan_01)
		name:        "werewolf",
		level:       "#17",
		fromTime:    "#21",
		toTime:      "#5",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[115.859,107.125], [117.844,110.000], [117.297,111.922], [114.609,108.109]]
		}]
	}, {
		coords:      [115.984,108.766], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_02/lycan_01)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[115.859,107.125], [117.844,110.000], [117.297,111.922], [114.609,108.109]]
		}]
	}, {
		coords:      [112.172,104.797], // 1x-2x Drowned Dead (L18) (in _ard_skellig/ard_skellig_02/drowner_01)
		name:        "drowneddead",
		level:       "#18",
		areas: [{
			name: "monster.spawn",
			coords: [[112.906,104.094], [112.906,105.391], [111.484,105.391], [111.484,104.094]]
		}]
	}, {
		coords:      [120.578,109.734], // 1x Bear (L16) (in _ard_skellig/ard_skellig_02/bear_02)
		name:        "bear",
		level:       "#16",
		after:       "event.siren",
		areas: [{
			name: "monster.spawn",
			coords: [[121.922,109.000], [121.922,110.656], [119.250,110.656], [119.250,109.000]]
		}]
	}, {
		coords:      [126.234,122.281], // 4x-6x Mucknixer (L15) (in _ard_skellig/ard_skellig_03/drowner_01)
		name:        "mucknixer",
		level:       "#15",
		cleared:     "blacksmith_pid",
		areas: [{
			name: "monster.spawn",
			coords: [[127.625,121.781], [127.625,124.422], [125.344,124.422], [125.344,121.781]]
		}]
	}, {
		coords:      [135.141,125.563], // 1x Water Hag (L8) (in _ard_skellig/ard_skellig_03/drowner_03)
		name:        "waterhag",
		level:       "#8",
		once:        true,
		after:       "mainquest.skellige",
		notDuring:   "sidequest.gambit", // Only disabled when doing Cerys' path.
		cleared:     "sirenNest",
		areas: [{
			name: "monster.spawn",
			coords: [[136.969,123.906], [134.078,129.063], [131.672,127.688], [134.266,122.594]]
		}]
	}, {
		coords:      [134.016,127.625], // 4x-6x Drowner (L4), 4x-6x Drowner (L9) (in _ard_skellig/ard_skellig_03/drowner_03)
		name:        "drowner",
		level:       "#4 & 9",
		after:       "mainquest.skellige",
		notDuring:   "sidequest.gambit", // Only disabled when doing Cerys' path.
		cleared:     "sirenNest",
		areas: [{
			name: "monster.spawn",
			coords: [[136.969,123.906], [134.078,129.063], [131.672,127.688], [134.266,122.594]]
		}]
	}, {
		coords:      [126.625,117.188], // 5x-7x Ekhidna (L19) (in _ard_skellig/ard_skellig_03/siren_01)
		name:        "ekhidna",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[128.375,114.703], [128.375,120.531], [125.297,120.531], [125.297,114.703]]
		}]
	}, {
		coords:      [122.781,124.031], // 2x Bear (L12) (in _ard_skellig/ard_skellig_03/bear_01)
		name:        "bear",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[123.203,122.125], [123.531,125.734], [122.172,125.969], [122.313,122.438]]
		}]
	}, {
		coords:      [123.828,115.422], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_03/wolf_01)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[124.984,114.188], [124.984,116.781], [122.719,116.781], [122.719,114.188]]
		}]
	}, {
		coords:      [133.945,130.828], // 1x Rabid rock troll (L10) (in _ard_skellig/ard_skellig_03/troll_01)
		name:        "rabidrocktroll",
		level:       "#10",
		once:        true,
		cleared:     "mucknixerNest",
		areas: [{
			name: "monster.spawn",
			coords: [[134.344,130.469], [134.344,131.461], [133.234,131.461], [133.234,130.469]]
		}]
	}, {
		coords:      [107.297,128.828], // 6x-8x Nekker (L12) (in _ard_skellig/ard_skellig_04/nekker_group_01)
		name:        "nekker",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[108.156,129.016], [107.203,129.703], [106.391,128.766], [107.375,127.906]]
		}]
	}, {
		disabled:    true, // Broken, because they used the wrong spawn point tags.
		coords:      [108.742,127.961], // 3x-4x Nekker (L16) (in _ard_skellig/ard_skellig_04/nekker_group_02)
		name:        "nekker",
		level:       "#16",
		areas: [{
			name: "monster.spawn",
			coords: [[109.266,127.305], [109.266,128.523], [108.172,128.523], [108.172,127.305]]
		}]
	}, {
		coords:      [107.633,126.023], // 6x-8x Nekker (L12) (in _ard_skellig/ard_skellig_04/nekker_group_03)
		name:        "nekker",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[108.484,125.953], [108.047,126.758], [107.031,126.305], [107.469,125.422]]
		}]
	}, {
		coords:      [120.875,121.359], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_04/wolf_group_02)
		name:        "whitewolf",
		level:       "#15",
		after:       "contract.heart",
		areas: [{
			name: "monster.spawn",
			coords: [[122.141,119.000], [122.141,124.000], [119.703,124.000], [119.703,119.000]]
		}]
	}, {
		coords:      [116.547,122.781], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_04/wolf_group_03)
		name:        "whitewolf",
		level:       "#15",
		after:       "contract.heart",
		notDuring:   "sidequest.gambit", // Only disabled when doing Hjalmar's path.
		areas: [{
			name: "monster.spawn",
			coords: [[118.063,120.141], [118.063,124.172], [115.547,124.172], [115.547,120.141]]
		}]
	}, {
		coords:      [113.344,122.656], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_04/wolf_group_04)
		name:        "whitewolf",
		level:       "#15",
		after:       "contract.heart",
		areas: [{
			name: "monster.spawn",
			coords: [[115.000,121.219], [115.000,123.859], [112.172,123.859], [112.172,121.219]]
		}]
	}, {
		coords:      [112.047,118.531], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_04/wolf_group_05)
		name:        "whitewolf",
		level:       "#15",
		after:       "contract.heart",
		notDuring:   "sidequest.gambit", // Only disabled when doing Hjalmar's path.
		areas: [{
			name: "monster.spawn",
			coords: [[114.453,119.984], [112.859,121.141], [110.766,118.313], [112.641,117.078]]
		}]
	}, {
		coords:      [114.688,125.000], // 1x Bear (L16) (in _ard_skellig/ard_skellig_04/bear_group_01)
		name:        "bear",
		level:       "#16",
		cleared:     "guardedEkhidna",
		areas: [{
			name: "monster.spawn",
			coords: [[115.109,124.445], [115.109,125.430], [114.078,125.430], [114.078,124.445]]
		}]
	}, {
		coords:      [110.891,124.367], // 1x Cockatrice (L20) (in _ard_skellig/ard_skellig_04/cockatrice_group_01)
		name:        "cockatrice",
		level:       "#20",
		notDuring:   "sidequest.gambit", // Only disabled when doing Hjalmar's path.
		areas: [{
			name: "monster.spawn",
			coords: [[111.773,123.633], [111.773,125.383], [109.844,125.383], [109.844,123.633]]
		}]
	}, {
		coords:      [110.180,127.656], // 1x Werewolf (L32) (in _ard_skellig/ard_skellig_04/lycan_01)
		name:        "werewolf",
		level:       "#32",
		fromTime:    "#21",
		toTime:      "#5",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[111.180,127.531], [110.594,128.633], [109.430,128.008], [110.117,126.875]]
		}]
	}, {
		coords:      [119.563,126.828], // 4x-6x Endrega Drone (L20) (in _ard_skellig/ard_skellig_04/endriagas_group1)
		name:        "endrega",
		level:       "#20",
		after:       "contract.heart",
		areas: [{
			name: "monster.spawn",
			coords: [[120.547,124.578], [121.891,125.844], [121.891,128.344], [120.016,128.813],
			        [117.297,128.609], [117.844,125.219]]
		}]
	}, {
		coords:      [116.563,126.891], // 1x Wyvern (L14) (in _ard_skellig/ard_skellig_04/wyvern_group1)
		name:        "wyvern",
		level:       "#14",
		after:       "contract.heart",
		areas: [{
			name: "monster.spawn",
			coords: [[117.078,127.266], [116.914,127.656], [115.805,127.898], [116.250,125.953], [116.930,126.141]]
		}]
	}, {
		coords:      [98.750,111.203],  // 1x Bear (L12) (in _ard_skellig/ard_skellig_05/bear_group1)
		name:        "bear",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[99.203,110.094], [99.547,112.203], [98.547,113.688], [96.375,111.594], [98.000,110.391]]
		}]
	}, {
		coords:      [105.625,106.672], // 1x Bear (L12) (in _ard_skellig/ard_skellig_05/bear_group2)
		name:        "bear",
		level:       "#12",
		cleared:     "guardedCyclops",
		areas: [{
			name: "monster.spawn",
			coords: [[106.125,104.422], [108.203,105.984], [105.984,109.297], [103.844,107.703]]
		}]
	}, {
		coords:      [103.094,114.266], // 4x-5x Endrega Worker (L9), 3x-4x Endrega Warrior (L11) (in _ard_skellig/ard_skellig_05/endriaga_group1)
		name:        "endrega",
		level:       "#9 & 11",
		areas: [{
			name: "monster.spawn",
			coords: [[104.547,113.047], [104.953,114.047], [102.625,115.938], [100.891,114.125]]
		}]
	}, {
		coords:      [103.063,110.594], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_05/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[103.844,108.594], [105.313,110.297], [102.906,112.172], [101.359,110.359]]
		}]
	}, {
		coords:      [100.828,111.578], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_05/wolves_group2)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[101.031,110.297], [102.078,112.234], [100.063,112.625], [100.016,110.328]]
		}]
	}, {
		coords:      [86.797,129.438],  // 1x Rabid rock troll (L16) (in _ard_skellig/ard_skellig_06/troll_group1)
		name:        "rabidrocktroll",
		level:       "#16",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[87.844,129.016], [87.219,130.594], [85.688,129.922], [86.406,128.328]]
		}]
	}, {
		coords:      [84.875,132.047],  // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_06/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[86.344,131.281], [84.891,134.141], [82.547,132.922], [84.031,130.266]]
		}]
	}, {
		coords:      [88.109,121.703],  // 1x Armored Arachas (L26) (in _ard_skellig/ard_skellig_06/arachas_group1)
		name:        "armoredarachas",
		level:       "#26",
		areas: [{
			name: "monster.spawn",
			coords: [[87.047,119.656], [89.531,120.891], [88.813,123.000], [87.547,123.484], [86.156,122.656],
			        [87.000,121.688]]
		}]
	}, {
		coords:      [86.359,124.000],  // 2x-3x Endrega Drone (L20) (in _ard_skellig/ard_skellig_06/endriagas_group1)
		name:        "endrega",
		level:       "#20",
		areas: [{
			name: "monster.spawn",
			coords: [[85.875,122.547], [87.641,122.984], [87.047,125.406], [85.172,124.875]]
		}]
	}, {
		disabled:    true, // Broken, because spawn points have wrong name.
		coords:      [85.766,126.391],  // 2x-3x Endrega Drone (L20) (in _ard_skellig/ard_skellig_06/endriagas_group2)
		name:        "endrega",
		level:       "#20",
		areas: [{
			name: "monster.spawn",
			coords: [[86.563,125.719], [86.688,126.984], [84.906,127.156], [84.859,125.766]]
		}]
	}, {
		coords:      [83.016,144.156],  // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_07/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[83.641,143.086], [83.641,145.438], [81.734,145.438], [81.734,143.086]]
		}]
	}, {
		coords:      [81.602,143.703],  // 2x-3x Wraith (L23) (in _ard_skellig/ard_skellig_07/wraiths_group1)
		name:        "wraith",
		level:       "#23",
		fromTime:    "#21",
		toTime:      "#5",
		areas: [{
			name: "monster.spawn",
			coords: [[81.945,143.313], [81.945,144.164], [81.211,144.164], [81.211,143.313]]
		}]
	}, {
		coords:      [79.070,142.516],  // 4x-6x Mucknixer (L15) (in _ard_skellig/ard_skellig_07/drowners_group1)
		name:        "mucknixer",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[79.625,141.406], [79.625,144.148], [78.094,144.148], [78.094,141.406]]
		}]
	}, {
		coords:      [78.359,145.523],  // 1x Bear (L16) (in _ard_skellig/ard_skellig_07/bear_group1)
		name:        "bear",
		level:       "#16",
		areas: [{
			name: "monster.spawn",
			coords: [[79.039,145.219], [79.039,146.164], [78.219,146.164], [78.219,145.219]]
		}]
	}, {
		coords:      [80.883,146.563],  // 2x-3x Endrega Drone (L20) (in _ard_skellig/ard_skellig_07/bandit_camp1)
		name:        "endrega",
		level:       "#20",
		cleared:     "guardedLighthouse",
		areas: [{
			name: "monster.spawn",
			coords: [[82.352,145.695], [81.820,147.406], [80.016,147.016], [80.469,145.281]]
		}]
	}, {
		coords:      [80.789,139.172],  // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_07/wolves_group2)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[81.773,138.250], [81.773,140.320], [79.664,140.320], [79.664,138.250]]
		}]
	}, {
		coords:      [81.578,141.836],  // 1x Forktail (L30) (in _ard_skellig/ard_skellig_07/forktail_group1)
		name:        "forktail",
		level:       "#30",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[81.523,140.664], [82.672,141.297], [81.594,143.188], [80.508,142.563]]
		}]
	}, {
		coords:      [90.375,139.641],  // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_08/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[92.344,140.188], [91.750,141.375], [89.547,141.234], [88.422,138.375], [90.516,138.141]]
		}]
	}, {
		coords:      [94.156,142.828],  // 5x-7x Ekhidna (L19) (in _ard_skellig/ard_skellig_08/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[94.875,142.156], [94.875,143.688], [93.453,143.688], [93.453,142.156]]
		}]
	}, {
		coords:      [98.164,154.688],  // 4x-6x Drowned Dead (L18) (in _ard_skellig/ard_skellig_08/drowners_group1)
		name:        "drowneddead",
		level:       "#18",
		areas: [{
			name: "monster.spawn",
			coords: [[98.477,154.117], [98.977,154.344], [98.703,155.664], [98.094,155.664], [97.914,154.250]]
		}]
	}, {
		disabled:    true, // Broken, because the abandoned site/nest fails to enable it.
		coords:      [99.359,147.188],  // 6x-8x Nekker (L12) (in _ard_skellig/ard_skellig_08/nekkers_group1)
		name:        "nekker",
		level:       "#12",
		cleared:     "abandonedBurnedTavernNest",
		areas: [{
			name: "monster.spawn",
			coords: [[100.188,146.219], [100.188,148.203], [98.500,148.203], [98.500,146.219]]
		}]
	}, {
		coords:      [100.559,149.750], // 2x-3x Wraith (L20) (in _ard_skellig/ard_skellig_08/wraiths_group1)
		name:        "wraith",
		level:       "#20",
		areas: [{
			name: "monster.spawn",
			coords: [[100.488,149.477], [100.816,149.691], [100.598,150.027], [100.266,149.844]]
		}]
	}, {
		coords:      [95.172,139.594],  // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_09/wolf_01)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[94.336,138.477], [96.438,139.438], [96.508,140.977], [93.680,139.570]]
		}]
	}, {
		coords:      [98.070,137.242],  // 2x Bear (L12) (in _ard_skellig/ard_skellig_09/bear_01)
		name:        "bear",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[98.648,136.094], [98.648,138.422], [97.086,138.227], [97.766,136.094]]
		}]
	}, {
		coords:      [101.680,134.211], // 6x-8x Harpy (L13) (in _ard_skellig/ard_skellig_09/harpies_02)
		name:        "harpy",
		level:       "#13",
		notDuring:   "sidequest.blade",
		areas: [{
			name: "monster.spawn",
			coords: [[102.656,133.570], [101.664,135.875], [100.781,134.492], [101.094,133.531], [101.828,133.242]]
		}]
	}, {
		disabled:    true, // Gets disabled when harpyNest gets cleared, so we count it as part of the nest.
		coords:      [99.063,134.016],  // 6x-8x Harpy (L13) (in _ard_skellig/ard_skellig_09/harpies_01)
		name:        "harpy",
		level:       "#13",
		notDuring:   "sidequest.blade",
		uncleared:   "harpyNest",
		areas: [{
			name: "monster.spawn",
			coords: [[99.984,133.703], [100.188,134.227], [99.953,134.727], [99.063,135.031], [98.680,134.516],
			        [98.773,133.758]]
		}]
	}, {
		coords:      [110.484,135.875], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_10/white_wolf_01)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[109.250,137.625], [108.516,134.922], [113.625,134.875]]
		}]
	}, {
		coords:      [117.094,139.703], // 1x Bear (L12) (in _ard_skellig/ard_skellig_10/bear_01)
		name:        "bear",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[118.203,139.500], [117.719,139.813], [116.984,140.047], [116.250,139.797], [116.500,139.500]]
		}]
	}, {
		coords:      [117.461,132.891], // 1x Warg (L8), 6x Wolf (L5) (in _ard_skellig/ard_skellig_10/wolf_01)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[118.094,134.336], [115.547,133.250], [116.703,131.945], [117.945,131.805], [118.742,132.391]]
		}]
	}, {
		coords:      [120.156,136.438], // 1x Warg (L8), 6x Wolf (L5) (in _ard_skellig/ard_skellig_10/wolf_02)
		name:        "wolf",
		level:       "#5 & 8",
		after:       ["contract.heart", "contract.missing"],
		areas: [{
			name: "monster.spawn",
			coords: [[121.281,134.609], [121.094,136.844], [119.047,138.234], [118.328,138.047], [119.656,135.266]]
		}]
	}, {
		coords:      [109.969,140.453], // 1x Cyclops (L21) (in _ard_skellig/ard_skellig_10/cyclop_group1)
		name:        "cyclops",
		level:       "#21",
		once:        true,
		after:       "contract.dragon",
		areas: [{
			name: "monster.spawn",
			coords: [[110.688,137.922], [113.781,141.781], [107.906,142.750], [106.953,139.625]]
		}]
	}, {
		coords:      [120.844,139.492], // 4x-6x Devourer (L13) (in _ard_skellig/ard_skellig_10/rotfiends_group1)
		name:        "devourer",
		level:       "#13",
		after:       "contract.missing",
		areas: [{
			name: "monster.spawn",
			coords: [[120.242,138.422], [121.703,138.289], [122.031,139.375], [121.578,140.422], [119.148,139.836]]
		}]
	}, {
		coords:      [120.023,140.945], // 1x Earth Elemental (L27) (in _ard_skellig/ard_skellig_10/elemental_group1)
		name:        "earthelemental",
		level:       "#27",
		once:        true,
		after:       "contract.missing",
		areas: [{
			name: "monster.spawn",
			coords: [[120.641,140.555], [120.766,141.586], [120.180,141.617], [119.648,141.289], [119.547,140.836],
			        [119.742,140.516]]
		}]
	}, {
		coords:      [139.531,126.359], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_11/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		notDuring:   "sidequest.gambit", // Only disabled when doing Cerys' path.
		areas: [{
			name: "monster.spawn",
			coords: [[141.047,127.266], [138.719,128.391], [137.484,125.547], [140.188,124.516]]
		}]
	}, {
		coords:      [138.094,122.531], // 4x-6x Mucknixer (L15) (in _ard_skellig/ard_skellig_11/drowners_group1)
		name:        "mucknixer",
		level:       "#15",
		after:       "contract.muire",
		notDuring:   "sidequest.gambit", // Only disabled when doing Cerys' path.
		areas: [{
			name: "monster.spawn",
			coords: [[139.344,121.375], [138.359,123.234], [136.984,122.516], [138.016,120.719]]
		}]
	}, {
		coords:      [143.234,119.359], // 4x-6x Mucknixer (L15) (in _ard_skellig/ard_skellig_11/drowners_group2)
		name:        "mucknixer",
		level:       "#15",
		after:       "contract.muire",
		notDuring:   "sidequest.gambit", // Only disabled when doing Cerys' path.
		areas: [{
			name: "monster.spawn",
			coords: [[144.172,119.547], [142.781,120.734], [141.641,119.406], [143.125,118.328]]
		}]
	}, {
		coords:      [122.695,136.891], // 1x Forktail (L18) (in _ard_skellig/ard_skellig_12/forktail)
		name:        "forktail",
		level:       "#18",
		after:       "contract.missing",
		areas: [{
			name: "monster.spawn",
			coords: [[123.680,135.961], [123.891,137.875], [121.914,138.047], [121.797,136.180]]
		}]
	}, {
		disabled:    true, // Broken, because Fayrlund races enable it only when loosing a race. Wolves will be enabled then for only one single second, then get disabled again.
		coords:      [123.688,133.813], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_12/wolf_01)
		name:        "whitewolf",
		level:       "#15",
		after:       "sidequest.ps_fayrlund",
		areas: [{
			name: "monster.spawn",
			coords: [[124.609,132.563], [124.609,135.391], [122.656,135.391], [122.656,132.563]]
		}]
	}, {
		coords:      [134.906,143.797], // 6x-8x Nekker (L12) (in _ard_skellig/ard_skellig_12/nekker_01)
		name:        "nekker",
		level:       "#12",
		notDuring:   "sidequest.blade",
		areas: [{
			name: "monster.spawn",
			coords: [[133.063,142.594], [134.750,142.906], [136.563,142.891], [136.984,143.047],
			        [137.063,144.484], [135.578,145.406], [134.031,144.891], [132.203,143.750],
			        [132.453,143.156]]
		}]
	}, {
		coords:      [140.906,131.375], // 1x Rabid rock troll (L10) (in _ard_skellig/ard_skellig_12/troll_01)
		name:        "rabidrocktroll",
		level:       "#10",
		once:        true,
		after:       "sidequest.disturbed",
		areas: [{
			name: "monster.spawn",
			coords: [[140.750,130.297], [142.500,132.266], [141.328,133.047], [139.672,130.969]]
		}]
	}, {
		coords:      [126.859,143.781], // 2x-3x Endrega Drone (L20) (in _ard_skellig/ard_skellig_12/endriga_01)
		name:        "endrega",
		level:       "#20",
		areas: [{
			name: "monster.spawn",
			coords: [[128.172,143.750], [126.594,145.297], [124.047,141.672], [124.625,140.828], [126.188,140.953]]
		}]
	}, {
		coords:      [126.281,142.375], // 1x Armored Arachas (L26) (in _ard_skellig/ard_skellig_12/endriga_01b)
		name:        "armoredarachas",
		level:       "#26",
		areas: [{
			name: "monster.spawn",
			coords: [[127.656,143.156], [126.547,144.078], [125.016,141.750], [126.297,141.203]]
		}]
	}, {
		coords:      [137.656,146.813], // 2x Bear (L12) (in _ard_skellig/ard_skellig_12/bear_01)
		name:        "bear",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[138.750,144.531], [140.094,146.906], [136.813,148.984], [135.781,147.266]]
		}]
	}, {
		coords:      [138.031,136.344], // 1x Bear (L12) (in _ard_skellig/ard_skellig_12/bear_02)
		name:        "bear",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[138.328,133.391], [139.844,138.703], [137.875,139.500], [136.313,133.922]]
		}]
	}, {
		disabled:    true, // He doesn't spawn in NextGen and Remastered. I don't know why.
		coords:      [140.281,142.031], // 1x Cyclops (L21) (in _ard_skellig/ard_skellig_12/cyclops_01)
		name:        "cyclops",
		level:       "#21",
		once:        true,
		after:       "contract.miners",
		areas: [{
			name: "monster.spawn",
			coords: [[141.563,141.359], [141.797,142.844], [139.453,143.672], [139.188,141.406]]
		}]
	}, {
		coords:      [123.797,139.391], // 1x Cyclops (L21) (in _ard_skellig/ard_skellig_12/cyclops_02)
		name:        "cyclops",
		level:       "#21",
		once:        true,
		after:       "contract.missing",
		areas: [{
			name: "monster.spawn",
			coords: [[125.703,139.984], [122.641,140.875], [122.391,138.531], [124.547,138.250]]
		}]
	}, {
		coords:      [129.297,141.016], // 6x-8x Nekker (L12) (in _ard_skellig/ard_skellig_12/nekker_02)
		name:        "nekker",
		level:       "#12",
		cleared:     "deadGryphonCamp",
		areas: [{
			name: "monster.spawn",
			coords: [[131.656,142.281], [129.031,142.547], [128.141,141.672], [127.594,140.156], [129.406,138.984]]
		}]
	}, {
		disabled:    true, // Broken, because Kaer Trolde races never enable it.
		coords:      [130.883,135.266], // 6x-8x Nekker (L12) (in _ard_skellig/ard_skellig_12/nekker_03)
		name:        "nekker",
		level:       "#12",
		after:       "sidequest.ps_trolde",
		areas: [{
			name: "monster.spawn",
			coords: [[130.945,134.547], [131.703,134.859], [131.445,135.484], [130.813,135.883],
			        [130.164,135.789], [130.234,135.313]]
		}]
	}, {
		coords:      [136.953,127.516], // 6x-8x Harpy (L13) (in _ard_skellig/ard_skellig_12/harpy_group1)
		name:        "harpy",
		level:       "#13",
		notDuring:   "sidequest.gambit", // Only disabled when doing Cerys' path.
		cleared:     "guardedWyvern",
		areas: [{
			name: "monster.spawn",
			coords: [[138.203,126.641], [138.203,128.906], [135.188,128.906], [135.188,127.922], [135.984,126.641]]
		}]
	}, {
		coords:      [142.406,143.875], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_13/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[143.109,142.672], [144.125,144.859], [141.797,145.281], [140.781,143.234]]
		}]
	}, {
		coords:      [149.625,146.125], // 4x-6x Endrega Drone (L20) (in _ard_skellig/ard_skellig_13/endriagas_group1)
		name:        "endrega",
		level:       "#20",
		areas: [{
			name: "monster.spawn",
			coords: [[149.828,144.250], [150.813,144.250], [151.453,148.250], [149.156,147.797], [147.625,146.172]]
		}]
	}, {
		disabled:    true, // Broken, I don't know why.
		coords:      [155.422,137.547], // 6x-8x Harpy (L19) (in _ard_skellig/ard_skellig_13/harpy_group2)
		name:        "harpy",
		level:       "#19",
		cleared:     "guardedIceElemental",
		areas: [{
			name: "monster.spawn",
			coords: [[156.188,136.391], [157.813,139.516], [156.063,141.703], [155.281,141.828], [153.375,137.703]]
		}]
	}, {
		coords:      [143.063,146.750], // 1x Cyclops (L21) (in _ard_skellig/ard_skellig_13/cyclop_group1)
		name:        "cyclops",
		level:       "#21",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[141.656,146.281], [142.953,145.750], [144.266,145.734], [144.703,146.938], [142.172,147.938]]
		}]
	}, {
		coords:      [145.719,133.516], // 6x-8x Harpy (L19) (in _ard_skellig/ard_skellig_13/harpy_group3)
		name:        "harpy",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[143.859,133.453], [146.391,131.703], [147.609,133.484], [145.203,135.203]]
		}]
	}, {
		coords:      [150.813,142.563], // 2x-3x Wraith (L23) (in _ard_skellig/ard_skellig_13/wraiths_group1)
		name:        "wraith",
		level:       "#23",
		fromTime:    "#21",
		toTime:      "#5",
		areas: [{
			name: "monster.spawn",
			coords: [[151.000,141.922], [151.844,142.875], [150.609,143.750], [149.922,142.672]]
		}]
	}, {
		disabled:    true, // They don't spawn in NextGen and Remastered. I don't know why.
		coords:      [144.078,141.391], // 5x-6x Nekker (L18) (in _ard_skellig/ard_skellig_13/nekker_group1)
		name:        "nekker",
		level:       "#18",
		underground: true,
		entrances:   "miners_cave",
		after:       "contract.miners",
		areas: [{
			name: "monster.spawn",
			coords: [[144.938,140.641], [144.938,142.391], [143.234,142.391], [143.234,140.641]]
		}]
	}, {
		coords:      [150.313,160.844], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_14/wolf_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[151.891,161.422], [149.313,162.469], [148.500,160.266], [151.219,159.328]]
		}]
	}, {
		coords:      [152.906,151.563], // 2x-3x Endrega Drone (L20) (in _ard_skellig/ard_skellig_14/endriagas_group1)
		name:        "endrega",
		level:       "#20",
		areas: [{
			name: "monster.spawn",
			coords: [[154.078,154.156], [152.844,154.875], [152.453,153.109], [151.391,150.031],
			        [152.828,150.016], [154.234,150.563], [153.438,152.609]]
		}]
	}, {
		coords:      [146.828,147.906], // 2x-3x Endrega Drone (L20) (in _ard_skellig/ard_skellig_14/endriagas_group2)
		name:        "endrega",
		level:       "#20",
		areas: [{
			name: "monster.spawn",
			coords: [[146.781,146.203], [148.813,148.203], [149.234,149.500], [146.203,148.859], [144.859,147.828]]
		}]
	}, {
		coords:      [147.375,152.922], // 6x-8x Harpy (L13), 2x-3x Erynia (L13) (in _ard_skellig/ard_skellig_14/harpy_group1)
		name:        "erynia",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[148.594,151.500], [149.172,154.047], [146.234,154.703], [145.625,151.734]]
		}]
	}, {
		coords:      [148.500,156.953], // 6x-8x Harpy (L13) (in _ard_skellig/ard_skellig_14/harpy_group2)
		name:        "harpy",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[149.438,155.750], [150.234,158.000], [146.641,159.328], [145.781,156.969]]
		}]
	}, {
		coords:      [149.875,163.875], // 2x-3x Wraith (L16) (in _ard_skellig/ard_skellig_14/wraiths_group1)
		name:        "wraith",
		level:       "#16",
		fromTime:    "#21",
		toTime:      "#5",
		areas: [{
			name: "monster.spawn",
			coords: [[150.688,162.891], [151.516,164.813], [149.156,165.813], [148.281,163.703]]
		}]
	}, {
		coords:      [156.766,162.734], // 2x-3x Wraith (L23) (in _ard_skellig/ard_skellig_14/wraiths_group2)
		name:        "wraith",
		level:       "#23",
		fromTime:    "#21",
		toTime:      "#5",
		cleared:     "giantsFootCamp",
		areas: [{
			name: "monster.spawn",
			coords: [[157.609,161.906], [157.859,163.578], [155.609,163.781], [155.344,162.094]]
		}]
	}, {
		coords:      [125.313,159.969], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_15/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[126.453,159.281], [126.594,162.266], [124.891,161.922], [123.953,160.453], [124.172,158.047],
			        [125.266,157.594]]
		}]
	}, {
		coords:      [130.297,156.250], // 4x-6x Endrega Drone (L20) (in _ard_skellig/ard_skellig_15/endriagas_group1)
		name:        "endrega",
		level:       "#20",
		areas: [{
			name: "monster.spawn",
			coords: [[132.672,157.688], [128.891,159.328], [127.453,154.953], [131.391,153.547]]
		}]
	}, {
		coords:      [137.500,152.734], // 6x-8x Harpy (L19) (in _ard_skellig/ard_skellig_15/harpy_group1)
		name:        "harpy",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[139.000,151.797], [138.516,154.203], [136.094,153.641], [136.578,151.000]]
		}]
	}, {
		coords:      [134.063,152.438], // 6x-8x Harpy (L19) (in _ard_skellig/ard_skellig_15/harpy_group2)
		name:        "harpy",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[135.516,151.359], [135.313,153.844], [132.688,153.453], [132.906,150.906]]
		}]
	}, {
		coords:      [139.078,149.547], // 6x-8x Harpy (L19) (in _ard_skellig/ard_skellig_15/harpy_group3)
		name:        "harpy",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[140.844,149.969], [138.703,151.078], [137.422,149.156], [139.516,148.047]]
		}]
	}, {
		coords:      [140.906,154.594], // 1x Wyvern (L14) (in _ard_skellig/ard_skellig_15/wyverns_group1)
		name:        "wyvern",
		level:       "#14",
		areas: [{
			name: "monster.spawn",
			coords: [[141.922,153.906], [141.641,155.703], [139.734,155.328], [140.094,153.422]]
		}]
	}, {
		coords:      [131.734,160.406], // 2x-3x Endrega Drone (L20) (in _ard_skellig/ard_skellig_15/endriagas_group2)
		name:        "endrega",
		level:       "#20",
		areas: [{
			name: "monster.spawn",
			coords: [[133.109,159.484], [132.547,161.953], [130.781,161.859], [129.438,161.016], [129.625,158.391]]
		}]
	}, {
		coords:      [130.578,160.094], // 1x Venomous Arachas (L31) (in _ard_skellig/ard_skellig_15/endriagas_group2)
		name:        "venomousarachas",
		level:       "#31",
		areas: [{
			name: "monster.spawn",
			coords: [[133.109,159.484], [132.547,161.953], [130.781,161.859], [129.438,161.016], [129.625,158.391]]
		}]
	}, {
		coords:      [115.922,154.414], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_16/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[117.313,153.555], [117.219,155.398], [114.516,155.289], [114.625,153.453]]
		}]
	}, {
		coords:      [120.516,156.406], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_16/wolves_group2)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[123.234,156.953], [121.891,158.563], [117.625,156.031], [118.828,154.078]]
		}]
	}, {
		coords:      [113.281,155.391], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_16/wolves_group3)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[114.844,155.969], [113.422,157.109], [111.609,154.813], [113.219,153.531]]
		}]
	}, {
		coords:      [116.281,151.609], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_16/wolves_group4)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[117.203,150.391], [117.203,153.094], [115.422,153.094], [115.422,150.391]]
		}]
	}, {
		coords:      [119.500,152.141], // 1x Bear (L16) (in _ard_skellig/ard_skellig_16/bear_group1)
		name:        "bear",
		level:       "#16",
		areas: [{
			name: "monster.spawn",
			coords: [[119.344,153.031], [118.500,151.641], [119.609,151.000], [120.391,152.516]]
		}]
	}, {
		coords:      [122.078,152.219], // 1x Bear (L16) (in _ard_skellig/ard_skellig_16/bear_group2)
		name:        "bear",
		level:       "#16",
		areas: [{
			name: "monster.spawn",
			coords: [[122.141,151.125], [123.125,152.063], [122.063,153.375], [120.922,152.297]]
		}]
	}, {
		coords:      [107.078,148.750], // 1x Bear (L16) (in _ard_skellig/ard_skellig_16/bear_group3)
		name:        "bear",
		level:       "#16",
		areas: [{
			name: "monster.spawn",
			coords: [[108.000,148.953], [106.984,149.797], [106.188,148.578], [106.922,147.922]]
		}]
	}, {
		coords:      [115.922,148.469], // 1x Wyvern (L14) (in _ard_skellig/ard_skellig_16/wyverns_group1)
		name:        "wyvern",
		level:       "#14",
		areas: [{
			name: "monster.spawn",
			coords: [[116.719,149.563], [114.750,149.234], [115.000,147.438], [116.922,147.750]]
		}]
	}, {
		coords:      [111.281,152.203], // 1x Wyvern (L14) (in _ard_skellig/ard_skellig_16/wyverns_group2)
		name:        "wyvern",
		level:       "#14",
		areas: [{
			name: "monster.spawn",
			coords: [[112.703,152.781], [111.016,153.734], [109.750,151.750], [111.578,150.688]]
		}]
	}, {
		disabled:    true, // They don't spawn in NextGen and Remastered. I don't know why.
		coords:      [124.016,150.375], // 4x-6x Mucknixer (L15) (in _ard_skellig/ard_skellig_16/drowners_group1)
		name:        "mucknixer",
		level:       "#15",
		after:       "treasurehunt.praised",
		areas: [{
			name: "monster.spawn",
			coords: [[124.781,150.063], [124.594,151.266], [122.969,151.063], [123.063,148.875]]
		}]
	}, {
		coords:      [114.094,145.266], // 6x-8x Nekker (L12) (in _ard_skellig/ard_skellig_16/nekkers_group1)
		name:        "nekker",
		level:       "#12",
		after:       "event.woe",
		notDuring:   "contract.wanted",
		areas: [{
			name: "monster.spawn",
			coords: [[115.203,146.016], [113.188,146.391], [112.750,144.500], [114.891,144.203]]
		}]
	}, {
		coords:      [117.453,146.813], // 6x-8x Nekker (L12) (in _ard_skellig/ard_skellig_16/nekkers_group2)
		name:        "nekker",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[116.375,147.453], [116.531,145.688], [118.563,146.000], [118.406,147.781]]
		}]
	}, {
		coords:      [110.281,147.516], // 6x-8x Nekker (L12) (in _ard_skellig/ard_skellig_16/nekkers_group3)
		name:        "nekker",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[110.438,146.188], [111.625,147.641], [110.141,148.906], [108.875,147.156]]
		}]
	}, {
		coords:      [109.063,149.063], // 3x-4x Nekker (L12) (in _ard_skellig/ard_skellig_16/nekkers_group4)
		name:        "nekker",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[110.406,149.422], [108.984,150.563], [107.703,148.750], [109.094,147.594]]
		}]
	}, {
		coords:      [107.891,147.281], // 6x-8x Nekker (L12) (in _ard_skellig/ard_skellig_16/nekkers_group5)
		name:        "nekker",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[108.984,147.500], [107.703,148.578], [106.547,147.047], [108.078,145.984]]
		}]
	}, {
		coords:      [104.906,149.172], // 6x-8x Nekker (L12) (in _ard_skellig/ard_skellig_16/nekkers_group6)
		name:        "nekker",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[105.828,147.203], [105.828,150.531], [103.797,150.531], [103.797,147.203]]
		}]
	}, {
		coords:      [109.828,154.859], // 5x-6x Nekker (L18) (in _ard_skellig/ard_skellig_16/nekkers_group2_aard_skellig)
		name:        "nekker",
		level:       "#18",
		notDuring:   "contract.wanted",
		areas: [{
			name: "monster.spawn",
			coords: [[110.406,154.172], [110.406,155.703], [109.125,155.703], [109.125,154.172]]
		}]
	}, {
		coords:      [119.563,168.297], // 5x-7x Ekhidna (L19) (in _ard_skellig/ard_skellig_17/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[120.516,166.516], [121.828,168.438], [118.688,170.281], [117.469,168.234]]
		}]
	}, {
		coords:      [114.297,170.047], // 5x-7x Ekhidna (L19) (in _ard_skellig/ard_skellig_17/sirens_group2)
		name:        "ekhidna",
		level:       "#19",
		after:       "sidequest.taken",
		areas: [{
			name: "monster.spawn",
			coords: [[116.344,168.031], [117.609,171.266], [114.719,172.688], [114.063,172.109], [113.156,169.406]]
		}]
	}, {
		coords:      [117.016,163.141], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_17/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[118.063,161.547], [118.063,165.016], [115.969,165.016], [115.969,161.547]]
		}]
	}, {
		coords:      [114.797,159.469], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_17/wolves_group2)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[116.344,158.344], [116.688,159.938], [113.469,160.813], [113.000,159.047]]
		}]
	}, {
		coords:      [120.672,161.734], // 1x-2x Tangalore (L19) (in _ard_skellig/ard_skellig_17/foglings_group1)
		name:        "tangalore",
		level:       "#19",
		notDuring:   "mainquest.echoes",
		areas: [{
			name: "monster.spawn",
			coords: [[121.641,161.359], [121.391,162.688], [120.219,162.656], [119.672,162.063], [119.750,161.203],
			        [120.453,160.688], [121.109,160.984]]
		}]
	}, {
		coords:      [122.563,161.906], // 1x-2x Tangalore (L19) (in _ard_skellig/ard_skellig_17/foglings_group2)
		name:        "tangalore",
		level:       "#19",
		notDuring:   "mainquest.echoes",
		areas: [{
			name: "monster.spawn",
			coords: [[121.688,162.266], [121.875,160.953], [122.859,161.031], [123.406,161.625], [123.375,162.438],
			        [122.875,162.844], [122.234,162.766]]
		}]
	}, {
		coords:      [121.484,163.875], // 1x-2x Tangalore (L19) (in _ard_skellig/ard_skellig_17/foglings_group3)
		name:        "tangalore",
		level:       "#19",
		notDuring:   "mainquest.echoes",
		areas: [{
			name: "monster.spawn",
			coords: [[122.203,162.906], [122.594,163.875], [122.141,164.703], [121.141,164.984], [120.406,164.641],
			        [120.375,163.922], [120.797,163.031]]
		}]
	}, {
		coords:      [118.938,160.516], // 1x-2x Tangalore (L19) (in _ard_skellig/ard_skellig_17/foglings_group4)
		name:        "tangalore",
		level:       "#19",
		notDuring:   "mainquest.echoes",
		areas: [{
			name: "monster.spawn",
			coords: [[119.938,160.391], [119.438,161.719], [118.422,161.297], [117.953,160.625], [118.219,159.875],
			        [118.875,159.500], [119.563,159.844]]
		}]
	}, {
		coords:      [145.016,166.406], // 4x-6x Drowned Dead (L18) (in _ard_skellig/ard_skellig_18/drowners_group3)
		name:        "drowneddead",
		level:       "#18",
		areas: [{
			name: "monster.spawn",
			coords: [[145.125,165.422], [146.047,166.844], [144.969,167.625], [144.172,166.250]]
		}]
	}, {
		coords:      [142.891,168.813], // 4x-6x Drowned Dead (L18) (in _ard_skellig/ard_skellig_18/drowners_group4)
		name:        "drowneddead",
		level:       "#18",
		notDuring:   "sidequest.blade",
		areas: [{
			name: "monster.spawn",
			coords: [[143.688,168.922], [142.906,170.156], [141.578,169.219], [142.375,167.891]]
		}]
	}, {
		coords:      [124.359,167.516], // 4x-6x Drowned Dead (L18) (in _ard_skellig/ard_skellig_18/drowners_group5)
		name:        "drowneddead",
		level:       "#18",
		areas: [{
			name: "monster.spawn",
			coords: [[125.516,167.547], [124.563,168.984], [123.047,167.938], [124.047,166.484]]
		}]
	}, {
		coords:      [140.750,168.250], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_18/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[141.531,167.672], [141.266,169.141], [140.000,169.078], [140.266,167.406]]
		}]
	}, {
		coords:      [136.578,167.172], // 7x White Wolf (L15) (in _ard_skellig/ard_skellig_18/wolves_group2)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[137.594,166.453], [137.047,168.266], [135.484,167.906], [136.234,166.109]]
		}]
	}, {
		coords:      [133.016,173.102], // 6x-8x Harpy (L13), 2x-3x Erynia (L13) (in _ard_skellig/ard_skellig_18/harpy_group1)
		name:        "erynia",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[132.375,171.758], [134.406,173.031], [133.719,174.383], [131.617,173.273]]
		}]
	}, {
		coords:      [132.234,164.797], // 8x-10x Endrega Warrior (L11) (in _ard_skellig/ard_skellig_18/endriagas_group1)
		name:        "endrega",
		level:       "#11",
		areas: [{
			name: "monster.spawn",
			coords: [[134.438,165.219], [132.750,167.344], [129.797,164.422], [131.641,162.500]]
		}]
	}, {
		coords:      [128.703,163.594], // 4x-5x Endrega Warrior (L11) (in _ard_skellig/ard_skellig_18/endriagas_group2)
		name:        "endrega",
		level:       "#11",
		areas: [{
			name: "monster.spawn",
			coords: [[130.172,162.266], [130.172,165.109], [127.094,165.000], [127.094,161.922]]
		}]
	}, {
		coords:      [138.172,173.906], // 6x-8x Harpy (L13) (in _ard_skellig/ard_skellig_18/harpy_group2)
		name:        "harpy",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[138.953,173.047], [139.063,174.813], [137.313,174.922], [137.125,173.109]]
		}]
	}, {
		coords:      [142.641,165.203], // 1x Bear (L16) (in _ard_skellig/ard_skellig_18/bear_group1)
		name:        "bear",
		level:       "#16",
		areas: [{
			name: "monster.spawn",
			coords: [[142.359,164.141], [143.594,164.781], [143.016,166.141], [141.688,165.516]]
		}]
	}, {
		coords:      [59.242,209.961],  // 1x Armored Arachas (L23) (in _faroe/faroe_01/arachas_group1)
		name:        "armoredarachas",
		level:       "#23",
		areas: [{
			name: "monster.spawn",
			coords: [[60.328,211.203], [58.078,211.063], [58.367,208.602], [60.125,208.945]]
		}]
	}, {
		coords:      [59.883,205.945],  // 4x-5x Endrega Warrior (L11) (in _faroe/faroe_01/endriagas_group1)
		name:        "endrega",
		level:       "#11",
		areas: [{
			name: "monster.spawn",
			coords: [[61.430,205.781], [59.242,207.344], [58.281,206.727], [59.750,204.906], [60.859,205.102]]
		}]
	}, {
		// TODO: Check in redkit 5 if there is a condition that has to be met for those to spawn. When I first got
		//       here in my playthrough, they were missing. Later they showed up.
		coords:      [59.266,200.828],  // 4x-5x Endrega Warrior (L11) (in _faroe/faroe_01/endriagas_group2)
		name:        "endrega",
		level:       "#11",
		areas: [{
			name: "monster.spawn",
			coords: [[60.156,199.922], [59.953,201.891], [58.703,201.500], [58.453,200.703], [58.875,199.766]]
		}]
	}, {
		coords:      [63.125,196.828],  // 4x-5x Endrega Warrior (L11) (in _faroe/faroe_01/endriagas_group3)
		name:        "endrega",
		level:       "#11",
		notBefore:   "event.hemdall",
		areas: [{
			name: "monster.spawn",
			coords: [[63.031,195.688], [63.516,196.281], [63.828,197.688], [63.172,197.984], [62.297,196.469]]
		}]
	}, {
		coords:      [66.063,196.359],  // 6x-8x Harpy (L13) (in _faroe/faroe_01/harpy_group1)
		name:        "harpy",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[65.594,195.063], [66.906,195.188], [67.406,197.234], [65.672,198.109], [64.984,195.719]]
		}]
	}, {
		coords:      [57.781,198.266],  // 6x-8x Harpy (L13) (in _faroe/faroe_01/harpy_group2)
		name:        "harpy",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[58.859,197.031], [58.859,199.625], [56.234,199.625], [56.234,197.031]]
		}]
	}, {
		coords:      [60.172,194.188],  // 7x White Wolf (L15) (in _faroe/faroe_01/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[61.172,193.969], [60.313,195.422], [59.656,195.156], [59.266,193.469], [60.578,193.313]]
		}]
	}, {
		coords:      [59.672,198.563],  // 7x White Wolf (L15) (in _faroe/faroe_01/wolves_group2)
		name:        "whitewolf",
		level:       "#15",
		after:       "sidequest.flesh",
		areas: [{
			name: "monster.spawn",
			coords: [[60.016,197.641], [60.359,199.484], [59.609,199.531], [59.000,199.422], [59.203,198.359],
			        [59.094,197.656], [59.703,197.438]]
		}]
	}, {
		coords:      [58.164,195.789],  // 4x-6x Drowned Dead (L18) (in _faroe/faroe_01/drowners_group1)
		name:        "drowneddead",
		level:       "#18",
		areas: [{
			name: "monster.spawn",
			coords: [[58.789,194.758], [58.977,196.781], [57.625,196.914], [57.453,194.859]]
		}]
	}, {
		// TODO: In redkit 4, from my understanding this encounter should get disabled at the end of The Price of Honor.
		//       In my playthrough, they were gone after starting the quest already. Check in redkit 5 if there is a change.
		coords:      [63.148,206.555],  // 4x-6x Drowned Dead (L18) (in _faroe/faroe_01/drowners_group2)
		name:        "drowneddead",
		level:       "#18",
		notAfter:    "sidequest.price",
		areas: [{
			name: "monster.spawn",
			coords: [[63.594,205.406], [64.328,206.086], [62.688,207.898], [62.055,207.250]]
		}]
	}, {
		coords:      [62.633,194.680],  // 1x Cyclops (L21) (in _faroe/faroe_01/cyclop_group1)
		name:        "cyclops",
		level:       "#21",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[63.719,195.297], [61.461,195.297], [61.461,194.070], [63.719,194.070]]
		}]
	}, {
		coords:      [61.383,210.188],  // 1x Wyvern (L14) (in _faroe/faroe_01/wyverns_group1)
		name:        "wyvern",
		level:       "#14",
		notDuring:   "sidequest.price",
		areas: [{
			name: "monster.spawn",
			coords: [[62.375,209.227], [62.375,211.281], [60.555,211.281], [60.484,209.227]]
		}]
	}, {
		coords:      [60.828,181.500],  // 4x-5x Endrega Warrior (L11) (in _faroe/faroes_02/endriagas_group1)
		name:        "endrega",
		level:       "#11",
		areas: [{
			name: "monster.spawn",
			coords: [[61.594,180.359], [61.250,182.141], [60.734,182.828], [59.609,182.375], [60.359,181.516],
			        [60.578,180.281]]
		}]
	}, {
		coords:      [58.719,190.984],  // 6x-8x Harpy (L19) (in _faroe/faroes_02/harpy_group1)
		name:        "harpy",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[59.000,189.516], [60.109,190.656], [58.047,192.703], [56.875,191.516]]
		}]
	}, {
		coords:      [62.594,175.359],  // 10x-14x Ekhidna (L19) (in _faroe/faroes_02/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[61.563,172.688], [65.734,174.313], [64.547,178.766], [59.688,176.938]]
		}]
	}, {
		coords:      [59.984,183.984],  // 7x White Wolf (L15) (in _faroe/faroes_02/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[61.313,183.656], [60.156,185.375], [58.688,184.359], [59.875,182.781]]
		}]
	}, {
		coords:      [59.609,187.125],  // 7x White Wolf (L15) (in _faroe/faroes_02/wolves_group2)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[60.063,185.750], [61.000,188.031], [59.141,188.750], [58.172,186.313]]
		}]
	}, {
		coords:      [65.859,180.328],  // 5x-7x Ekhidna (L19) (in _faroe/faroes_02/sirens_group2)
		name:        "ekhidna",
		level:       "#19",
		//cleared:     "guardedCyclops2", // Disabling doesn't work, because of creatures group name mismatch. Encounter is always enabled.
		areas: [{
			name: "monster.spawn",
			coords: [[66.125,182.188], [64.281,179.891], [66.328,178.469], [67.906,181.109]]
		}]
	}, {
		coords:      [63.117,182.289],  // 1x Rabid rock troll (L16) (in _faroe/faroes_02/troll_group1)
		name:        "rabidrocktroll",
		level:       "#16",
		once:        true,
		underground: true,
		entrances:   "faroe_troll_cave"
	}, {
		coords:      [64.000,183.219],  // 1x Ice Troll (L26) (in _faroe/faroes_02/troll_group2)
		name:        "icetroll",
		level:       "#26",
		once:        true,
		underground: true,
		entrances:   "faroe_troll_cave"
	}, {
		coords:      [125.043,222.805], // 7x White Wolf (L15) (in _hindarsfjall/hindarsfjall_01/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[126.141,222.297], [126.141,223.289], [124.086,223.289], [124.086,222.297]]
		}]
	}, {
		coords:      [120.234,220.547], // 4x-6x Mucknixer (L15) (in _hindarsfjall/hindarsfjall_01/drowners_group1)
		name:        "mucknixer",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[120.703,219.820], [120.703,221.820], [119.680,221.820], [119.680,219.820]]
		}]
	}, {
		coords:      [123.375,220.313], // 5x-7x Wild Dog (L1) (in _hindarsfjall/hindarsfjall_01/wild_dogs_group1)
		name:        "wilddog",
		level:       "#1",
		areas: [{
			name: "monster.spawn",
			coords: [[124.828,219.813], [124.828,220.742], [121.906,220.742], [121.906,219.813]]
		}]
	}, {
		coords:      [122.859,227.125], // 5x-7x Ekhidna (L19) (in _hindarsfjall/hindarsfjall_01/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[123.594,226.344], [123.594,227.859], [122.016,227.859], [122.016,226.344]]
		}]
	}, {
		coords:      [128.008,226.266], // 1x Ice Troll (L26) (in _hindarsfjall/hindarsfjall_01/troll_group1)
		name:        "icetroll",
		level:       "#26",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[129.227,225.844], [129.539,226.383], [128.070,226.797], [126.398,226.594], [126.656,225.742]]
		}]
	}, {
		coords:      [128.328,227.938], // 6x-8x Harpy (L13) (in _hindarsfjall/hindarsfjall_01/harpy_group1)
		name:        "harpy",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[129.938,226.953], [129.719,228.438], [126.984,229.156], [127.172,226.875]]
		}]
	}, {
		coords:      [134.711,219.906], // 7x White Wolf (L15) (in _hindarsfjall/hindarsfjall_02/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[135.391,219.328], [135.445,220.289], [134.703,220.672], [133.984,220.344], [133.914,219.406]]
		}]
	}, {
		coords:      [136.891,223.125], // 5x-7x Ekhidna (L19) (in _hindarsfjall/hindarsfjall_02/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		notDuring:   "sidequest.last",
		areas: [{
			name: "monster.spawn",
			coords: [[137.766,222.313], [137.766,224.422], [135.969,224.422], [135.969,222.313]]
		}]
	}, {
		coords:      [140.313,221.219], // 4x-6x Mucknixer (L15) (in _hindarsfjall/hindarsfjall_02/drowners_group1)
		name:        "mucknixer",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[142.250,219.688], [142.219,221.250], [139.031,222.719], [138.031,221.984]]
		}]
	}, {
		coords:      [139.563,219.563], // 1x Bear (L12) (in _hindarsfjall/hindarsfjall_02/bear_group1)
		name:        "bear",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[140.859,219.344], [138.766,220.719], [138.484,220.000], [139.156,218.969], [140.141,218.766]]
		}]
	}, {
		coords:      [128.789,207.758], // 7x White Wolf (L15) (in _hindarsfjall/hindarsfjall_03/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[129.109,206.961], [129.781,208.023], [127.969,208.844], [127.930,207.484]]
		}]
	}, {
		coords:      [125.516,214.531], // 7x White Wolf (L15) (in _hindarsfjall/hindarsfjall_03/wolves_group2)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[126.047,213.844], [126.047,215.172], [125.016,215.172], [125.016,213.844]]
		}]
	}, {
		coords:      [124.859,206.016], // 5x-7x Ekhidna (L19) (in _hindarsfjall/hindarsfjall_03/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[125.594,205.203], [125.594,206.875], [124.063,206.875], [124.063,205.203]]
		}]
	}, {
		disabled:    true, // Broken, because the abandoned site fails to enable it.
		coords:      [125.633,211.648], // 4x-6x Mucknixer (L15) (in _hindarsfjall/hindarsfjall_03/drowners_group1)
		name:        "mucknixer",
		level:       "#15",
		cleared:     "abandonedIslandHut",
		areas: [{
			name: "monster.spawn",
			coords: [[127.008,211.398], [125.336,212.398], [124.648,211.336], [126.547,210.359]]
		}]
	}, {
		coords:      [121.203,214.875], // 4x-6x Mucknixer (L15) (in _hindarsfjall/hindarsfjall_03/drowners_group2)
		name:        "mucknixer",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[121.844,213.594], [121.844,215.875], [120.188,215.875], [120.188,213.594]]
		}]
	}, {
		coords:      [123.469,212.438], // 6x-8x Harpy (L13) (in _hindarsfjall/hindarsfjall_03/harpy_group1)
		name:        "harpy",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[124.547,212.109], [124.078,212.984], [122.969,213.625], [122.125,213.047], [123.234,211.328]]
		}]
	}, {
		coords:      [136.781,210.086], // 7x White Wolf (L15) (in _hindarsfjall/hindarsfjall_04/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		notDuring:   "mainquest.missing",
		areas: [{
			name: "monster.spawn",
			coords: [[136.641,208.258], [137.766,209.945], [137.938,211.828], [135.852,211.039], [135.852,208.258]]
		}]
	}, {
		coords:      [132.516,205.906], // 7x White Wolf (L15) (in _hindarsfjall/hindarsfjall_04/wolves_group2)
		name:        "whitewolf",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[133.281,205.141], [133.281,206.656], [131.813,206.656], [131.813,205.141]]
		}]
	}, {
		coords:      [131.656,215.563], // 2x-3x Wraith (L23) (in _hindarsfjall/hindarsfjall_04/wraiths_group1)
		name:        "wraith",
		level:       "#23",
		fromTime:    "#21",
		toTime:      "#5",
		after:       "contract.beast",
		areas: [{
			name: "monster.spawn",
			coords: [[132.172,215.047], [132.172,216.203], [130.781,216.203], [130.781,215.047]]
		}]
	}, {
		coords:      [140.109,211.063], // 5x-7x Ekhidna (L19) (in _hindarsfjall/hindarsfjall_04/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[140.859,210.234], [140.859,211.797], [139.469,211.797], [139.469,210.234]]
		}]
	}, {
		coords:      [133.984,216.578], // 7x White Wolf (L15) (in _hindarsfjall/hindarsfjall_04/wolves_group3)
		name:        "whitewolf",
		level:       "#15",
		after:       "contract.beast",
		areas: [{
			name: "monster.spawn",
			coords: [[135.000,216.094], [135.000,217.344], [132.969,217.344], [132.969,215.719], [133.609,215.453]]
		}]
	}, {
		coords:      [138.313,208.391], // 4x-6x Mucknixer (L15) (in _hindarsfjall/hindarsfjall_04/drowners_group1)
		name:        "mucknixer",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[138.219,207.531], [139.328,208.672], [138.578,209.297], [137.313,208.016]]
		}]
	}, {
		coords:      [130.703,204.094], // 1x Ice Troll (L26) (in _hindarsfjall/hindarsfjall_04/troll_group1)
		name:        "icetroll",
		level:       "#26",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[131.703,203.938], [131.703,204.641], [130.656,204.969], [129.953,203.875], [130.578,203.578]]
		}]
	}, {
		coords:      [111.344,73.164],  // 5x-7x Ekhidna (L19) (in _ice_giant_island/sk_ice_giant_island_01/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[111.820,71.602], [113.336,72.273], [113.336,74.156], [110.711,75.023], [109.297,73.914]]
		}]
	}, {
		coords:      [107.766,76.969],  // 7x White Wolf (L15) (in _ice_giant_island/sk_ice_giant_island_01/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[109.688,75.750], [109.688,78.047], [106.031,78.047], [106.031,75.750]]
		}]
	}, {
		coords:      [109.844,68.844],  // 6x-8x Harpy (L19) (in _ice_giant_island/sk_ice_giant_island_01/harpy_group1)
		name:        "harpy",
		level:       "#19",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[110.656,68.141], [110.656,69.609], [109.031,69.609], [109.031,68.141]]
		}]
	}, {
		coords:      [114.969,68.359],  // 1x-2x Drowned Dead (L18) (in _ice_giant_island/sk_ice_giant_island_01/drowners_group1)
		name:        "drowneddead",
		level:       "#18",
		cleared:     "guardedEkhidna2",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[116.125,67.000], [116.125,69.969], [114.250,69.969], [114.250,67.000]]
		}]
	}, {
		disabled:    true, // Broken, because they reference wrong spawner tags.
		coords:      [111.625,66.031],  // 6x-8x Harpy (L19) (in _ice_giant_island/sk_ice_giant_island_01/harpy_group2)
		name:        "harpy",
		level:       "#19",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[112.531,65.016], [112.531,67.172], [110.703,67.172], [110.703,65.016]]
		}]
	}, {
		coords:      [104.578,65.953],  // 5x-6x Nekker (L18) (in _ice_giant_island/sk_ice_giant_island_01/nekkers_group1)
		name:        "nekker",
		level:       "#18",
		after:       "treasurehunt.shortcut",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[104.422,64.883], [104.961,65.266], [105.195,66.586], [104.344,67.508], [103.867,67.055],
			        [103.945,65.047]]
		}]
	}, {
		coords:      [115.188,80.438],  // 2x Foglet (L26) (in _ice_giant_island/sk_ice_giant_island_01/foglings_group1)
		name:        "foglet",
		level:       "#26",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[115.547,79.828], [115.984,80.156], [115.797,81.063], [114.500,80.906], [114.563,79.750]]
		}]
	}, {
		coords:      [108.750,63.578],  // 7x White Wolf (L15) (in _ice_giant_island/sk_ice_giant_island_02/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[109.922,62.422], [109.922,64.781], [107.688,64.781], [107.688,62.422]]
		}]
	}, {
		coords:      [107.297,59.109],  // 1x Bear (L16) (in _ice_giant_island/sk_ice_giant_island_02/bear_group1)
		name:        "bear",
		level:       "#16",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[108.219,58.266], [108.219,60.063], [106.453,60.063], [106.453,58.266]]
		}]
	}, {
		coords:      [110.766,60.984],  // 6x-8x Harpy (L13) (in _ice_giant_island/sk_ice_giant_island_02/harpy_group1)
		name:        "harpy",
		level:       "#13",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[111.781,60.063], [111.781,62.000], [109.766,62.000], [109.766,60.063]]
		}]
	}, {
		coords:      [114.703,52.703],  // 12x-16x Harpy (L13) (in _ice_giant_island/sk_ice_giant_island_02/harpy_group2)
		name:        "harpy",
		level:       "#13",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[117.594,51.609], [117.125,54.359], [115.516,54.547], [113.750,54.547], [112.047,53.984],
			        [111.703,52.656], [113.016,50.656], [116.484,50.719]]
		}]
	}, {
		disabled:    true, // Broken, because TopInitializerList is on wrong level and can't set guard area and spawn points.
		coords:      [106.141,55.609],  // 1x-2x Alghoul (L14), 1x-2x Alghoul (L17), 1x Alghoul (L21) (in _ice_giant_island/sk_ice_giant_island_02/alghouls_group1)
		name:        "alghoul",
		level:       "#14, 17 & 21", // TODO: Is 21 correct?
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[106.906,54.609], [107.313,56.344], [106.031,56.844], [105.016,56.266], [104.922,55.188],
			        [105.438,54.766]]
		}]
	}, {
		coords:      [112.078,55.695],  // 1x Ice Troll (L19) (in _ice_giant_island/sk_ice_giant_island_02/troll_group1)
		name:        "icetroll",
		level:       "#19",
		once:        true,
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[111.234,56.008], [111.594,56.414], [112.773,55.445], [112.430,55.094]]
		}]
	}, {
		coords:      [[110.016,55.391], // 1x Ice Troll (L19) (in _ice_giant_island/sk_ice_giant_island_02/troll_group2)
		             [109.570,53.633]], // 1x Ice Troll (L19) (in _ice_giant_island/sk_ice_giant_island_02/troll_group3)
		name:        "icetroll",
		level:       "#19",
		once:        true,
		underground: true,
		entrances:   "ice_troll_cave",
		before:      "mainquest.ice"
	}, {
		coords:      [92.281,58.266],   // 5x-7x Ekhidna (L19) (in _ice_giant_island/sk_ice_giant_island_03/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[93.859,56.844], [93.859,59.672], [91.047,59.672], [91.047,56.844]]
		}]
	}, {
		coords:      [97.031,58.234],   // 1x Bear (L16) (in _ice_giant_island/sk_ice_giant_island_03/bear_group1)
		name:        "bear",
		level:       "#16",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[97.234,57.219], [98.234,58.516], [96.859,59.813], [95.828,59.469], [95.891,58.000]]
		}]
	}, {
		coords:      [100.406,52.703],  // 4x-6x Drowned Dead (L18) (in _ice_giant_island/sk_ice_giant_island_03/drowners_group1)
		name:        "drowneddead",
		level:       "#18",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[103.125,51.797], [103.125,53.000], [101.859,53.266], [99.625,53.266], [99.625,51.797]]
		}]
	}, {
		coords:      [101.656,56.672],  // 7x White Wolf (L15) (in _ice_giant_island/sk_ice_giant_island_03/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[102.875,56.031], [102.875,57.438], [100.484,57.438], [100.484,56.031]]
		}]
	}, {
		coords:      [99.234,58.828],   // 1x Ice Troll (L26) (in _ice_giant_island/sk_ice_giant_island_03/troll_group1)
		name:        "icetroll",
		level:       "#26",
		once:        true,
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[99.531,57.703], [100.094,59.125], [99.922,59.734], [98.875,60.203], [98.406,59.797],
			        [98.906,57.922]]
		}]
	}, {
		coords:      [102.656,63.805],  // 2x-3x Wraith (L16) (in _ice_giant_island/sk_ice_giant_island_03/wraiths_group1)
		name:        "wraith",
		level:       "#16",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[102.313,63.094], [103.047,63.703], [102.633,64.516], [101.953,63.805]]
		}]
	}, {
		coords:      [104.250,63.727],  // 6x-8x Nekker (L12) (in _ice_giant_island/sk_ice_giant_island_03/nekkers_group1)
		name:        "nekker",
		level:       "#12",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[104.758,62.992], [105.047,63.664], [104.703,64.539], [103.828,64.539],
			        [103.422,63.695], [103.820,62.945]]
		}]
	}, {
		coords:      [95.891,61.266],   // 2x-3x Erynia (L13) (in _ice_giant_island/sk_ice_giant_island_03/sirens_group1_sk_ice_03)
		name:        "erynia",
		level:       "#13",
		underground: true,
		entrances:   "urskar_tordarroch_cave",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[95.594,59.797], [96.203,61.109], [96.969,61.453], [96.938,61.875], [95.813,62.500],
			        [95.328,62.141], [95.516,61.391], [95.031,59.984]]
		}]
	}, {
		coords:      [92.078,62.875],   // 5x-7x Harpy (L13) (in _ice_giant_island/sk_ice_giant_island_03/sirens_group2_sk_ice_03)
		name:        "harpy",
		level:       "#13",
		underground: true,
		entrances:   "urskar_tordarroch_cave",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[93.844,61.406], [94.469,62.813], [92.172,64.313], [90.469,63.578], [92.188,61.500]]
		}]
	}, {
		coords:      [[95.672,64.328],  // 2x Devourer (L13) (in _ice_giant_island/sk_ice_giant_island_03/rotfiends_group1)
		             [95.406,63.332]],  // 2x Devourer (L13) (in _ice_giant_island/sk_ice_giant_island_03/rotfiends_group2)
		name:        "devourer",
		level:       "#13",
		underground: true,
		entrances:   "urskar_tordarroch_cave"
	}, {
		coords:      [101.688,73.781],  // 4x-6x Devourer (L13) (in _ice_giant_island/sk_ice_giant_island_04/rotfiends_group1)
		name:        "devourer",
		level:       "#13",
		after:       "sidequest.undvik",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[103.516,71.281], [103.938,72.453], [103.578,75.156], [102.203,75.563], [100.594,74.313],
			        [102.031,71.219]]
		}]
	}, {
		coords:      [103.563,77.219],  // 2x-3x Wraith (L23) (in _ice_giant_island/sk_ice_giant_island_04/wraiths_group1)
		name:        "wraith",
		level:       "#23",
		fromTime:    "#21",
		toTime:      "#5",
		after:       "sidequest.undvik",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[103.594,76.438], [104.453,77.453], [103.516,78.188], [102.781,77.125]]
		}]
	}, {
		coords:      [99.289,71.680],   // 1x Ice Troll (L26) (in _ice_giant_island/sk_ice_giant_island_04/troll_group1)
		name:        "icetroll",
		level:       "#26",
		once:        true,
		after:       "sidequest.undvik",
		before:      "mainquest.ice",
		underground: true,
		entrances:   "ice_giant_cave"
	}, {
		coords:      [99.359,67.563],   // 1x Cyclops (L21) (in _ice_giant_island/sk_ice_giant_island_04/cyclop_group1)
		name:        "cyclops",
		level:       "#21",
		once:        true,
		after:       "sidequest.undvik",
		before:      "mainquest.ice",
		areas: [{
			name: "monster.spawn",
			coords: [[98.539,67.563], [99.055,66.672], [100.180,67.672], [99.672,68.594]]
		}]
	}, {
		coords:      [197.750,89.547],  // 6x-8x Harpy (L19) (in _small_islands/small_islands_02/harpy_group1)
		name:        "harpy",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[199.891,87.625], [200.266,92.125], [195.344,92.359], [195.125,87.766]]
		}]
	}, {
		coords:      [196.328,94.719],  // 6x-8x Harpy (L19) (in _small_islands/small_islands_02/harpy_group2)
		name:        "harpy",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[198.453,92.703], [198.938,95.750], [194.281,96.703], [193.766,93.641]]
		}]
	}, {
		coords:      [197.906,99.469],  // 4x-6x Endrega Drone (L20) (in _small_islands/small_islands_02/endriaga_group1)
		name:        "endrega",
		level:       "#20",
		areas: [{
			name: "monster.spawn",
			coords: [[198.250,96.563], [201.094,99.594], [196.797,103.422], [194.219,100.219]]
		}]
	}, {
		coords:      [200.859,115.578], // 4x-5x Endrega Warrior (L11) (in _small_islands/small_islands_03/endriagas_group1)
		name:        "endrega",
		level:       "#11",
		areas: [{
			name: "monster.spawn",
			coords: [[200.906,113.938], [202.484,115.828], [200.922,117.281], [199.391,115.422]]
		}]
	}, {
		coords:      [198.609,117.313], // 1x Arachas (L11) (in _small_islands/small_islands_03/arachas_group1)
		name:        "arachas",
		level:       "#11",
		areas: [{
			name: "monster.spawn",
			coords: [[198.391,114.938], [201.891,119.219], [199.438,120.172], [196.766,119.047], [197.625,114.875]]
		}]
	}, {
		coords:      [196.500,111.234], // 5x-7x Ekhidna (L19) (in _small_islands/small_islands_03/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		cleared:     "sirenCache",
		areas: [{
			name: "monster.spawn",
			coords: [[200.406,108.500], [201.328,111.719], [193.922,113.875], [192.938,110.469]]
		}]
	}, {
		coords:      [183.000,76.398],  // 4x-5x Endrega Warrior (L11) (in _spikeroog/spikeroog_01/endriagas_group2)
		name:        "endrega",
		level:       "#11",
		areas: [{
			name: "monster.spawn",
			coords: [[183.898,75.836], [183.977,77.094], [182.172,77.117], [181.914,76.555], [182.336,75.820]]
		}]
	}, {
		coords:      [182.977,79.227],  // 5x-7x Ekhidna (L19) (in _spikeroog/spikeroog_01/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[183.188,77.469], [185.313,79.008], [183.758,81.875], [180.977,79.953]]
		}]
	}, {
		coords:      [180.961,78.266],  // 7x White Wolf (L15) (in _spikeroog/spikeroog_01/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		// Master of the Arena tries to disable lw_ga_WOLVES_group1, but this ga is named lw_ga_WOLF_group1.
		areas: [{
			name: "monster.spawn",
			coords: [[181.773,76.781], [182.195,77.648], [181.195,79.328], [180.203,79.664], [179.039,79.133],
			        [180.578,77.617]]
		}]
	}, {
		coords:      [179.469,76.609],  // 7x White Wolf (L15) (in _spikeroog/spikeroog_01/wolves_group2)
		name:        "whitewolf",
		level:       "#15",
		after:       "contract.groom",
		areas: [{
			name: "monster.spawn",
			coords: [[180.188,74.828], [181.031,77.094], [178.453,78.344], [178.156,75.938]]
		}]
	}, {
		coords:      [184.516,74.063],  // 4x-6x Drowned Dead (L18) (in _spikeroog/spikeroog_01/drowners_group1)
		name:        "drowneddead",
		level:       "#18",
		areas: [{
			name: "monster.spawn",
			coords: [[184.141,72.594], [185.297,73.016], [185.250,75.281], [184.234,75.734]]
		}]
	}, {
		coords:      [180.547,81.828],  // 4x-6x Drowned Dead (L18) (in _spikeroog/spikeroog_01/drowners_group2)
		name:        "drowneddead",
		level:       "#18",
		areas: [{
			name: "monster.spawn",
			coords: [[181.547,81.594], [179.734,83.141], [179.219,82.094], [179.797,80.859], [180.781,81.063]]
		}]
	}, {
		coords:      [171.109,66.531],  // 14x White Wolf (L15) (in _spikeroog/spikeroog_02/wolves_group1)
		name:        "whitewolf",
		level:       "#15",
		cleared:     "ruinedWatchtowerCamp",
		areas: [{
			name: "monster.spawn",
			coords: [[169.203,64.250], [171.156,63.922], [172.484,66.406], [172.531,69.063], [171.266,69.188]]
		}]
	}, {
		coords:      [167.891,70.406],  // 5x-7x Ekhidna (L19) (in _spikeroog/spikeroog_02/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		areas: [{
			name: "monster.spawn",
			coords: [[170.109,70.469], [167.125,73.344], [164.969,70.938], [168.125,68.078]]
		}]
	}, {
		coords:      [166.766,63.078],  // 1x Cyclops (L21) (in _spikeroog/spikeroog_02/cyclop_group1)
		name:        "cyclops",
		level:       "#21",
		once:        true,
		cleared:     "ruinedWatchtowerCamp",
		areas: [{
			name: "monster.spawn",
			coords: [[168.016,63.438], [167.172,64.422], [165.422,62.938], [166.266,61.938]]
		}]
	}, {
		coords:      [163.500,64.453],  // 5x-7x Ekhidna (L19) (in _spikeroog/spikeroog_02/sirens_group2)
		name:        "ekhidna",
		level:       "#19",
		after:       "contract.groom",
		areas: [{
			name: "monster.spawn",
			coords: [[164.094,62.125], [164.844,62.781], [165.203,64.438], [163.094,67.000], [161.813,62.844]]
		}]
	}, {
		coords:      [172.328,58.000],  // 1x Bear (L16) (in _spikeroog/spikeroog_03/bear_group1)
		name:        "bear",
		level:       "#16",
		areas: [{
			name: "monster.spawn",
			coords: [[173.750,56.531], [173.750,59.500], [170.859,59.500], [170.859,56.531]]
		}]
	}, {
		coords:      [169.859,53.609],  // 1x Bear (L16) (in _spikeroog/spikeroog_03/bear_group2)
		name:        "bear",
		level:       "#16",
		areas: [{
			name: "monster.spawn",
			coords: [[171.094,51.984], [171.844,54.531], [168.688,55.375], [167.828,52.750]]
		}]
	}, {
		coords:      [166.875,55.328],  // 1x Rabid rock troll (L16) (in _spikeroog/spikeroog_03/troll_group1)
		name:        "rabidrocktroll",
		level:       "#16",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[167.422,53.031], [168.641,56.594], [166.281,57.563], [164.859,53.656]]
		}]
	}, {
		coords:      [163.734,60.000],  // 5x-7x Ekhidna (L19) (in _spikeroog/spikeroog_03/sirens_group1)
		name:        "ekhidna",
		level:       "#19",
		after:       "contract.groom",
		areas: [{
			name: "monster.spawn",
			coords: [[165.016,61.500], [162.531,61.703], [162.141,58.516], [164.641,58.469]]
		}]
	}, {
		coords:      [162.656,56.109],  // 6x-8x Harpy (L13) (in _spikeroog/spikeroog_03/harpy_group1)
		name:        "harpy",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[163.734,54.922], [163.047,57.875], [161.453,57.531], [162.141,54.453]]
		}]
	}, {
		coords:      [169.188,51.344],  // 4x-6x Mucknixer (L15) (in _spikeroog/spikeroog_03/drowners_group1)
		name:        "mucknixer",
		level:       "#15",
		areas: [{
			name: "monster.spawn",
			coords: [[169.891,50.875], [169.672,51.734], [168.828,51.734], [168.531,50.875]]
		}]
	}, {
		coords:      [134.344,168.758], // 1x Cyclops (L21) (in ard_skellig/sk26_witchual)
		name:        "cyclops",
		level:       "#21",
		once:        true,
		cleared:     "guardedEarthElemental"
	}],
	// ----------------- Monster Dens -------------------
	monsterden: [{
		coords:      [57.905,200.156],  // 7x Siren (L13) (in sk_poe_127)
		groupId:     "trottheim_den",
		name:        "siren",
		level:       "#13"
	}, {
		coords:      [62.827,192.032],
		groupId:     "harviken_den"
	}, {
		coords:      [150.086,136.016], // 1x Ghost (L31)
		groupId:     "sunstone_den",
		name:        "ghost",
		level:       "#31"
	}, {
		coords:      [110.485,128.109], // multiple Nekker (L6), 1x Nekker Warrior (L12)
		groupId:     "fornhala_den",
		name:        "nekker",
		level:       "#6 & 12"
	}, {
		coords:      [144.313,153.000], // 1x Katakan (L29)
		// On the road before the post: {6h-21h: 1x Noonwraith (L18), 21h-6h: 1x Nightwraith (L18)} (in ard_skellig/sk25_guard_post_ruins)
		// Inside the post: 3x Wraith (L29)
		name:        "katakan",
		level:       "#29"
	}, {
		coords:      [147.531,157.625],
		groupId:     "ruins_northeast_of_gelen",
		name:        "alghoul",
		level:       "#21 & 23"
	}],
	// ----------------- Monster Nests ------------------
	monsternest: [{
		coords:      [193.438,170.609],  // 2x Harpy (L13)
		name:        "harpy",
		level:       "#13",
	}, {
		coords:      [134.516,125.047],  // 3x Siren (L13), 1x Ekhidna (L19) (in ard_skellig/sk14_boats_shoreline)
		id:          "sirenNest",
		name:        "siren",
		level:       "#13 & 19"
	}, {
		coords:      [133.515,131.078],  // 5x Mucknixer (L15), 1x Drowned Dead (L18) (in ard_skellig/sk15_sandy_cove)
		id:          "mucknixerNest",
		name:        "mucknixer",
		level:       "#15 & 18"
	}, {
		coords:      [99.328,148.812],   // 4x Siren (L13), 1x Ekhidna (L19) (in ard_skellig/sk75_burned_tavern)
		id:          "abandonedBurnedTavernNest",
		name:        "ekhidna",
		level:       "#13 & 19"
	}, {
		coords:      [99.391,134.313],   // 4x Harpy (L13), 1x Erynia (L13) (in ard_skellig/sk74_military_lookout)
		                                 // + 6x-8x Harpy (L13) (in _ard_skellig/ard_skellig_09/harpies_01)
		id:          "harpyNest",
		name:        "harpy",
		level:       "#13",
		notDuring:   "sidequest.blade"
	}],
	// ----------------- Notice Boards ------------------
	notice: [{
		coords:      [[130.719,223.031],
		             [175.787,72.594],
		             [93.468,120.750],
		             [117.969,106.953],
		             [131.360,133.969],
		             [104.156,140.844],
		             [128.984,150.406],
		             [146.828,126.735]]
	}],
	// ----------------- Persons in Distress ------------
	pid: [{
		coords:      [126.328,123.094],
		id:          "blacksmith_pid"
	}, {
		coords:      [121.593,147.219],
		id:          "herbalist_pid",
		level:       "#12, 13 & 14"
	}],
	// ----------------- Places of Power ----------------
	pop: [{
		coords:      [63.718,180.828],
		id:          "yrdenPopHarviken",
		extraLabel:  "pop.yrden.label"
	}, {
		coords:      [127.547,162.922],
		id:          "yrdenPopDruid",
		extraLabel:  "pop.yrden.label"
	}, {
		coords:      [198.157,177.281],
		id:          "quenPopUrialla",
		extraLabel:  "pop.quen.label"
	}, {
		coords:      [177.781,66.016],
		id:          "igniPopSvorlag",
		extraLabel:  "pop.igni.label"
	}, {
		coords:      [101.719,117.187],
		id:          "axiiPopFart",
		extraLabel:  "pop.axii.label"
	}, {
		coords:      [133.641,125.797],
		id:          "axiiPopWreck",
		extraLabel:  "pop.axii.label"
	}, {
		coords:      [136.031,172.938],
		id:          "aardPop",
		extraLabel:  "pop.aard.label"
	}, {
		coords:      [155.156,121.563],
		id:          "quenPopTrolde",
		extraLabel:  "pop.quen.label",
		underground: true,
		entrances:   "trolde_passage",
		during:      "sidequest.gambit"
	}, {
		coords:      [154.875,133.469],
		id:          "igniPopSunstone",
		extraLabel:  "pop.igni.label",
		underground: true,
		entrances:   "sunstone_cave",
		notBefore:   "mainquest.sunstone"
	}],
	// ----------------- Points of Interest -------------
	poi: [{
		coords:      [163.875,195.313],
		label:       "s:poi.gship.label",
		extraDesc:   "s:poi.gship.desc",
		fromTime:    "#22",
		toTime:      "#3",
		areas: [{
			name: "s:poi.gship.trigger",
			coords: [[154.000,187.875], [173.750,190.250], [175.063,202.500], [152.875,202.438]]
		}]
	}, {
		coords:      [149.078,152.812],
		label:       "s:poi.poem.label",
		extraDesc:   "s:poi.poem.desc"
	}, {
		coords:      [127.109,116.250],
		label:       "s:poi.birna.label",
		extraDesc:   "s:poi.birna.desc",
		special:     true
	}, {
		coords:      [64.437,208.891],
		label:       "s:poi.dowry.label",
		extraDesc:   "s:poi.dowry.desc"
	}, {
		coords:      [[109.188,66.766],
		             [112.125,68.203],
		             [102.988,72.301],
		             [102.344,73.047],
		             [102.859,72.957],
		             [101.355,73.285]],
		label:       "s:poi.nail.label",
		extraDesc:   "s:poi.nail.desc"
	}, {
		disabled:    true, // This doesn't exist in the game. Maybe it is added by a mod.
		coords:      [[107.344,65.328],
		             [106.343,65.078]],
		label:       "s:poi.twine.label",
		extraDesc:   "s:poi.twine.desc"
	}, {
		coords:      [106.719,66.109],
		label:       "s:poi.octo.label",
		extraDesc:   "s:poi.octo.desc"
	}, {
		coords:      [108.282,55.875],
		label:       "s:poi.horn.label",
		extraDesc:   "s:poi.horn.desc"
	}],
	// ----------------- Scavenger Hunts ----------------
	scavengerhunt: [{
		coords:      [62.782,193.110],
		id:          "mastercraftedFelineSilverSwordDiag",
		upgrade:     "mastercrafted",
		school:      "feline",
		items:       "silverSword",
		underground: true,
		entrances:   "harviken_den"
	}, {
		coords:      [143.391,152.609],
		id:          "mastercraftedFelineSteelSwordDiag",
		upgrade:     "mastercrafted",
		school:      "feline",
		items:       "steelSword",
		underground: true
	}, {
		coords:      [110.571,127.217],
		id:          "mastercraftedGriffinSilverSwordDiag",
		upgrade:     "mastercrafted",
		school:      "griffin",
		items:       "silverSword"
	}, {
		coords:      [81.453,143.363],
		id:          "superiorGriffinSilverSwordDiag",
		upgrade:     "superior",
		school:      "griffin",
		items:       "silverSword",
		underground: true,
		entrances:   "elverum_lighthouse_cave"
	}, {
		coords:      [120.562,141.406],
		id:          "mastercraftedGriffinSteelSwordDiag",
		upgrade:     "mastercrafted",
		school:      "griffin",
		items:       "steelSword"
	}, {
		coords:      [198.162,174.506],
		id:          "superiorGriffinSteelSwordDiag",
		upgrade:     "superior",
		school:      "griffin",
		items:       "steelSword"
	}, {
		coords:      [102.876,165.797],
		id:          "enhancedUrsineArmorDiag",
		upgrade:     "enhanced",
		school:      "ursine",
		items:       "armor",
		underground: true,
		entrances:   "grotto"
	}, {
		coords:      [100.984,117.969],
		id:          "enhancedUrsineBootsDiag",
		upgrade:     "enhanced",
		school:      "ursine",
		items:       "boots",
		underground: true,
		entrances:   "fart_cave"
	}, {
		coords:      [165.516,64.547],
		id:          "ursineCrossbowDiag",
		upgrade:     "#",
		school:      "ursine",
		items:       "crossbow",
		underground: true,
		entrances:   "old_watchtower_cave"
	}, {
		coords:      [150.844,143.266],
		id:          "enhancedUrsineGauntletsDiag",
		upgrade:     "enhanced",
		school:      "ursine",
		items:       "gauntlets"
	}, {
		coords:      [155.667,139.661],
		id:          "ursineSilverSwordDiag",
		upgrade:     "basic",
		school:      "ursine",
		items:       "silverSword"
	}, {
		coords:      [147.000,155.719],
		id:          "enhancedUrsineSilverSwordDiag",
		upgrade:     "enhanced",
		school:      "ursine",
		items:       "silverSword",
		underground: true,
		entrances:   "ruins_northeast_of_gelen"
	}, {
		coords:      [100.391,149.937],
		id:          "ursineSteelSwordDiag",
		upgrade:     "basic",
		school:      "ursine",
		items:       "steelSword"
	}, {
		coords:      [143.516,80.547],
		id:          "enhancedUrsineSteelSwordDiag",
		upgrade:     "enhanced",
		school:      "ursine",
		items:       "steelSword"
	}, {
		coords:      [114.892,78.750],
		id:          "enhancedUrsineTrousersDiag",
		upgrade:     "enhanced",
		school:      "ursine",
		items:       "trousers"
	}, {
		coords:      [99.187,134.875],
		id:          "superiorWolvenArmorDiag",
		upgrade:     "superior",
		school:      "wolven",
		items:       "armor"
	}, {
		coords:      [100.797,75.031],
		id:          "mastercraftedWolvenBootsDiag",
		upgrade:     "mastercrafted",
		school:      "wolven",
		items:       "boots"
	}, {
		coords:      [122.844,136.297],
		id:          "mastercraftedWolvenGauntletsDiag",
		upgrade:     "mastercrafted",
		school:      "wolven",
		items:       "gauntlets"
	}, {
		coords:      [114.703,110.906],
		id:          "superiorWolvenSilverSwordDiag",
		upgrade:     "superior",
		school:      "wolven",
		items:       "silverSword",
		underground: true,
		entrances:   "arinbjorn_grave"
	}, {
		coords:      [131.383,204.836],
		id:          "superiorWolvenSteelSwordDiag",
		upgrade:     "superior",
		school:      "wolven",
		items:       "steelSword",
		underground: true
	}, {
		coords:      [168.281,65.812],
		id:          "mastercraftedWolvenTrousersDiag",
		upgrade:     "mastercrafted",
		school:      "wolven",
		items:       "trousers"
	}, {
		coords:      [59.829,200.140],
		id:          "mastercraftedFelineArmorDiags",
		upgrade:     "mastercrafted",
		school:      "feline",
		items:       ["armor", "boots", "gauntlets", "trousers"],
		underground: true,
		entrances:   "trottheim_den"
	}, {
		coords:      [135.706,173.794],
		id:          "mastercraftedGriffinArmorDiags",
		upgrade:     "mastercrafted",
		school:      "griffin",
		items:       ["armor", "boots", "gauntlets", "trousers"]
	}, {
		coords:      [157.859,161.516],
		id:          "superiorGriffinArmorDiags",
		upgrade:     "superior",
		school:      "griffin",
		items:       ["armor", "boots", "gauntlets", "trousers"]
	}, {
		coords:      [197.579,179.156],
		id:          "ursineArmorDiags",
		upgrade:     "basic",
		school:      "ursine",
		items:       ["armor", "boots", "gauntlets", "trousers"],
		underground: true,
		entrances:   "yngvars_fang_ruins"
	}],
	// ----------------- Shopkeepers --------------------
	shopkeeper: [{
		coords:      [[129.937,222.500],
		             [175.172,72.812],
		             [102.782,141.844]],
		sells:       ["crafting", "fish"]
	}, {
		coords:      [91.921,117.656],
		sells:       ["maps", "crafting", "fish", "s:mastercraftedSaddle"]
	}, {
		coords:      [[122.781,130.390],
		             [141.297,128.938],
		             [146.359,123.015]],
		sells:       ["maps", "crafting"]
	}, {
		coords:      [114.359,117.094],
		sells:       ["maps", "crafting"],
		liberate:    true
	}, {
		coords:      [135.062,137.157],
		sells:       ["armor", "runestones", "crafting"],
		liberate:    true
	}, {
		coords:      [127.141,212.312],
		sells:       ["weapons", "runestones", "crafting"],
		liberate:    true
	}, {
		coords:      [128.812,149.844],
		sells:       ["maps", "crafting", "food", "drinks"]
	}, {
		coords:      [149.330,127.517],
		id:          "sjusta",
		extraLabel:  "s:shopkeeper.sjusta.label",
		sells:       ["clothes", "crafting"],
		extraDesc:   "s:shopkeeper.barber.desc"
	}, {
		coords:      [97.586,114.938],
		sells:       ["maps", "crafting"],
		cleared:     "holmsteinCamp",
		routes: [{
			name:    "shopkeeper.label",
			coords:  [[116.617,107.563], [116.352,107.227], [115.930,106.938], [115.555,106.922], [115.289,107.109],
			         [114.938,107.555], [114.578,107.859], [114.195,107.938], [113.875,107.781], [113.344,107.664],
			         [112.727,107.648], [112.133,107.859], [111.602,108.172], [111.336,108.547], [110.977,109.578],
			         [110.766,110.156], [110.406,110.789], [109.891,111.375], [109.609,111.641], [108.836,111.969],
			         [108.398,111.953], [107.484,111.594], [106.984,111.461], [106.203,111.195], [105.711,111.094],
			         [105.281,111.070], [104.930,111.125], [104.344,111.570], [103.664,112.125], [103.203,112.625],
			         [103.023,112.828], [102.734,112.945], [102.445,113.008], [101.781,112.938], [101.055,112.945],
			         [100.406,113.055], [99.984,113.172], [99.633,113.375], [98.703,114.164], [98.414,114.391],
			         [97.938,114.656], [97.586,114.938], [97.344,115.273]]
		}]
	}, {
		coords:      [126.898,139.922],
		sells:       ["maps", "crafting"],
		cleared:     "deadGryphonCamp",
		routes: [{
			name:    "shopkeeper.label",
			coords:  [[130.156,133.430], [130.156,133.805], [130.023,134.164], [129.758,134.500], [129.648,134.664],
			         [129.680,135.070], [129.547,135.313], [129.492,135.531], [129.344,135.672], [129.445,135.992],
			         [129.453,136.359], [129.508,136.813], [129.617,137.031], [129.523,137.148], [129.195,137.477],
			         [129.008,137.664], [128.898,137.969], [128.828,138.422], [128.508,138.906], [128.289,138.984],
			         [127.750,138.914], [127.500,139.047], [127.188,139.469], [126.898,139.922], [126.633,139.969],
			         [126.414,139.750], [126.180,139.461], [125.930,139.250], [125.836,139.148], [125.766,138.586],
			         [125.719,138.406], [125.547,138.188], [125.047,137.813], [124.898,137.648], [124.828,137.461],
			         [124.648,137.078], [124.430,136.953], [124.109,136.867], [123.859,136.703]]
		}]
	}, {
		coords:      [125.609,148.734],
		extraDesc:   "s:shopkeeper.broken.desc",
		sells:       ["maps", "crafting", "alchemy"],
		cleared:     "herbalist_pid",
		after:       "treasurehunt.praised",
		routes: [{
			name:    "shopkeeper.label",
			coords:  [[125.984,148.609], [125.609,148.734], [125.156,148.844], [124.688,148.875], [124.234,148.609],
			         [123.938,148.438], [123.688,148.344], [123.063,148.156], [122.781,148.031], [122.578,147.859],
			         [122.453,147.609], [122.289,147.461], [122.109,147.359], [121.914,147.344], [121.734,147.453],
			         [121.531,147.586], [121.281,147.695], [121.000,147.773], [120.727,147.789], [120.359,147.875],
			         [120.164,148.000], [119.984,148.188], [119.828,148.602], [119.641,148.844], [119.438,149.078],
			         [119.063,149.328], [118.820,149.609], [118.508,149.898], [118.250,150.047], [118.250,150.195],
			         [118.148,150.367]]
		}]
	}, {
		coords:      [119.938,118.242],
		sells:       ["maps", "crafting"],
		cleared:     "abandonedLumbermill",
		routes: [{
			name:    "shopkeeper.label",
			coords:  [[120.953,117.563], [120.766,117.477], [120.664,117.727], [120.516,117.938], [120.297,118.117],
			         [119.938,118.242], [119.547,118.203], [119.203,118.031], [118.836,117.727], [118.328,117.273],
			         [118.008,117.008], [117.570,116.766], [117.219,116.578], [117.055,116.508], [116.742,116.516],
			         [116.375,116.531], [116.109,116.461], [115.711,116.320], [115.664,116.453], [115.500,116.375]]
		}]
	}, {
		coords:      [118.078,110.000],
		sells:       ["maps", "crafting"],
		cleared:     "abandonedLumbermill",
		routes: [{
			name:    "shopkeeper.label",
			coords:  [[117.984,106.672], [117.813,106.563], [117.605,106.559], [117.309,106.770], [117.234,106.875],
			         [117.043,106.965], [116.863,107.121], [116.773,107.305], [116.754,107.652], [116.887,107.984],
			         [117.230,108.375], [117.379,108.762], [117.551,108.988], [117.758,109.363], [118.078,110.000],
			         [118.098,110.617], [117.992,110.969], [117.730,111.742], [117.492,112.313], [117.426,112.656],
			         [117.496,113.020], [117.613,113.137], [117.734,113.594], [117.641,113.879], [117.418,114.086],
			         [117.145,114.281], [116.938,114.344], [116.785,114.445], [116.703,114.680], [116.688,114.992],
			         [116.559,115.180], [116.305,115.449], [116.066,115.570], [115.836,115.770], [115.656,116.035],
			         [115.621,116.266]]
		}]
	}, {
		coords:      [145.094,127.316],
		sells:       ["maps", "crafting"],
		routes: [{
			name:    "shopkeeper.label",
			coords:  [[146.914,127.395], [146.617,127.934], [146.578,128.078], [146.527,128.414], [146.488,128.684],
			         [146.305,128.957], [146.086,129.129], [145.813,129.273], [145.543,129.566], [145.305,129.730],
			         [145.086,129.813], [144.875,129.770], [144.664,129.648], [144.469,129.457], [144.156,129.340],
			         [143.910,129.309], [143.609,129.211], [143.422,129.047], [142.871,128.473], [142.703,128.250],
			         [142.699,127.840], [142.766,127.633], [143.023,127.453], [143.414,127.363], [143.719,127.461],
			         [143.938,127.648], [144.121,127.773], [144.305,127.816], [144.500,127.785], [144.734,127.633],
			         [145.094,127.316], [145.305,127.246], [145.520,127.242], [145.719,127.332], [145.836,127.418],
			         [146.098,127.516], [147.148,127.984]]
		}]
	}, {
		coords:      [136.527,140.066],
		sells:       ["maps", "crafting"],
		cleared:     "abandonedWoodcuttersLodge",
		routes: [{
			name:    "shopkeeper.label",
			coords:  [[130.719,132.344], [130.934,132.391], [130.859,132.676], [130.918,133.094], [131.168,133.371],
			         [131.328,133.605], [131.523,133.746], [131.770,133.789], [132.348,134.086], [132.621,134.332],
			         [132.805,134.523], [133.063,134.586], [133.355,134.828], [133.734,135.102], [134.000,135.488],
			         [134.063,135.777], [134.121,136.191], [134.121,136.438], [134.023,136.660], [133.984,136.816],
			         [134.039,136.945], [134.574,137.488], [134.684,137.547], [135.086,137.617], [135.488,137.629],
			         [135.797,137.801], [135.957,137.973], [136.148,138.496], [136.227,138.965], [136.207,139.469],
			         [136.215,139.707], [136.313,139.840], [136.527,140.066], [136.648,140.316], [136.805,140.473],
			         [136.992,140.598], [137.504,140.680], [137.906,140.590], [138.184,140.426], [138.414,140.180],
			         [138.680,139.992], [139.074,139.840], [139.348,139.648], [139.719,139.594], [140.109,139.559],
			         [140.488,139.547], [140.828,139.523], [141.105,139.492], [141.285,139.414], [141.406,139.332],
			         [141.449,139.184], [141.594,138.879], [141.789,138.699], [142.082,138.602], [142.629,138.422],
			         [143.043,138.352], [143.633,138.203], [144.039,138.195], [144.695,138.285], [145.336,138.430],
			         [145.867,138.625], [146.027,138.727], [146.176,138.914]]
		}]
	}],
	// ----------------- Sidequests ---------------------
	sidequest: [{
		coords:      [117.282,157.765],
		name:        "beloved"
	}, {
		coords:      [[132.891,104.063],
		             [93.405,120.969]],
		name:        "horn"
	}, {
		coords:      [133.766,157.718],
		name:        "sawmill"
	}, {
		coords:      [149.422,126.454],
		name:        "unpaid"
	}, {
		coords:      [126.923,137.594],
		name:        "assault"
	}, {
		coords:      [114.594,134.672],
		name:        "brave"
	}, {
		coords:      [150.742,123.039],
		name:        "coronation"
	}, {
		coords:      [160.968,140.782],
		name:        "punishment"
	}, {
		coords:      [160.703,160.750],
		name:        "keepers"
	}, {
		coords:      [61.312,200.140],
		name:        "flesh"
	}, {
		coords:      [129.860,218.718],
		name:        "glory"
	}, {
		coords:      [178.296,137.157],
		name:        "spirit"
	}, {
		coords:      [126.672,182.469],
		name:        "fromfar"
	}, {
		coords:      [135.563,145.688],
		name:        "hardtimes"
	}, {
		coords:      [130.719,223.234],
		name:        "clothing"
	}, {
		coords:      [63.018,192.625],
		name:        "maiden"
	}, {
		coords:      [153.296,122.219],
		name:        "gambit"
	}, {
		coords:      [174.969,80.594],
		name:        "arena"
	}, {
		coords:      [141.876,132.188],
		name:        "disturbed"
	}, {
		coords:      [173.265,71.704],
		name:        "possession"
	}, {
		coords:      [137.391,163.796],
		name:        "practicum"
	}, {
		coords:      [135.891,162.718],
		name:        "therapy"
	}, {
		coords:      [94.735,125.922],
		name:        "stranger"
	}, {
		coords:      [[115.516,169.468],
		             [137.078,217.765]],
		name:        "taken"
	}, {
		coords:      [81.407,135.626],
		name:        "dreams"
	}, {
		coords:      [[137.703,143.063],
		             [146.844,127.492],
		             [93.410,121.137]],
		name:        "blade"
	}, {
		coords:      [130.172,223.000],
		name:        "last"
	}, {
		coords:      [103.000,72.125],
		name:        "undvik"
	}, {
		coords:      [[127.501,135.750],
		             [131.391,134.282]],
		name:        "nithing"
	}, {
		coords:      [[193.468,179.421],
		             [196.250,184.984]],
		name:        "warriors"
	}, {
		coords:      [63.470,187.437],
		name:        "price"
	}, {
		coords:      [128.813,148.453],
		name:        "grossbart"
	}, {
		coords:      [193.374,179.078],
		name:        "nowheres"
	}, {
		coords:      [146.532,123.844],
		name:        "worthy"
	}, {
		coords:      [125.438,132.438],
		name:        "ps_fayrlund",
		routes: [{
			name: "s:race.fayrlund.label",
			coords: [[125.242,132.742], [125.258,132.367], [125.109,131.914], [125.047,131.633], [125.133,131.359],
			        [125.203,131.070], [125.203,130.875], [125.094,130.734], [125.070,130.625], [125.141,130.461],
			        [125.258,130.156], [125.234,130.008], [125.047,129.688], [124.844,129.422], [124.789,129.227],
			        [124.633,128.398], [124.570,128.039], [124.578,127.680], [124.516,127.516], [124.406,127.375],
			        [124.227,127.219], [123.906,127.125], [123.609,126.938], [123.469,126.727], [123.391,126.578],
			        [123.352,126.453], [123.367,126.289], [123.430,126.008], [123.586,125.820], [123.883,125.539],
			        [124.117,125.398], [124.297,125.148], [124.445,124.813], [124.508,124.516], [124.461,124.102],
			        [124.383,123.875]]
		}]
	}, {
		coords:      [[130.376,220.593],
		             [130.727,223.367]],
		name:        "ps_goddess",
		routes: [{
			name: "s:race.larvik.label",
			coords: [[130.578,219.609], [130.836,219.141], [131.164,218.773], [131.672,218.445], [132.039,218.023],
			        [132.367,217.281], [132.484,216.648], [132.430,215.930], [132.563,215.469], [132.891,215.031],
			        [133.133,214.484], [133.188,214.297], [133.273,214.258], [133.336,214.258], [133.633,214.781],
			        [133.805,215.047], [134.180,215.195], [134.500,215.500], [134.664,215.617], [135.297,215.703],
			        [135.461,215.641], [135.742,215.453], [136.391,214.820], [136.422,214.719], [136.391,214.609],
			        [136.156,214.344], [136.055,214.156], [136.039,213.805], [136.094,213.383], [136.234,212.945],
			        [136.297,212.781], [136.352,212.695], [136.484,212.672], [136.625,212.758], [136.891,213.070],
			        [137.063,213.281]]
		}]
	}, {
		coords:      [119.782,148.813],
		name:        "ps_fyresdal",
		routes: [{
			name: "s:race.fyresdal.label",
			coords: [[121.141,147.734], [120.406,147.891], [120.047,148.141], [119.750,148.719], [119.250,149.250],
			        [118.766,149.703], [118.391,150.000], [117.688,150.172], [117.313,150.188], [116.781,149.938],
			        [116.188,149.594], [115.609,149.234], [115.078,149.141], [114.578,148.969], [114.406,148.578],
			        [114.188,147.906], [114.047,147.406], [113.875,146.984], [113.578,146.609], [113.203,146.359],
			        [112.813,146.203], [112.188,146.047], [111.594,145.906], [111.172,145.641], [110.750,145.250],
			        [110.500,144.813], [110.344,144.219], [110.125,143.813], [109.875,143.563], [109.469,143.516],
			        [108.875,143.547], [108.172,143.344], [107.719,143.000], [107.453,142.469], [107.469,142.156],
			        [107.516,141.891], [107.406,141.688], [107.203,141.594], [106.922,141.531], [106.250,141.109],
			        [106.031,141.016], [105.609,140.984], [104.719,141.297]]
		}]
	}, {
		coords:      [131.250,133.438],
		name:        "ps_trolde",
		routes: [{
			name: "s:race.trolde.label",
			coords: [[131.344,133.656], [131.578,133.766], [131.922,133.859], [132.406,134.109], [132.750,134.500],
			        [133.172,134.609], [133.844,134.656], [134.094,134.594], [134.297,134.516], [134.656,134.484],
			        [135.000,134.281], [135.320,133.883], [135.578,133.656], [135.672,133.461], [135.742,132.352],
			        [135.945,131.617], [136.117,131.281], [136.336,131.086], [136.508,130.727], [136.617,130.547],
			        [136.875,130.367], [137.203,130.297], [137.555,130.078], [137.984,129.523], [138.414,129.195],
			        [138.766,129.102], [138.875,129.047], [138.977,128.836], [139.195,128.633], [139.383,128.578],
			        [139.633,128.422], [139.922,128.250], [140.063,128.219], [140.781,128.320], [140.922,128.320],
			        [141.453,128.531], [141.797,128.523], [142.164,128.367], [142.359,128.242], [142.508,128.219],
			        [142.656,128.273], [143.219,128.844], [143.445,129.109], [143.688,129.234], [144.094,129.336],
			        [144.344,129.367], [144.625,129.617], [144.898,129.758], [145.094,129.797], [145.406,129.672],
			        [145.664,129.430], [145.922,129.188], [146.172,129.055], [146.375,128.906], [146.484,128.664],
			        [146.578,128.266]]
		}]
	}, {
		coords:      [146.844,127.281],
		name:        "gw_skellige"
	}, {
		coords:      [174.953,80.813],
		name:        "ff_champion"
	}, {
		coords:      [[146.844,127.016],
		             [148.813,126.562],
		             [118.296,105.563]],
		name:        "ff_skellige"
	}],
	// ----------------- Sign Posts ---------------------
	signpost: [{
		coords:      [61.671,201.406],
		name:        "s:trottheim"
	}, {
		coords:      [62.593,186.968],
		name:        "s:harviken"
	}, {
		coords:      [129.344,222.343],
		name:        "s:larvik"
	}, {
		coords:      [136.594,213.031],
		name:        "s:freyasGarden"
	}, {
		coords:      [133.016,209.750],
		name:        "s:lofoten"
	}, {
		coords:      [129.563,210.328],
		name:        "s:lofotenCemetery"
	}, {
		coords:      [126.437,212.297],
		name:        "s:isolatedHut"
	}, {
		coords:      [123.688,216.891],
		name:        "s:lurthen"
	}, {
		coords:      [196.218,184.625],
		name:        "s:trailToYngvarsFang"
	}, {
		coords:      [198.313,176.906],
		name:        "s:yngvarsFang"
	}, {
		coords:      [193.031,179.031],
		name:        "s:uriallaHarbor"
	}, {
		coords:      [191.235,171.313],
		name:        "s:bayOfWinds"
	}, {
		coords:      [176.828,81.016],
		name:        "s:hov"
	}, {
		coords:      [176.109,71.391],
		name:        "s:svorlag"
	}, {
		coords:      [168.016,65.344],
		name:        "s:oldWatchtower"
	}, {
		coords:      [140.187,52.563],
		name:        "s:thePaliGapCoast"
	}, {
		coords:      [145.656,84.250],
		name:        "s:kaerAlmhult"
	}, {
		coords:      [108.375,73.445],
		name:        "s:marlinCoast"
	}, {
		coords:      [99.516,81.422],
		name:        "s:gullPoint"
	}, {
		coords:      [102.985,71.015],
		name:        "s:dorveRuins"
	}, {
		coords:      [96.110,65.312],
		name:        "s:clanTordarrochForge"
	}, {
		coords:      [100.360,61.063],
		name:        "s:urskar"
	}, {
		coords:      [104.968,55.625],
		name:        "s:abandonedVillage"
	}, {
		coords:      [118.563,52.539],
		name:        "s:torGvalchca"
	}, {
		coords:      [79.547,147.438],
		name:        "s:elverumLighthouse"
	}, {
		coords:      [99.578,149.437],
		name:        "s:ruinedInn"
	}, {
		coords:      [104.717,141.063],
		name:        "s:fyresdal"
	}, {
		coords:      [93.484,124.375],
		name:        "s:kaerMuire"
	}, {
		coords:      [91.141,118.094],
		name:        "s:holmsteinsPort"
	}, {
		coords:      [105.828,108.547],
		name:        "s:wildShore"
	}, {
		coords:      [109.500,121.218],
		name:        "s:fornhala"
	}, {
		coords:      [105.015,160.969],
		name:        "s:distillery"
	}, {
		coords:      [102.391,168.156],
		name:        "s:grotto"
	}, {
		coords:      [113.641,146.906],
		name:        "s:palisade"
	}, {
		coords:      [117.656,106.469],
		name:        "s:arinbjorn"
	}, {
		coords:      [120.469,117.688],
		name:        "s:sund"
	}, {
		coords:      [123.968,129.484],
		name:        "s:fayrlund"
	}, {
		coords:      [119.437,139.031],
		name:        "s:boxholm"
	}, {
		coords:      [129.937,133.312],
		name:        "s:rannvaig"
	}, {
		coords:      [128.687,148.750],
		name:        "s:blandare"
	}, {
		coords:      [127.656,162.031],
		name:        "s:druidsCamp"
	}, {
		coords:      [128.594,169.781],
		name:        "s:redgill"
	}, {
		coords:      [132.875,156.750],
		name:        "s:abandonedSawmill"
	}, {
		coords:      [135.797,164.703],
		name:        "s:gedyneith"
	}, {
		coords:      [142.078,169.094],
		name:        "s:whaleGraveyard"
	}, {
		coords:      [136.469,130.375],
		name:        "s:crossroads"
	}, {
		coords:      [139.969,145.063],
		name:        "s:minersCamp"
	}, {
		coords:      [141.312,101.312],
		name:        "s:eldbergLighthouse"
	}, {
		coords:      [142.781,152.906],
		name:        "s:kaerGelen"
	}, {
		coords:      [146.712,125.000],
		name:        "s:kaerTroldeHarbor"
	}, {
		coords:      [153.625,124.266],
		name:        "s:bridgeToKaerTrolde"
	}, {
		coords:      [145.688,138.828],
		name:        "s:rogne"
	}, {
		coords:      [150.766,150.359],
		name:        "s:yustiannasGrotto"
	}, {
		coords:      [153.688,162.437],
		name:        "s:giantsToes"
	}, {
		coords:      [158.859,136.078],
		name:        "s:ancientCrypt"
	}],
	// ----------------- Smugglers' Caches --------------
	smugglers: [{
		coords:      [[131.219,116.125],
		             [134.875,110.625],
		             [138.625,116.938],
		             [136.031,76.750],
		             [152.532,66.437],
		             [167.750,99.875],
		             [163.812,126.656],
		             [175.813,158.031],
		             [180.812,185.750],
		             [179.687,182.437],
		             [132.437,194.437],
		             [65.343,136.000],
		             [62.125,118.282],
		             [71.625,95.313],
		             [101.687,96.062],
		             [119.657,97.406],
		             [119.094,85.969]]
	}, {
		coords:      [168.375,175.313],  // 5x Drowner (L10) (in sk_poe_064)
		name:        "drowner",
		level:       "#10",
		underwater:  true,
		notInGame:   true
	}, {
		coords:      [56.938,65.187],    // Drowner (L10)
		name:        "drowner",
		level:       "#10",
		underwater:  true
	}, {
		coords:      [197.188,112.375],  // 5x-7x Siren (L13) (in water_pois/sk67_contraband_ship)
		id:          "sirenCache",
		name:        "siren",
		level:       "#13"
	}, {
		coords:      [[102.562,208.500],  // Siren (L13)
		             [133.906,94.313],
		             [138.468,93.250],
		             [179.937,107.656],
		             [170.844,211.813],
		             [87.062,92.625]],
		name:        "siren",
		level:       "#13"
	}, {
		coords:      [[164.625,134.094],  // 4x Drowned Dead (L18)
		             [62.187,161.437],    // 5x Drowned Dead (L18)
		             [139.781,65.000],    // Drowned Dead (L18)
		             [173.375,127.781],
		             [169.938,143.969],
		             [162.937,149.218],
		             [146.500,171.938],
		             [147.156,179.375],
		             [144.157,185.469],
		             [143.813,194.406],
		             [153.281,178.625],
		             [153.406,171.438],
		             [167.500,186.375],
		             [180.750,175.875],
		             [197.374,163.874],
		             [195.313,135.750],
		             [160.656,79.750]],
		name:        "drowneddead",
		level:       "#18"
	}, {
		coords:      [[144.469,114.656],  // Ekhidna (L16)
		             [87.781,153.969],
		             [83.969,157.906],
		             [97.000,180.500],
		             [79.749,111.938],
		             [152.125,86.437],
		             [123.282,82.500],
		             [123.828,93.406],
		             [148.906,108.156],
		             [154.750,111.094],
		             [160.594,111.313],
		             [157.375,103.094],
		             [179.937,130.156],
		             [200.063,145.437],
		             [207.126,87.562],
		             [95.094,169.719]],
		name:        "ekhidna",
		level:       "#16"
	}, {
		coords:      [143.813,202.156],   // Drowned Dead (L18), Mucknixer (L15)
		name:        "drowneddead",
		level:       "#15 & 18"
	}],
	// ----------------- Spoils of War ------------------
	spoils: [{
		coords:      [[61.750,106.813],
		             [82.281,169.781]]
	}, {
		coords:      [[109.781,182.719], // Ekhidna (L16)
		             [173.844,106.313]],
		name:        "ekhidna",
		level:       "#16"
	}, {
		coords:      [136.563,39.062],   // Siren (L13)
		name:        "siren",
		level:       "#13"
	}, {
		coords:      [[139.906,49.344],  // Drowned Dead (L18)
		             [202.499,131.438],
		             [167.344,118.125]],
		name:        "drowneddead",
		level:       "#18"
	}],
	// ----------------- Stashes ------------------------
	stash: [{
		coords:      [148.871,125.902]
	}],
	// ----------------- Treasure -----------------------
	treasure: [{
		coords:      [[62.468,177.157],
		             [113.563,53.547],
		             [133.375,127.844],
		             [134.531,125.812],
		             [143.000,120.219],
		             [137.531,143.407],
		             [149.312,152.875],
		             [63.530,67.750],
		             [135.015,127.094],
		             [135.563,125.047],
		             [138.453,121.937],
		             [58.202,207.938],
		             [150.047,164.532],
		             [179.640,81.703],
		             [180.015,81.781],
		             [186.500,71.000],
		             [198.969,118.641],
		             [200.250,110.688],
		             [196.281,112.140],
		             [195.359,100.812],
		             [199.906,99.531],
		             [195.398,94.516],
		             [180.110,137.765],
		             [154.500,191.938],
		             [191.250,198.437],
		             [151.344,85.469],
		             [117.438,73.375],
		             [63.968,103.500],
		             [99.952,160.219],
		             [105.031,72.125],
		             [106.938,68.000],
		             [58.141,191.640],
		             [141.406,128.734],
		             [144.953,120.281],
		             [134.000,141.094],
		             [140.547,144.532],
		             [127.312,151.703],
		             [122.469,136.328],
		             [122.187,137.500],
		             [122.813,137.735],
		             [122.500,137.703],
		             [123.625,136.938],
		             [121.562,138.453],
		             [120.129,141.445],
		             [120.453,140.859],
		             [111.844,143.125],
		             [109.640,120.640],
		             [109.313,121.859],
		             [108.968,120.750],
		             [106.328,119.172],
		             [77.001,153.391],
		             [76.017,155.781],
		             [79.126,143.422],
		             [86.156,127.594],
		             [86.718,127.594],
		             [87.407,122.500],
		             [89.579,118.844],
		             [91.812,121.375],
		             [96.016,125.344],
		             [95.359,125.500],
		             [92.594,124.266],
		             [95.484,112.391],
		             [112.500,108.703],
		             [114.484,105.484],
		             [120.969,217.172],
		             [118.562,219.468],
		             [124.921,222.031],
		             [196.891,178.860],
		             [197.360,178.750],
		             [197.376,179.484],
		             [186.047,69.610],
		             [185.953,68.203],
		             [185.750,71.672],
		             [198.625,144.594],
		             [194.719,111.344],
		             [197.579,98.109],
		             [198.532,100.422],
		             [199.609,97.797],
		             [195.969,100.594],
		             [195.437,95.203],
		             [197.235,93.610],
		             [197.188,94.688],
		             [196.891,90.953],
		             [197.609,90.656],
		             [199.046,90.109],
		             [196.906,87.313],
		             [196.750,88.032],
		             [195.937,88.938],
		             [196.313,89.625],
		             [143.797,153.359],
		             [99.625,137.984],
		             [94.485,123.750],
		             [135.078,98.422],
		             [198.031,176.969],
		             [196.625,173.859],
		             [175.844,107.922],
		             [149.281,83.594],
		             [68.749,54.313],
		             [99.469,192.187],
		             [87.969,38.188],
		             [88.031,39.219],
		             [103.844,46.188],
		             [114.000,67.640],
		             [105.797,69.547],
		             [106.938,66.750],
		             [106.469,66.516],
		             [105.969,66.063],
		             [106.047,64.828],
		             [109.898,68.047],
		             [102.047,62.547],
		             [102.328,68.266],
		             [117.422,124.719],
		             [137.074,223.773],
		             [105.633,66.742]]
	}, {
		coords:      [152.953,152.797],
		extraDesc:   "s:treasure.solution.desc"
	}, {
		coords:      [95.593,65.812],
		extraDesc:   "s:treasure.toodeep.desc",
		special:     true
	}, {
		coords:      [62.719,192.312],
		underground: true,
		entrances:   "harviken_den"
	}, {
		coords:      [134.250,101.703],
		underground: true,
		entrances:   "pearls_cave"
	}, {
		coords:      [[127.765,218.297],
		             [129.047,217.906]],
		underground: true,
		entrances:   "fame_cave"
	}, {
		coords:      [84.204,133.157],
		underground: true,
		entrances:   "shroom_cave"
	}, {
		coords:      [101.234,118.735],
		underground: true,
		entrances:   "fart_cave"
	}, {
		coords:      [[104.203,168.391],
		             [104.438,165.969],
		             [102.500,166.937]],
		underground: true,
		entrances:   "grotto"
	}, {
		coords:      [122.813,137.195],
		underground: true,
		entrances:   "boxholm_ruins"
	}, {
		coords:      [60.469,201.125],
		underground: true,
		entrances:   "trottheim_den"
	}, {
		coords:      [[149.672,152.594],
		             [148.859,152.156],
		             [148.453,151.281],
		             [149.656,150.813]],
		underground: true,
		entrances:   "yustianna_grotto"
	}, {
		coords:      [[114.078,128.578],
		             [113.031,129.688]],
		underground: true,
		entrances:   "fornhala_den"
	}, {
		coords:      [102.406,63.687],
		underground: true,
		entrances:   "urskar_boothouse_cave"
	}, {
		coords:      [[149.668,136.836],
		             [154.203,134.109],
		             [153.996,133.996],
		             [154.484,133.375],
		             [153.672,135.500],
		             [153.484,133.328],
		             [150.000,133.344],
		             [149.688,131.547],
		             [148.723,135.371],
		             [150.066,135.125],
		             [150.508,135.258],
		             [149.125,136.375],
		             [155.492,133.063],
		             [154.281,136.039],
		             [154.109,136.078],
		             [150.875,135.648],
		             [149.746,137.098],
		             [150.348,136.777],
		             [150.449,135.164]],
		underground: true,
		entrances:   "sunstone_cave"
	}, {
		coords:      [144.500,132.250],
		underground: true,
		entrances:   "disturbed_crypt"
	}, {
		coords:      [193.765,175.266],
		underground: true,
		entrances:   "slide_trophy_cave"
	}, {
		coords:      [[94.230,58.766],
		             [94.406,63.250],
		             [95.235,62.562],
		             [96.738,61.816],
		             [94.905,61.672],
		             [95.079,60.703],
		             [96.031,59.985],
		             [92.921,62.719],
		             [95.938,62.918],
		             [95.000,63.609]],
		underground: true,
		entrances:   "urskar_tordarroch_cave"
	}, {
		coords:      [[146.657,221.594],
		             [147.219,221.218],
		             [150.219,124.765],
		             [149.594,124.656],
		             [63.514,176.687],
		             [144.031,167.656],
		             [156.656,163.484],
		             [157.469,164.093],
		             [197.188,90.063],
		             [191.062,196.938],
		             [156.875,191.781],
		             [134.406,224.687],
		             [119.312,219.562],
		             [119.641,220.109],
		             [129.000,101.406],
		             [125.297,111.813],
		             [97.953,155.109],
		             [98.906,160.219],
		             [133.688,125.250],
		             [121.328,130.266],
		             [111.453,142.343],
		             [116.547,139.328],
		             [98.250,155.094],
		             [143.297,170.016],
		             [146.437,166.188],
		             [147.969,165.094],
		             [151.094,164.406],
		             [152.532,163.750],
		             [157.687,164.312],
		             [77.094,152.485],
		             [137.547,207.109],
		             [189.062,170.656],
		             [202.282,147.844],
		             [195.218,110.984],
		             [196.484,97.875],
		             [109.812,72.563],
		             [119.937,59.109],
		             [108.512,74.340],
		             [75.953,157.234],
		             [186.188,75.063],
		             [195.594,95.406]],
		underwater:  true
	}, {
		coords:      [151.562,210.250],
		underwater:  true,
		during:      "sidequest.last"
	}, {
		coords:      [138.390,229.500],
		underwater:  true,
		underground: true,
		entrances:   "",
		during:      "sidequest.last"
	}, {
		coords:      [103.281,167.062],
		underwater:  true,
		underground: true,
		entrances:   "grotto"
	}, {
		coords:      [[194.547,176.281],
		             [192.015,175.547]],
		underwater:  true,
		underground: true,
		entrances:   "slide_trophy_cave"
	}, {
		coords:      [[93.961,61.934],
		             [92.449,61.953],
		             [95.843,58.828],
		             [91.094,63.422]],
		underwater:  true,
		underground: true,
		entrances:   "urskar_tordarroch_cave"
	}, {
		coords:      [196.860,109.000],
		underwater:  true,
		unreachable: true
	}],
	// ----------------- Treasure Hunts -----------------
	treasurehunt: [{
		coords:      [189.609,184.875],
		name:        "nilf"
	}, {
		coords:      [115.086,56.695],
		name:        "precious"
	}, {
		coords:      [120.640,138.891],
		name:        "inheritance"
	}, {
		coords:      [122.636,153.610],
		name:        "marks",
		notInGame:   true
	}, {
		coords:      [181.718,136.438],
		name:        "unlucky"
	}, {
		coords:      [89.250,181.187],
		name:        "ironsides"
	}, {
		coords:      [171.125,77.625],
		name:        "dare"
	}, {
		coords:      [103.547,65.547],
		name:        "shortcut"
	}, {
		coords:      [58.327,182.297],
		name:        "depths"
	}, {
		coords:      [124.000,151.938],
		name:        "praised"
	}, {
		coords:      [99.735,149.094],
		name:        "fortune"
	}, {
		coords:      [134.062,102.094],
		name:        "pearls"
	}, {
		coords:      [103.204,71.579],
		name:        "ruins"
	}, {
		coords:      [153.703,123.391],
		name:        "scav_bear1"
	}, {
		coords:      [153.703,123.533],
		name:        "scav_bear2"
	}, {
		coords:      [153.703,123.675],
		name:        "scav_bear3"
	}, {
		coords:      [153.703,123.818],
		name:        "scav_bear4"
	}, {
		coords:      [153.703,123.960],
		name:        "scav_wolf3"
	}, {
		coords:      [153.703,124.102],
		name:        "scav_wolf6"
	}]
}; }; let calcInteriors = function(scale) { return {
	troll: calcInteriorBounds({
			t01: { size: { w:  622, h:  622 }, off: { x: 296, y:   0 } },
			t03: { size: { w: 1600, h: 1600 }, off: { x:   0, y: 177 } }
		}, { x: 1312, y: 1502 }, { lat: 108.648, lng: 56.133 }, scale),
	villageSmith: calcInteriorBounds({
			g01: { size: { w: 490, h: 490 }, off: { x: 0, y: 0 } }
		}, { x: 278, y: 119 }, { lat: 97.031, lng: 64.125 }, scale),
	villageMain: calcInteriorBounds({
			g02: { size: { w: 1350, h: 1350 }, off: { x:    0, y:   0 } },
			g03: { size: { w:  692, h:  692 }, off: { x:  735, y: 168 } },
			g04: { size: { w: 1324, h: 1324 }, off: { x:  305, y: 748 } },
			g05: { size: { w:  726, h:  726 }, off: { x: 1083, y: 611 } }
		}, { x: 320, y: 1195 }, { lat: 93.977, lng: 59.188 }, scale),
	villageDrop1: calcInteriorBounds({
			g06: { size: { w: 498, h: 498 }, off: { x: 0, y: 0 } }
		}, { x: 439, y: 55 }, { lat: 97.383, lng: 62.602 }, scale),
	villageDrop2: calcInteriorBounds({
			g07: { size: { w: 666, h: 666 }, off: { x: 0, y: 0 } }
		}, { x: 506, y: 127 }, { lat: 97.234, lng: 61.102 }, scale),
	sunstone: calcInteriorBounds({
			s01: { size: { w: 1930, h: 2072 }, off: { x:  120, y:    0 } },
			s03: { size: { w: 1347, h: 1347 }, off: { x:    0, y: 1575 } },
			m01: { size: { w: 1156, h: 1156 }, off: { x:  856, y: 1821 } },
			e01: { size: { w: 1042, h: 1042 }, off: { x: 1170, y: 1895 } },
			e02: { size: { w:  972, h:  972 }, off: { x:  575, y: 1627 } }
		}, { x: 1451, y: 2337 }, { lat: 150.109, lng: 136.016 }, scale)
}; };

registerMap({
	name:          "skellige",
	ns:            "s",
	bounds:        [{ lat: 0, lng: 0 }, { lat: 256, lng: 256 }],
	initialPos:    [128, 128],
	minZoom:       2,
	maxZoom:       8,
	minNativeZoom: 2,
	maxNativeZoom: 6,
	initialZoom:   2,
	getMapData:    function() { return getMapData(calcInteriors(256.0)); }
}); }
