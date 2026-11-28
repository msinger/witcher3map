{ let getMapData = function() { return {
	// ----------------- Abandoned Sites ----------------
	abandoned: [{
		coords:      [[126.938,212.594],
		             [124.281,217.484],
		             [134.359,137.641],
		             [115.312,116.500],
		             [99.438,149.766]]
	}],
	// ----------------- Alchemy Supplies ---------------
	alchemy: [{
		coords:      [136.875,218.109]
	}, {
		coords:      [130.828,133.157],
		weakBefore:  "sidequest.nithing"
	}, {
		coords:      [137.453,164.062],
		extraLabel:  "s:alchemy.gremist.label",
		notBefore:   "sidequest.practicum"
	}],
	// ----------------- Armorers -----------------------
	armorer: [{
		coords:      [[130.156,221.844],
		             [192.109,179.656]],
		extraLabel:  "craftlevel.amateur"
	}, {
		coords:      [[94.406,124.938],
		             [153.859,123.156]],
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
		             [167.687,65.672],
		             [129.812,139.031],
		             [96.265,115.719],
		             [141.281,171.562],
		             [155.750,162.813]]
	}, {
		coords:      [196.313,114.937],
		notInGame:   true
	}, {
		coords:      [[198.063,172.602], // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _an_skellig/an_skellig_01)
		             [189.898,174.820],  // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _an_skellig/an_skellig_01)
		             [192.297,184.656]], // 1x Spear-2H (L14), 1x Club (L13), 1x Axe (L16) (in _an_skellig/an_skellig_01)
		level:       "#13, 14 & 16",
		notInGame:   true
	}, {
		coords:      [197.906,174.555],  // 1x Spear-2H (L24), 1x Axe-Shield (L24), 1x Axe-2H (L24) (in _an_skellig/an_skellig_01)
		level:       "#24",
		notInGame:   true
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
		extraLabel:  "craftlevel.journeyman"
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
		             [179.375,139.875],
		             [190.500,172.062],
		             [191.093,178.281],
		             [191.250,179.125],
		             [145.735,84.876],
		             [183.281,71.407],
		             [90.750,116.610],
		             [124.266,108.079],
		             [135.172,98.109],
		             [102.000,142.063],
		             [98.798,149.969],
		             [115.297,170.343],
		             [143.610,170.422],
		             [129.704,131.188],
		             [159.390,135.579],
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
		coords:      [117.282,53.625],
		notBefore:   "mainquest.mists"
	}, {
		coords:      [149.000,210.093],
		notBefore:   "sidequest.last"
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
		coords:      [147.110,125.407],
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
		coords:      [121.641,129.047],
		name:        "heart"
	}],
	// ----------------- Entrances ----------------------
	entrance: [{
		coords:      [[58.327,182.672],
		             [62.452,183.172],
		             [139.453,216.625],
		             [138.172,214.343],
		             [133.219,217.719],
		             [130.969,215.687],
		             [108.625,56.093],
		             [95.954,64.797],
		             [138.438,124.156],
		             [105.239,160.969],
		             [113.641,164.172],
		             [116.765,156.266],
		             [142.500,142.031],
		             [135.687,161.625],
		             [135.578,162.547],
		             [135.860,163.703],
		             [127.375,226.437],
		             [128.656,226.266],
		             [138.875,216.234],
		             [96.531,58.937],
		             [108.625,53.250],
		             [111.438,56.187],
		             [112.719,55.031],
		             [114.093,54.250]]
	}, {
		coords:      [[135.938,165.328],
		             [189.781,174.469],
		             [130.984,147.969],
		             [93.968,58.750],
		             [96.875,64.203],
		             [96.968,63.703]],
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
		coords:      [[164.188,63.828],
		             [164.719,66.313]],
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
		notBefore:   "sidequest.undvik"
	}, {
		coords:      [[78.640,145.688],
		             [81.547,145.703]],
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
		groupId:     "pearls_cave"
	}, {
		coords:      [102.437,168.375],
		groupId:     "grotto"
	}, {
		coords:      [142.250,132.125],
		groupId:     "disturbed_crypt"
	}, {
		coords:      [137.187,164.156],
		notBefore:   "sidequest.practicum"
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
		notBefore:   "sidequest.gambit",
		groupId:     "trolde_passage"
	}, {
		coords:      [[96.312,64.672],
		             [97.657,62.516]],
		notInGame:   true,
		groupId:     "urskar_tordarroch_cave"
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
	}],
	// ----------------- Events -------------------------
	event: [{
		coords:      [117.001,109.313],
		name:        "wild"
	}, {
		coords:      [102.095,116.610],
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
		coords:      [[72.344,166.219],
		             [114.688,66.000],
		             [81.298,37.812],
		             [66.421,182.922],
		             [135.344,212.469],
		             [113.984,124.984],
		             [155.875,139.125],
		             [135.953,128.485],
		             [134.344,168.312],
		             [106.813,106.656],
		             [141.968,120.812],
		             [79.189,147.750],
		             [87.718,140.438],
		             [197.313,106.000],
		             [199.813,129.937],
		             [204.875,133.063],
		             [206.937,139.125],
		             [202.438,150.562],
		             [172.594,216.750],
		             [199.125,122.688],
		             [80.593,177.031]]
	}, {
		coords:      [132.281,148.093],
		underground: true,
		entrances:   "blandare_grave"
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
		             [95.283,124.903],
		             [121.217,106.604],
		             [102.380,140.861],
		             [154.056,122.986]],
		extraLabel:  "blacksmith.label"
	}, {
		coords:      [[130.019,222.621],
		             [63.718,187.766],
		             [175.255,72.919],
		             [92.019,117.799],
		             [122.871,130.533],
		             [102.910,141.986],
		             [128.895,149.986],
		             [150.234,125.797],
		             [129.391,131.625]],
		extraLabel:  "shopkeeper.label"
	}, {
		coords:      [[130.238,221.986],
		             [192.174,179.798],
		             [94.483,125.023],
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
	}],
	// ----------------- Gwent Quests -------------------
	gwentquest: [{
		coords:      [135.875,165.063],
		name:        "ermion",
		quest:       "sidequest.gw_skellige",
		notBefore:   "mainquest.echoes"
	}, {
		coords:      [137.453,164.250],
		name:        "gremist",
		extraDesc:   "gwentquest.afterPlayer",
		quest:       "sidequest.gw_skellige",
		afterQuest:  "sidequest.gw_skellige",
		afterPlayer: "ermion",
		notBefore:   "sidequest.practicum"
	}, {
		coords:      [151.375,122.390],
		name:        "crach",
		extraDesc:   "gwentquest.afterPlayer",
		quest:       "sidequest.gw_skellige",
		afterQuest:  "sidequest.gw_skellige",
		afterPlayer: "ermion",
		notBefore:   "mainquest.king"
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
		notBefore:   "mainquest.king"
	}],
	// ----------------- Harbors ------------------------
	harbor: [{
		coords:      [[147.422,122.953],
		             [159.813,135.391],
		             [130.593,131.344],
		             [122.031,105.141],
		             [134.625,98.141],
		             [109.485,75.860],
		             [117.203,69.047],
		             [91.937,114.625],
		             [64.813,189.719],
		             [100.719,142.968],
		             [98.156,149.656],
		             [102.093,170.094],
		             [132.844,223.407],
		             [127.781,170.906],
		             [190.469,179.219],
		             [176.438,74.968],
		             [141.344,51.438],
		             [124.625,210.500]]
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
	}],
	// ----------------- Hidden Treasure ----------------
	hidden: [{
		coords:      [[103.062,45.031],
		             [59.812,121.906],
		             [210.938,89.063]]
	}, {
		coords:      [[143.125,81.563],
		             [127.469,115.656],
		             [76.063,155.531],
		             [135.906,173.437],
		             [175.406,105.125],
		             [193.343,146.406]],
		guarded:     true
	}, {
		coords:      [153.187,136.312],
		underground: true,
		entrances:   "sunstone_cave",
		notBefore:   "mainquest.sunstone"
	}, {
		coords:      [171.719,83.500],   // {5h-21h: 7x, 21h-5h: 10x} Siren (L13) (in sk_poe_038)
		guarded:     true,
		name:        "siren",
		level:       "#13"
	}, {
		coords:      [154.656,96.125],   // 4x-6x Drowner (L18) (in sk_poe_200)
		guarded:     true,
		name:        "drowneddead",
		level:       "#18"
	}],
	// ----------------- Hollow Trees -------------------
	hollow: [{
		coords:      [[134.812,145.000],
		             [133.844,144.359],
		             [134.141,144.656],
		             [135.406,145.547],
		             [135.875,144.906],
		             [138.468,144.812],
		             [141.328,146.547],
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
		             [117.500,121.453],
		             [180.375,81.328],
		             [181.890,137.141],
		             [202.765,149.890],
		             [202.063,150.578],
		             [155.875,191.750],
		             [108.000,106.343],
		             [111.547,69.218],
		             [105.719,70.844],
		             [109.485,63.094],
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
		             [107.954,72.203],
		             [108.157,70.688],
		             [112.031,67.969],
		             [109.359,54.375],
		             [104.593,69.031],
		             [102.531,73.765],
		             [100.367,63.797],
		             [203.281,150.766]]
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
		coords:      [174.906,86.813],  // {5h-19h: 6x-8x, 19h-5h: 8x-10x} Siren (L13) (in sk_poe_037)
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
		coords:      [187.500,67.031],  // {6h-18h: 6x-8x, 18h-6h: 10x-12x} Siren (L13) (in sk_poe_052)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[185.469,70.734], [183.969,65.547], [185.375,63.594], [187.797,63.172], [190.250,66.344],
			        [189.781,70.234], [186.766,71.344]]
		}]
	}, {
		coords:      [186.031,74.906],  // 6x Drowner (L10) (in sk_poe_061)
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
		coords:      [83.750,198.313],  // {5h-21h: 7x, 21h-5h: 9x} Siren (L13) (in sk_poe_116)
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
		coords:      [56.000,200.656],  // 7x Siren (L13) (in sk_poe_127)
		name:        "siren",
		level:       "#13",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[56.859,198.672], [58.281,202.063], [55.406,203.563], [53.688,199.391]]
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
		coords:      [69.156,182.094],  // {5h-21h: 5x, 21h-5h: 8x} Siren (L13) (in sk_poe_146)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[71.781,179.844], [71.656,185.438], [66.344,184.969], [66.688,179.219]]
		}]
	}, {
		coords:      [70.906,169.188],  // {5h-21h: 4x, 21h-5h: 6x} Siren (L13) (in sk_poe_151)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[75.844,163.281], [74.531,175.531], [66.313,174.719], [68.063,162.781]]
		}]
	}, {
		coords:      [73.813,154.875],  // {5h-21h: 5x, 21h-5h: 7x} Siren (L13) (in sk_poe_152)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[76.563,149.250], [80.594,158.688], [71.438,161.781], [68.375,151.844]]
		}]
	}, {
		coords:      [101.688,65.266],  // {5h-21h: 5x, 21h-5h: 9x} Siren (L13) (in sk_poe_173)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[101.906,63.156], [103.000,64.828], [103.547,65.828], [102.906,67.766], [101.266,66.828],
			        [100.656,66.016], [100.125,63.906], [100.922,63.109]]
		}]
	}, {
		coords:      [95.094,45.125],   // {5h-21h: 5x, 21h-5h: 7x} Siren (L13) (in sk_poe_175)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[99.281,40.938], [98.906,50.375], [90.438,49.938], [90.844,40.313]]
		}]
	}, {
		coords:      [110.719,32.500],  // {5h-21h: 10x, 21h-5h: 13x} Siren (L13) (in sk_poe_176)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[116.656,27.813], [117.031,37.938], [104.875,38.438], [104.156,27.563]]
		}]
	}, {
		coords:      [104.250,49.531],  // {5h-21h: 12x, 21h-5h: 15x} Siren (L13) (in sk_poe_177)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[107.531,46.906], [107.375,52.656], [100.938,52.656], [100.938,46.906]]
		}]
	}, {
		coords:      [116.000,47.469],  // {5h-21h: 15x, 21h-5h: 18x} Siren (L13) (in sk_poe_178)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[119.656,44.906], [119.656,50.781], [112.656,50.781], [112.656,44.906]]
		}]
	}, {
		coords:      [131.406,32.500],  // {5h-21h: 15x, 21h-5h: 18x} Siren (L13) (in sk_poe_179)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[136.063,28.875], [136.063,36.781], [126.563,36.781], [126.563,28.875]]
		}]
	}, {
		coords:      [131.344,54.156],  // {5h-21h: 10x, 21h-5h: 13x} Siren (L13) (in sk_poe_180)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[137.125,49.031], [137.125,59.594], [125.063,59.594], [125.063,49.031]]
		}]
	}, {
		coords:      [137.813,75.781],  // {5h-21h: 15x, 21h-5h: 18x} Siren (L13) (in sk_poe_181)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[140.875,72.375], [140.875,81.156], [132.219,81.156], [132.219,72.375]]
		}]
	}, {
		coords:      [154.625,64.000],  // {5h-21h: 10x, 21h-5h: 13x} Siren (L13) (in sk_poe_182)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[158.063,61.063], [158.063,71.313], [147.813,71.313], [147.813,61.063]]
		}]
	}, {
		coords:      [151.469,52.688],  // {5h-21h: 12x, 21h-5h: 15x} Siren (L13) (in sk_poe_183)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[156.625,48.281], [157.469,57.594], [146.000,57.594], [146.281,48.281]]
		}]
	}, {
		coords:      [180.813,36.063],  // {5h-21h: 12x, 21h-5h: 15x} Siren (L13) (in sk_poe_184)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[187.125,30.250], [187.125,41.800], [174.750,41.800], [174.750,30.250]]
		}]
	}, {
		coords:      [186.000,122.250], // {5h-21h: 12x, 21h-5h: 15x} Siren (L13) (in sk_poe_185)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[191.063,117.000], [192.313,127.375], [179.750,127.375], [180.938,116.875]]
		}]
	}, {
		coords:      [164.969,128.813], // {5h-21h: 15x, 21h-5h: 18x} Siren (L13) (in sk_poe_186)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[167.625,125.531], [167.625,130.750], [161.063,130.750], [160.563,124.688]]
		}]
	}, {
		coords:      [176.250,155.625], // {5h-21h: 10x, 21h-5h: 13x} Siren (L13) (in sk_poe_187)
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
		coords:      [179.813,197.688], // 5x Siren (L13) (in sk_poe_189)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[182.438,195.688], [182.438,199.750], [177.375,199.750], [177.375,195.688]]
		}]
	}, {
		coords:      [185.781,200.188], // 6x Siren (L13) (in sk_poe_189)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[187.719,197.750], [187.719,202.688], [183.813,202.688], [183.813,197.750]]
		}]
	}, {
		coords:      [169.000,198.688], // 5x Siren (L13) (in sk_poe_189)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[170.875,196.938], [170.875,200.500], [167.125,200.500], [167.125,196.938]]
		}]
	}, {
		coords:      [171.656,202.656], // 5x Siren (L13) (in sk_poe_189)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[173.188,201.219], [173.188,204.219], [170.188,204.219], [170.188,201.219]]
		}]
	}, {
		coords:      [166.156,202.750], // 5x Siren (L13) (in sk_poe_189)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[167.813,201.188], [167.813,204.188], [164.625,204.188], [164.625,201.188]]
		}]
	}, {
		coords:      [133.688,184.750], // 6x Siren (L13) (in sk_poe_190)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[136.188,182.250], [136.188,187.513], [131.063,187.513], [131.063,182.250]]
		}]
	}, {
		coords:      [134.500,192.875], // 6x Siren (L13) (in sk_poe_190)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[136.875,191.188], [136.875,197.000], [129.813,197.000], [129.813,191.188]]
		}]
	}, {
		coords:      [89.125,204.438],  // 5x Siren (L13) (in sk_poe_191)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[90.563,203.125], [90.563,205.750], [87.750,205.750], [87.750,203.125]]
		}]
	}, {
		coords:      [92.813,207.938],  // 6x Siren (L13) (in sk_poe_191)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[94.500,206.813], [94.500,209.188], [91.438,209.188], [91.438,206.813]]
		}]
	}, {
		coords:      [83.500,169.188],  // 5x Siren (L13) (in sk_poe_192)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[84.688,167.719], [84.688,171.063], [81.875,171.063], [81.875,167.719]]
		}]
	}, {
		coords:      [80.125,165.531],  // 6x Siren (L13) (in sk_poe_192)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[81.313,164.219], [81.313,166.844], [78.813,166.844], [78.813,164.219]]
		}]
	}, {
		coords:      [73.375,136.875],  // 5x Siren (L13) (in sk_poe_193)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[75.313,134.313], [75.313,139.563], [71.125,139.563], [71.125,134.313]]
		}]
	}, {
		coords:      [69.688,130.844],  // 6x Siren (L13) (in sk_poe_193)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[71.594,128.969], [71.594,132.938], [67.563,132.938], [67.563,128.969]]
		}]
	}, {
		coords:      [66.969,137.063],  // 6x Siren (L13) (in sk_poe_193)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[68.219,134.188], [68.219,138.781], [64.094,138.781], [64.094,134.188]]
		}]
	}, {
		coords:      [77.438,76.813],   // 5x Siren (L13) (in sk_poe_195)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[80.188,74.000], [80.188,79.688], [74.625,79.688], [74.625,74.000]]
		}]
	}, {
		coords:      [74.188,70.094],   // 6x Siren (L13) (in sk_poe_195)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[76.281,67.875], [76.281,72.375], [71.906,72.375], [71.906,67.875]]
		}]
	}, {
		coords:      [70.500,76.531],   // 6x Siren (L13) (in sk_poe_195)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[72.719,73.938], [72.719,79.344], [68.250,79.344], [68.250,73.938]]
		}]
	}, {
		coords:      [93.906,50.656],   // 5x Siren (L13) (in sk_poe_196)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[96.219,49.125], [96.219,52.188], [92.031,52.188], [92.031,49.125]]
		}]
	}, {
		coords:      [90.375,44.594],   // 6x Siren (L13) (in sk_poe_196)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[92.281,42.875], [92.281,46.531], [88.344,46.531], [88.344,42.875]]
		}]
	}, {
		coords:      [86.875,49.875],   // 6x Siren (L13) (in sk_poe_196)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[88.688,48.125], [88.688,51.563], [84.906,51.563], [84.906,48.125]]
		}]
	}, {
		coords:      [110.188,97.188],  // 5x Siren (L13) (in sk_poe_197)
		name:        "siren",
		level:       "#13",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[112.000,95.500], [112.000,99.188], [108.063,99.188], [108.063,95.500]]
		}]
	}, {
		coords:      [105.938,90.813],  // 6x Siren (L13) (in sk_poe_197)
		name:        "siren",
		level:       "#13",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[108.625,88.625], [108.625,93.188], [103.125,93.188], [103.125,88.625]]
		}]
	}, {
		coords:      [102.750,97.438],  // 6x Siren (L13) (in sk_poe_197)
		name:        "siren",
		level:       "#13",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[104.313,94.250], [104.313,98.500], [99.438,98.500], [99.438,94.250]]
		}]
	}, {
		coords:      [139.688,117.969], // 6x Siren (L13) (in sk_poe_198)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[141.094,115.688], [141.094,119.281], [137.344,119.281], [137.344,115.688]]
		}]
	}, {
		coords:      [136.375,111.125], // 6x Siren (L13) (in sk_poe_198)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[137.500,108.813], [137.500,112.656], [133.281,112.656], [133.281,108.813]]
		}]
	}, {
		coords:      [132.625,116.969], // 6x Siren (L13) (in sk_poe_198)
		name:        "siren",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[134.250,114.844], [134.250,118.313], [129.625,118.313], [129.625,114.844]]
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
		notDuring:   "sidequest.nowheres",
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
		coords:      [194.547,175.484], // 1x Cyclops (L16) (in _an_skellig/an_skellig_01/cyclop_01)
		name:        "cyclops",
		level:       "#16",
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
	}],
	// ----------------- Monster Dens -------------------
	monsterden: [{
		coords:      [57.905,200.156],
		groupId:     "trottheim_den"
	}, {
		coords:      [62.827,192.032],
		groupId:     "harviken_den"
	}, {
		coords:      [150.031,136.219],
		groupId:     "sunstone_cave"
	}, {
		coords:      [110.485,128.109],
		groupId:     "fornhala_den"
	}, {
		coords:      [144.313,153.000]
	}, {
		coords:      [147.531,157.625],
		groupId:     "ruins_northeast_of_gelen"
	}],
	// ----------------- Monster Nests ------------------
	monsternest: [{
		coords:      [[193.438,170.609],
		             [134.516,125.047],
		             [99.391,134.313],
		             [133.515,131.078],
		             [99.328,148.812]]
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
		id:          "herbalist_pid"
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
		notBefore:   "sidequest.gambit"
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
		coords:      [167.500,194.313],
		label:       "s:poi.gship.label",
		extraDesc:   "s:poi.gship.desc"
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
		             [103.157,72.609],
		             [102.344,73.047]],
		label:       "s:poi.nail.label",
		extraDesc:   "s:poi.nail.desc"
	}, {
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
		coords:      [142.938,152.297],
		id:          "mastercraftedFelineSteelSwordDiag",
		upgrade:     "mastercrafted",
		school:      "feline",
		items:       "steelSword"
	}, {
		coords:      [110.571,127.217],
		id:          "mastercraftedGriffinSilverSwordDiag",
		upgrade:     "mastercrafted",
		school:      "griffin",
		items:       "silverSword"
	}, {
		coords:      [79.991,145.634],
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
		coords:      [101.648,116.657],
		id:          "enhancedUrsineBootsDiag",
		upgrade:     "enhanced",
		school:      "ursine",
		items:       "boots",
		underground: true,
		entrances:   "fart_cave"
	}, {
		coords:      [164.616,63.928],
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
		coords:      [123.000,136.172],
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
		coords:      [131.219,204.297],
		id:          "superiorWolvenSteelSwordDiag",
		upgrade:     "superior",
		school:      "wolven",
		items:       "steelSword"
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
		             [129.453,131.813],
		             [175.172,72.812],
		             [63.640,187.594],
		             [102.782,141.844]],
		sells:       ["crafting", "fish"]
	}, {
		coords:      [91.921,117.656],
		sells:       ["maps", "crafting", "fish", "s:mastercraftedSaddle"]
	}, {
		coords:      [[122.781,130.390],
		             [141.297,128.938],
		             [150.266,125.594],
		             [146.359,123.015],
		             [114.359,117.094],
		             [127.141,212.312]],
		sells:       ["maps", "crafting"]
	}, {
		coords:      [135.062,137.157],
		sells:       ["armor", "crafting"],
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
		coords:      [152.750,122.609],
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
		coords:      [141.063,128.547],
		name:        "worthy2"
	}, {
		coords:      [103.766,140.703],
		name:        "worthy3"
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
		coords:      [107.781,73.250],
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
		coords:      [117.688,52.750],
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
		name:        "s:KaerTroldeHarbor"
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
		             [144.469,114.656],
		             [148.906,108.156],
		             [154.750,111.094],
		             [160.594,111.313],
		             [157.375,103.094],
		             [152.125,86.437],
		             [138.468,93.250],
		             [133.906,94.313],
		             [136.031,76.750],
		             [139.781,65.000],
		             [152.532,66.437],
		             [160.656,79.750],
		             [167.750,99.875],
		             [179.937,130.156],
		             [173.375,127.781],
		             [163.812,126.656],
		             [164.625,134.094],
		             [169.938,143.969],
		             [162.937,149.218],
		             [175.813,158.031],
		             [180.812,185.750],
		             [179.687,182.437],
		             [180.750,175.875],
		             [167.500,186.375],
		             [146.500,171.938],
		             [153.406,171.438],
		             [147.156,179.375],
		             [153.281,178.625],
		             [144.157,185.469],
		             [143.813,194.406],
		             [143.813,202.156],
		             [132.437,194.437],
		             [102.562,208.500],
		             [97.000,180.500],
		             [95.094,169.719],
		             [87.781,153.969],
		             [83.969,157.906],
		             [62.187,161.437],
		             [65.343,136.000],
		             [62.125,118.282],
		             [56.938,65.187],
		             [71.625,95.313],
		             [79.749,111.938],
		             [87.062,92.625],
		             [101.687,96.062],
		             [119.657,97.406],
		             [119.094,85.969],
		             [123.282,82.500],
		             [123.828,93.406],
		             [197.374,163.874],
		             [197.188,112.375],
		             [179.937,107.656],
		             [170.844,211.813],
		             [207.126,87.562],
		             [195.313,135.750],
		             [200.063,145.437]]
	}, {
		coords:      [168.375,175.313],  // 5x Drowner (L10) (in sk_poe_064)
		name:        "drowner",
		level:       "#10",
		underwater:  true,
		notInGame:   true
	}],
	// ----------------- Spoils of War ------------------
	spoils: [{
		coords:      [[61.750,106.813],
		             [139.906,49.344],
		             [136.563,39.062],
		             [173.844,106.313],
		             [167.344,118.125],
		             [202.499,131.438],
		             [82.281,169.781],
		             [109.781,182.719]]
	}],
	// ----------------- Stashes ------------------------
	stash: [{
		coords:      [148.871,125.902]
	}],
	// ----------------- Treasure -----------------------
	treasure: [{
		coords:      [[62.468,177.157],
		             [113.000,54.063],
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
		             [195.719,94.250],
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
		             [119.937,141.469],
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
		             [111.266,71.141],
		             [112.563,69.344],
		             [113.688,71.344],
		             [113.516,69.297],
		             [114.250,69.218],
		             [114.000,67.640],
		             [113.656,68.328],
		             [113.078,70.000],
		             [112.281,68.953],
		             [114.453,67.141],
		             [111.266,68.563],
		             [110.344,67.750],
		             [105.797,69.547],
		             [106.938,66.750],
		             [106.469,66.516],
		             [105.969,66.063],
		             [106.047,64.828],
		             [109.656,67.813],
		             [102.047,62.547],
		             [102.328,68.266],
		             [117.422,124.719]]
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
		coords:      [119.516,139.547],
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
		coords:      [[149.625,136.906],
		             [154.203,134.109],
		             [153.985,133.750],
		             [154.484,133.375],
		             [157.844,134.406],
		             [153.672,135.500],
		             [153.484,133.328],
		             [150.000,133.344],
		             [149.438,131.719],
		             [148.922,135.468],
		             [150.125,135.172],
		             [150.469,135.438],
		             [149.125,136.375]],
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
		coords:      [[93.405,58.375],
		             [94.406,63.250],
		             [95.235,62.562],
		             [96.500,61.610],
		             [94.905,61.672],
		             [95.079,60.703],
		             [96.031,59.985],
		             [92.921,62.719],
		             [96.047,62.922],
		             [94.875,64.000]],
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
		             [196.860,109.000],
		             [75.953,157.234]],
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
		coords:      [[94.063,61.781],
		             [92.625,61.844],
		             [95.843,58.828],
		             [90.953,63.531]],
		underwater:  true,
		underground: true,
		entrances:   "urskar_tordarroch_cave"
	}],
	// ----------------- Treasure Hunts -----------------
	treasurehunt: [{
		coords:      [189.609,184.875],
		name:        "nilf"
	}, {
		coords:      [114.750,56.578],
		name:        "precious"
	}, {
		coords:      [120.640,138.891],
		name:        "inheritance"
	}, {
		coords:      [122.636,153.610],
		name:        "marks"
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
	getMapData:    getMapData
}); }
