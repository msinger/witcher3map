{ let getMapData = function() { return {
	// ----------------- Alchemy Supplies ---------------
	alchemy: [{
		coords:      [64.563,67.000],
		extraLabel:  "k:alchemy.keira.label",
		extraDesc:   "k:alchemy.keira.desc",
		sells:       ["alchemy", "recipes", "runestones", "clearancePotion"],
		during:      "mainquest.battle"
	}],
	// ----------------- Armorers -----------------------
	armorer: [{
		coords:      [62.781,61.203],
		extraLabel:  ["craftlevel.amateur", "k:armorer.zoltan.label"],
		extraDesc:   "k:armorer.zoltan.desc",
		during:      "mainquest.battle"
	}],
	// ----------------- Armorer's Tables ---------------
	armorerstable: [{
		coords:      [65.813,68.547]
	}],
	// ----------------- Boats --------------------------
	boat: [{
		coords:      [[83.671,64.687],
		             [117.000,66.797]],
		after:       "mainquest.trial"
	}],
	// ----------------- Entrances ----------------------
	entrance: [{
		coords:      [135.875,73.875],
		groupId:     "no_pointy_sticks_cave"
	}, {
		coords:      [127.781,66.672],
		groupId:     "speartip_cave"
	}, {
		coords:      [[132.531,70.109],
		             [88.188,73.125],
		             [70.906,67.406],
		             [50.219,60.594]]
	}, {
		coords:      [117.734,67.469],
		notInGame:   true,
		groupId:     "speartip_cave"
	}, {
		coords:      [46.063,51.453],
		groupId:     "iron_mine"
	}, {
		coords:      [61.391,88.547],
		groupId:     "berengar_cave"
	}, {
		coords:      [34.844,71.719],
		groupId:     "forktail_cave"
	}, {
		coords:      [[132.688,71.203],
		             [48.953,59.156]],
		notInGame:   true
	}, {
		coords:      [75.422,43.063],
		groupId:     "echoes_cave"
	}],
	// ----------------- Events -------------------------
	event: [{
		coords:      [75.062,41.312],
		name:        "trail"
	}],
	// ----------------- Grindstones --------------------
	grindstone: [{
		coords:      [[64.297,61.328],
		             [66.703,68.813],
		             [62.156,61.688]]
	}],
	// ----------------- Guarded Treasure ---------------
	guarded: [{
		coords:      [119.313,74.906],  // 1x Wyvern (L14) (in _km_04/wyvern_01)
		name:        "wyvern",
		level:       "#14"
	}, {
		coords:      [102.625,52.906],  // 1x Leshen (L20) (in _km_03/leshy_01)
		name:        "leshen",
		level:       "#20"
	}],
	// ----------------- Gwent Quests -------------------
	gwentquest: [{
		coords:      [64.219,69.281],
		name:        "lambert",
		extraDesc:   "gwentquest.afterPlayer",
		quest:       "sidequest.gw_pals",
		afterQuest:  "sidequest.gw_pals",
		afterPlayer: "roche",
		before:      "mainquest.baby"
	}],
	mainquest: [{
		name:        "forktail",
		routes: [{
			coords: [[32.578,71.750], [32.547,71.344], [32.703,70.875], [33.266,70.469], [34.156,70.063],
			        [34.750,69.734], [35.047,69.453], [35.313,69.172], [35.797,68.953], [36.078,68.531],
			        [36.250,68.016], [36.625,67.578], [37.078,67.172], [37.375,66.750], [37.563,66.359],
			        [37.563,66.094], [37.344,65.703], [37.172,65.313], [37.172,64.938], [37.359,64.594],
			        [37.438,64.203], [37.984,63.359], [38.406,62.703], [38.938,62.141], [39.391,61.781],
			        [40.000,61.625], [40.797,61.953], [41.563,61.984], [42.141,61.891], [42.906,61.938],
			        [43.375,62.016], [44.172,61.828], [44.750,61.438], [45.297,60.859], [45.984,60.625],
			        [46.922,60.594], [47.563,60.938], [47.969,61.328], [48.422,61.953], [48.875,62.422],
			        [49.406,62.656], [50.188,62.797], [50.875,62.969], [51.375,62.906], [51.828,62.734],
			        [52.500,62.828], [54.641,63.703], [55.813,63.969], [56.594,63.938], [57.469,63.563],
			        [58.219,62.656], [58.516,62.422], [59.281,62.078], [59.781,61.531], [59.906,61.016],
			        [59.828,60.516], [59.656,59.891], [59.781,59.234], [60.141,58.797], [60.516,58.547],
			        [62.313,58.563], [62.516,58.703], [62.531,60.000]]
		}]
	}],
	// ----------------- Monsters -----------------------
	monster: [{
		coords:      [31.219,58.250],   // 1x Warg (L8), 6x Wolf (L5) (in _km_01/wolf_group_01)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[33.156,58.906], [29.281,58.906], [29.281,57.563], [33.156,57.563]]
		}]
	}, {
		coords:      [34.125,52.031],   // 2x Warg (L8), 12x Wolf (L5) (in _km_01/wolf_group_02)
		name:        "wolf",
		level:       "#5 & 8",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[36.375,53.531], [31.719,52.938], [31.156,49.344], [34.656,50.938], [37.219,50.938]]
		}]
	}, {
		coords:      [35.531,47.438],   // 1x Warg (L8), 6x Wolf (L5) (in _km_01/wolf_group_03)
		name:        "wolf",
		level:       "#5 & 8",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[35.031,49.938], [34.625,49.344], [34.656,48.188], [32.406,47.188], [33.406,45.406],
			        [36.813,47.188], [36.813,49.469]]
		}]
	}, {
		coords:      [32.063,69.219],   // 1x Bear (L12) (in _km_01/bear_05)
		name:        "bear",
		level:       "#12",
		after:       "mainquest.forktail",
		areas: [{
			name: "monster.spawn",
			coords: [[30.563,68.531], [32.031,68.000], [33.344,69.500], [31.969,70.719]]
		}]
	}, {
		coords:      [33.563,55.438],   // 1x Warg (L8), 6x Wolf (L5) (in _km_01/wolf_group_04)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[35.531,55.188], [34.906,56.469], [33.000,56.906], [31.656,54.938], [33.000,53.906]]
		}]
	}, {
		coords:      [42.406,50.688],   // 5x-7x Harpy (L13) (in _km_01/harpies_group_01)
		name:        "harpy",
		level:       "#13",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[43.906,52.156], [42.000,53.125], [40.344,49.125], [42.656,48.469]]
		}]
	}, {
		coords:      [41.188,44.094],   // 5x-7x Harpy (L13) (in _km_01/harpies_group_02)
		name:        "harpy",
		level:       "#13",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[42.688,45.875], [41.656,46.781], [41.188,46.875], [39.156,43.469], [40.344,41.313], [42.469,43.344]]
		}]
	}, {
		coords:      [41.094,55.063],   // 1x Warg (L8), 6x Wolf (L5) (in _km_01/wplf_group_12)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[42.875,56.031], [40.781,56.750], [38.813,53.969], [40.531,53.438], [42.656,55.063]]
		}]
	}, {
		coords:      [49.094,51.656],   // 2x Bear (L6) (in _km_01/bear_07)
		name:        "bear",
		level:       "#6",
		areas: [{
			name: "monster.spawn",
			coords: [[49.281,54.500], [46.969,53.875], [48.844,48.688], [51.031,49.438]]
		}]
	}, {
		coords:      [47.375,46.250],   // 1x Warg (L8), 6x Wolf (L5) (in _km_01/wolf_group_13)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[47.781,49.156], [44.531,46.719], [47.094,43.094], [49.563,45.406]]
		}]
	}, {
		coords:      [54.125,42.969],   // 2x Warg (L8), 12x Wolf (L5) (in _km_01/wolf_group_05)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[57.406,45.750], [50.563,45.750], [50.563,40.281], [57.406,40.281]]
		}]
	}, {
		coords:      [44.094,59.547],   // 1x Bear (L6) (in _km_01/bear_04)
		name:        "bear",
		level:       "#6",
		areas: [{
			name: "monster.spawn",
			coords: [[43.953,58.484], [44.578,58.484], [44.828,59.031], [44.891,59.656], [44.328,60.672], [42.875,59.969]]
		}]
	}, {
		coords:      [34.469,64.375],   // 1x Warg (L8), 6x Wolf (L5) (in _km_01/wolf_group_08)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[37.031,62.406], [36.594,64.719], [32.375,66.063], [31.313,64.688]]
		}]
	}, {
		coords:      [40.875,64.719],   // 1x Warg (L8), 6x Wolf (L5) (in _km_01/wolf_group_09)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[42.688,62.813], [43.250,66.375], [41.438,67.125], [38.188,66.281], [39.219,61.969]]
		}]
	}, {
		coords:      [47.922,58.453],   // 3x Bear (L6) (in _km_01/bear_03)
		name:        "bear",
		level:       "#6",
		areas: [{
			name: "monster.spawn",
			coords: [[49.813,57.734], [47.484,60.172], [46.063,60.219], [45.938,58.813], [46.969,57.391]]
		}]
	}, {
		coords:      [49.750,65.578],   // 1x Warg (L8), 6x Wolf (L5) (in _km_01/wolf_group_10)
		name:        "wolf",
		level:       "#5 & 8",
		after:       "mainquest.forktail",
		areas: [{
			name: "monster.spawn",
			coords: [[47.000,62.875], [51.906,63.422], [52.797,66.516], [51.813,68.281], [47.031,67.516]]
		}]
	}, {
		coords:      [49.563,73.000],   // 1x Warg (L8), 6x Wolf (L5) (in _km_01/wolf_group_11)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[50.750,75.906], [47.000,75.063], [48.594,70.156], [51.875,70.438]]
		}]
	}, {
		coords:      [42.813,70.094],   // 5x-7x Harpy (L13) (in _km_01/harpies_group_09)
		name:        "harpy",
		level:       "#13",
		after:       "mainquest.forktail",
		areas: [{
			name: "monster.spawn",
			coords: [[40.500,73.188], [40.500,69.875], [41.656,67.469], [44.125,67.063], [45.563,69.563], [43.813,72.188]]
		}]
	}, {
		coords:      [51.750,57.531],   // 1x Bear (L6) (in _km_01/bear_01)
		name:        "bear",
		level:       "#6",
		areas: [{
			name: "monster.spawn",
			coords: [[53.125,57.563], [51.000,58.469], [50.641,57.375], [51.391,56.813]]
		}]
	}, {
		coords:      [51.641,61.578],   // 1x Bear (L6) (in _km_01/bear_02)
		name:        "bear",
		level:       "#6",
		after:       "mainquest.forktail",
		areas: [{
			name: "monster.spawn",
			coords: [[52.906,62.078], [51.781,62.563], [50.625,62.531], [51.016,59.906], [52.547,61.141]]
		}]
	}, {
		coords:      [53.969,74.063],   // 2x Bear (L6) (in _km_01/bear_08)
		name:        "bear",
		level:       "#6",
		areas: [{
			name: "monster.spawn",
			coords: [[54.172,70.703], [55.078,72.969], [55.250,76.250], [52.438,76.047], [52.438,75.297], [53.156,72.578]]
		}]
	}, {
		disabled:    true, // Broken, because they fail to reset the fact enc1_endriaga_01_unloaded to zero after Bastion.
		coords:      [61.870,42.005],   // 8x-10 Endrega Worker (L9) (in _km_01/endriaga_group_01)
		name:        "endrega",
		level:       "#9",
		after:       "sidequest.bastion",
		areas: [{
			name: "monster.spawn",
			coords: [[63.896,42.759], [61.177,43.127], [60.794,42.494], [61.146,41.244], [62.974,40.830], [64.060,41.877]]
		}]
	}, {
		coords:      [62.750,53.000],   // 1x Warg (L8), 6x Wolf (L5) (in _km_01/wolf_group_07)
		name:        "wolf",
		level:       "#5 & 8",
		after:       "mainquest.forktail",
		areas: [{
			name: "monster.spawn",
			coords: [[65.031,54.313], [59.156,53.750], [61.500,52.094], [64.313,51.469]]
		}]
	}, {
		coords:      [56.500,55.063],   // 2x-3x Erynia (L13) (in _km_01/harpies_group_08)
		name:        "erynia",
		level:       "#13",
		after:       "mainquest.forktail",
		areas: [{
			name: "monster.spawn",
			coords: [[58.125,53.969], [57.906,56.875], [54.625,56.594], [54.938,53.313]]
		}]
	}, {
		coords:      [55.719,62.641],   // 2x Bear (L6) (in _km_01/bear_06)
		name:        "bear",
		level:       "#6",
		after:       "mainquest.forktail",
		areas: [{
			name: "monster.spawn",
			coords: [[57.781,62.781], [57.391,63.313], [55.703,63.656], [54.359,63.250], [54.297,62.094],
			        [54.563,61.328], [57.094,62.203]]
		}]
	}, {
		coords:      [45.609,49.422],   // 2x-4x Nekker Warrior (L12) (in _km_01/ug_nekkers_01)
		name:        "nekker",
		level:       "#12",
		underground: true,
		entrances:   "iron_mine",
		after:       "sidequest.forge",
		areas: [{
			name: "monster.spawn",
			coords: [[47.875,50.484], [44.875,50.484], [44.875,46.594], [47.875,46.594]]
		}]
	}, {
		coords:      [39.031,76.875],   // 1x Bear (L12) (in _km_01/bear_09)
		name:        "bear",
		level:       "#12",
		after:       ["sidequest.greenhouse", "mainquest.forktail"],
		areas: [{
			name: "monster.spawn",
			coords: [[40.469,76.359], [39.984,77.859], [38.078,77.516], [38.813,75.953]]
		}]
	}, {
		coords:      [53.313,84.813],   // 1x-2x Drowned Dead (L18) (in _km_02/drowner_group_01)
		name:        "drowneddead",
		level:       "#18",
		areas: [{
			name: "monster.spawn",
			coords: [[53.281,83.656], [54.875,86.250], [53.625,85.906], [52.375,84.656], [52.344,84.031]]
		}]
	}, {
		coords:      [54.641,88.266],   // 1x-2x Drowned Dead (L18) (in _km_02/drowner_group_02)
		name:        "drowneddead",
		level:       "#18",
		areas: [{
			name: "monster.spawn",
			coords: [[53.766,87.547], [54.859,87.891], [55.016,88.141], [56.000,88.063], [55.875,88.891], [53.438,88.359]]
		}]
	}, {
		coords:      [53.375,91.750],   // 16x-20x Endrega Worker (L9), 6x-8x Endrega Warrior (L11) (in _km_02/endriagas_group_01)
		name:        "endrega",
		level:       "#9 & 11",
		areas: [{
			name: "monster.spawn",
			coords: [[[58.969,91.000], [58.688,94.688], [53.719,95.125], [47.500,91.656], [48.938,88.156]],
					[[62.531,88.219], [64.500,89.000], [64.219,90.688], [61.063,90.438]]]
		}]
	}, {
		coords:      [63.219,86.688],   // 4x-6x Drowner (L10) (in _km_02/underwater_drowners_group_01)
		name:        "drowner",
		level:       "#10",
		underwater:  true,
		areas: [{
			name: "monster.spawn",
			coords: [[63.531,86.219], [64.938,87.094], [64.563,88.094], [63.625,87.500], [62.000,87.031], [61.563,85.875]]
		}]
	}, {
		coords:      [67.328,88.906],   // 8x-12x Drowner (L10) (in _km_02/underwater_drowners_group_02)
		name:        "drowner",
		level:       "#10",
		underwater:  true,
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[65.313,87.266], [66.875,87.906], [69.594,90.156], [68.844,90.984], [66.203,88.781], [65.125,88.234]]
		}]
	}, {
		coords:      [58.375,92.000],   // 4x-5x Endrega Worker (L9), 3x-4x Endrega Warrior (L11) (in _km_02/endriaga_group_02)
		name:        "endrega",
		level:       "#9 & 11",
		underground: true,
		entrances:   "berengar_cave",
		after:       "sidequest.berengar",
		areas: [{
			name: "monster.spawn",
			coords: [[57.219,93.375], [57.125,91.625], [58.875,90.281], [59.594,90.844], [60.000,92.688],
			        [58.813,92.875], [58.531,94.063]]
		}]
	}, {
		coords:      [71.125,40.813],   // 1x Warg (L8), 6x Wolf (L5) (in _km_03/wolf_group_01)
		name:        "wolf",
		level:       "#5 & 8",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[74.094,42.031], [71.750,45.281], [65.719,44.156], [66.563,38.344], [83.375,36.281], [83.719,40.688]]
		}]
	}, {
		coords:      [73.813,49.938],   // 15x-21x Harpy (L13) (in _km_03/harpies_group_01)
		name:        "harpy",
		level:       "#13",
		areas: [{
			name: "monster.spawn",
			coords: [[74.563,44.156], [78.875,46.938], [76.813,52.313], [73.000,55.594], [67.438,52.188]]
		}]
	}, {
		coords:      [83.344,48.750],   // 3x Warg (L8), 18x Wolf (L5) (in _km_03/wolf_group_03)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[79.938,49.969], [79.438,47.313], [79.219,42.969], [89.969,41.719], [90.500,46.563],
			        [85.188,52.188], [81.688,53.063], [81.063,57.938], [78.219,57.250]]
		}]
	}, {
		disabled:    true, // Not accessible, because The Final Trial starts as soon as you return to Kaer Morhen.
		coords:      [76.125,63.813],   // 1x Warg (L8), 6x Wolf (L5) (in _km_03/wolf_group_04)
		name:        "wolf",
		level:       "#5 & 8",
		before:      "mainquest.trial",
		areas: [{
			name: "monster.spawn",
			coords: [[77.969,62.250], [78.875,63.469], [77.188,64.094], [77.125,65.781], [75.125,65.969], [74.719,63.188]]
		}]
	}, {
		coords:      [76.750,59.313],   // 1x Warg (L8), 6x Wolf (L5) (in _km_03/wolf_group_05)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[79.781,61.563], [74.125,59.969], [76.188,57.125], [77.719,57.938], [77.938,59.281], [80.000,60.500]]
		}]
	}, {
		coords:      [98.500,71.063],   // 9x-12x Endrega Warrior (L11), 12x-15x Endrega Worker (L9) (in _km_03/endriagas_group_04)
		name:        "endrega",
		level:       "#9 & 11",
		areas: [{
			name: "monster.spawn",
			coords: [[103.500,68.688], [104.750,72.438], [91.500,73.750], [92.063,71.625], [95.250,69.375]]
		}]
	}, {
		coords:      [95.094,51.594],   // 6x-8x Nekker (L6), 1x-2x Nekker Warrior (L12) (in _km_03/nekkers_group1)
		name:        "nekker",
		level:       "#6 & 12",
		areas: [{
			name: "monster.spawn",
			coords: [[91.406,54.906], [90.344,53.906], [96.156,48.000], [100.625,50.781]]
		}]
	}, {
		coords:      [103.625,45.563],  // 1x Warg (L8), 6x Wolf (L5) (in _km_03/wolf_group_06)
		name:        "wolf",
		level:       "#5 & 8",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[106.063,41.438], [106.125,50.625], [101.625,49.688], [100.125,41.500]]
		}]
	}, {
		coords:      [99.719,66.281],   // 3x Bear (L12) (in _km_03/bear_group_01)
		name:        "bear",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[104.750,66.594], [96.438,67.906], [97.281,66.375], [98.938,65.281], [100.531,65.188]]
		}]
	}, {
		coords:      [95.500,56.594],   // 2x Bear (L12) (in _km_03/bear_group_02)
		name:        "bear",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[97.906,56.719], [97.813,58.406], [95.719,58.094], [92.719,55.438], [94.344,54.594]]
		}]
	}, {
		coords:      [88.656,74.844],   // 4x-5x Endrega Worker (L9) (in _km_03/endriagas_group_07)
		name:        "endrega",
		level:       "#9",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[90.813,72.469], [90.750,73.969], [87.156,76.938], [84.875,76.219]]
		}]
	}, {
		coords:      [97.438,44.188],   // 5x-7x Harpy (L13) (in _km_03/harpies_group_02)
		name:        "harpy",
		level:       "#13",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[99.469,42.719], [99.344,46.875], [96.406,46.500], [95.375,43.250], [96.000,41.375]]
		}]
	}, {
		coords:      [81.063,72.750],   // 5x-7x Harpy (L13) (in _km_03/harpies_group_04)
		name:        "harpy",
		level:       "#13",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[85.563,73.656], [80.938,76.156], [77.344,72.250], [79.500,69.625]]
		}]
	}, {
		disabled:    true, // Not accessible, because The Final Trial starts as soon as you return to Kaer Morhen.
		coords:      [80.625,80.563],   // 5x-7x Harpy (L13), 6x-8x Harpy (L7) (in _km_03/harpies_group_05)
		name:        "harpy",
		level:       "#7 & 13",
		before:      "mainquest.trial",
		areas: [{
			name: "monster.spawn",
			coords: [[83.813,77.250], [83.563,81.000], [79.000,84.875], [75.563,83.750], [80.500,77.125]]
		}]
	}, {
		coords:      [105.844,54.531],  // 1x Warg (L8), 6x Wolf (L5) (in _km_03/wolfs_group_02)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[103.250,53.469], [106.375,53.375], [108.406,54.531], [108.406,56.344], [103.250,54.875]]
		}]
	}, {
		coords:      [67.156,48.406],   // 2x Bear (L6) (in _km_03/bear_group_03)
		name:        "bear",
		level:       "#6",
		areas: [{
			name: "monster.spawn",
			coords: [[65.531,49.594], [65.813,46.000], [68.438,47.000], [68.875,49.531], [67.000,50.625]]
		}]
	}, {
		coords:      [99.906,55.500],   // 3x Bear (L12) (in _km_03/drowners_group_03)
		name:        "bear",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[104.250,56.500], [104.313,57.750], [100.594,55.938], [99.000,56.813], [98.344,56.375],
			        [99.219,55.063], [101.000,54.875]]
		}]
	}, {
		coords:      [85.156,60.344],   // 2x-4x Drowned Dead (L18) (in _km_03/drowners_group_01)
		name:        "drowneddead",
		level:       "#18",
		after:       "mainquest.trial",
		areas: [{
			name: "monster.spawn",
			coords: [[87.531,57.906], [85.250,62.844], [83.688,63.969], [83.906,59.031]]
		}]
	}, {
		coords:      [84.125,66.297],   // 2x-4x Drowned Dead (L18) (in _km_03/drowners_group_02)
		name:        "drowneddead",
		level:       "#18",
		after:       ["sidequest.slayer", "mainquest.trial"],
		areas: [{
			name: "monster.spawn",
			coords: [[82.234,63.938], [85.281,65.797], [85.281,66.984], [83.703,67.484], [82.234,66.891]]
		}]
	}, {
		coords:      [95.109,61.922],   // 4x-6x Drowner (L10) (in _km_03/uw_drowners_group_03)
		name:        "drowner",
		level:       "#10",
		underwater:  true,
		areas: [{
			name: "monster.spawn",
			coords: [[96.656,59.469], [96.656,64.813], [93.547,64.813], [93.547,59.469]]
		}]
	}, {
		coords:      [90.094,62.938],   // 4x-6x Drowner (L10) (in _km_03/uw_drowners_group_01)
		name:        "drowner",
		level:       "#10",
		underwater:  true,
		areas: [{
			name: "monster.spawn",
			coords: [[91.750,59.438], [91.750,66.594], [88.281,66.594], [88.281,59.438]]
		}]
	}, {
		coords:      [74.563,36.656],   // 3x-4x Endrega Warrior (L11), 4x-5x Endrega Worker (L9) (in _km_03/ug_endriagas_01)
		name:        "endrega",
		level:       "#9 & 11",
		after:       "event.trail",
		areas: [{
			name: "monster.spawn",
			coords: [[76.156,34.813], [76.156,41.063], [73.094,41.063], [73.094,34.813]]
		}]
	}, {
		coords:      [90.469,69.328],   // 1x Bear (L12) (in _km_03/bear_group_04)
		name:        "bear",
		level:       "#12",
		after:       "sidequest.slayer",
		areas: [{
			name: "monster.spawn",
			coords: [[91.875,68.891], [89.984,70.672], [89.547,68.609]]
		}]
	}, {
		coords:      [93.219,69.125],   // 1x Bear (L12) (in _km_03/bear_group_05)
		name:        "bear",
		level:       "#12",
		after:       "sidequest.slayer",
		areas: [{
			name: "monster.spawn",
			coords: [[94.031,68.781], [93.906,69.453], [92.234,70.016], [92.781,68.719], [93.484,68.484]]
		}]
	}, {
		coords:      [126.688,58.094],  // 2x Warg (L8), 12x Wolf (L5) (in _km_04/wolf_group_05)
		name:        "wolf",
		level:       "#5 & 8",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[124.906,61.563], [123.625,59.063], [124.500,54.188], [128.656,53.250], [129.844,60.563]]
		}]
	}, {
		disabled:    true, // Broken, because guard area is wrong.
		coords:      [129.313,64.781],  // 1x-2x Nekker Warrior (L12) (in _km_04/nekker_group_05; group name: endriagas_group_5)
		name:        "nekker",
		level:       "#12",
		areas: [{
			name: "monster.spawn",
			coords: [[127.156,62.625], [129.375,62.063], [130.438,66.031], [128.250,65.906]]
		}]
	}, {
		coords:      [134.500,78.969],  // 2x-4x Nekker Warrior (L12), 6x-8x Nekker (L8) (in _km_04/nekker_group_06)
		name:        "nekker",
		level:       "#8 & 12",
		after:       "mainquest.trial",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[136.016,74.844], [137.563,79.547], [136.125,83.297], [132.438,82.172],
			        [131.313,77.219], [133.859,75.344]]
		}]
	}, {
		coords:      [128.344,80.031],  // 1x-2x Nekker Warrior (L12), 6x-8x Nekker (L8) (in _km_04/nekker_group_07)
		name:        "nekker",
		level:       "#8 & 12",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[131.250,85.375], [126.688,86.656], [125.188,74.906], [128.125,73.938], [129.781,75.063]]
		}]
	}, {
		coords:      [121.000,45.125],  // 6x-8x Harpy (L7), 5x-7x Harpy (L13) (in _km_04/harpies_grou_02)
		name:        "harpy",
		level:       "#7 & 13",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[124.156,49.031], [117.719,48.125], [118.625,41.031], [123.125,42.219]]
		}]
	}, {
		coords:      [111.406,41.438],  // 5x-7x Harpy (L13) (in _km_04/harpies_group_01)
		name:        "harpy",
		level:       "#13",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[108.906,40.781], [111.500,39.313], [113.625,40.406], [112.563,43.594], [111.313,43.656]]
		}]
	}, {
		coords:      [114.969,52.750],  // 5x-7x Harpy (L13) (in _km_04/harpies_group_03)
		name:        "harpy",
		level:       "#13",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[116.656,51.531], [116.844,53.719], [113.375,54.750], [112.969,51.281]]
		}]
	}, {
		coords:      [122.281,78.469],  // 1x Wyvern (L14) (in _km_04/harpies_group_04)
		name:        "wyvern",
		level:       "#14",
		areas: [{
			name: "monster.spawn",
			coords: [[123.219,75.563], [123.563,81.438], [121.250,81.219], [121.281,75.531]]
		}]
	}, {
		disabled:    true, // Not accessible, because The Final Trial starts as soon as you return to Kaer Morhen.
		coords:      [108.125,63.750],  // 12x-16x Harpy (L7) (in _km_04/harpies_group_05)
		name:        "harpy",
		level:       "#7",
		before:      "mainquest.trial",
		areas: [{
			name: "monster.spawn",
			coords: [[112.875,61.188], [112.719,64.563], [110.188,66.250], [108.594,66.531], [105.469,65.875],
			        [103.219,65.188], [103.125,61.688], [105.531,61.094], [108.031,61.781], [110.531,60.656]]
		}]
	}, {
		coords:      [101.594,62.000],  // 4x-6x Drowner (L10) (in _km_03/uw_drowners_05)
		name:        "drowner",
		level:       "#10",
		underwater:  true,
		areas: [{
			name: "monster.spawn",
			coords: [[104.281,59.875], [104.281,64.188], [98.406,63.438], [98.406,60.375]]
		}]
	}, {
		coords:      [128.813,67.938],  // 12x-16x Nekker (L8), 6x-8x Nekker (L6) (in _km_04/ug_endriagas_01)
		name:        "nekker",
		level:       "#6 & 8",
		underground: true,
		entrances:   "speartip_cave",
		after:       "mainquest.trial",
		areas: [{
			name: "monster.spawn",
			coords: [[116.219,68.469], [118.125,60.750], [133.906,64.563], [132.656,71.281]]
		}]
	}, {
		coords:      [134.156,87.750],  // 10x-14x Harpy (L13) (in _km_04/harpies_group_06)
		name:        "harpy",
		level:       "#13",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[136.750,85.094], [136.094,90.094], [132.938,90.688], [131.375,87.156]]
		}]
	}, {
		coords:      [112.938,66.344],  // 2x Bear (L12) (in _km_04/bear_group_01)
		name:        "bear",
		level:       "#12",
		after:       "mainquest.trial",
		areas: [{
			name: "monster.spawn",
			coords: [[115.156,65.344], [115.563,66.563], [110.625,67.781], [110.250,66.750],
			        [111.875,65.563], [113.625,65.125]]
		}]
	}, {
		coords:      [117.719,64.938],  // 1x Bear (L12) (in _km_04/bear_group_02)
		name:        "bear",
		level:       "#12",
		after:       "mainquest.trial",
		areas: [{
			name: "monster.spawn",
			coords: [[118.469,64.063], [119.141,64.906], [116.844,65.969], [116.422,65.297], [116.438,64.828]]
		}]
	}, {
		coords:      [112.656,58.578],  // 1x Warg (L8), 6x Wolf (L5) (in _km_04/wolfs_group_01)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[113.734,60.531], [110.156,60.078], [110.094,57.609], [114.313,56.203],
			        [115.234,57.031], [114.734,59.953]]
		}]
	}, {
		coords:      [111.391,48.031],  // 2x Warg (L8), 12x Wolf (L5) (in _km_04/wolfs_group_02)
		name:        "wolf",
		level:       "#5 & 8",
		unreachable: true,
		areas: [{
			name: "monster.spawn",
			coords: [[114.453,45.719], [114.453,49.453], [111.078,51.438], [108.672,49.625], [108.672,45.719]]
		}]
	}, {
		coords:      [118.688,54.969],  // 2x Warg (L8), 12x Wolf (L5) (in _km_04/wolfs_group_03)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[115.625,54.281], [118.219,53.125], [121.969,54.219], [121.375,57.063], [114.219,55.344]]
		}]
	}, {
		coords:      [121.781,60.281],  // 1x Warg (L8), 6x Wolf (L5) (in _km_04/wolfs_group_04)
		name:        "wolf",
		level:       "#5 & 8",
		areas: [{
			name: "monster.spawn",
			coords: [[123.344,61.375], [120.281,60.594], [120.375,59.281], [122.781,59.531]]
		}]
	}, {
		disabled:    true, // Broken, because spawn point has the same tag as the guard area.
		coords:      [118.141,60.031],  // 1x Nightwraith (L15) (in _km_04/ghost_group_01)
		name:        "nightwraith",
		level:       "#15",
		fromTime:    "#19",
		fromTimeM:   "#30",
		toTime:      "#5",
		areas: [{
			name: "monster.spawn",
			coords: [[118.219,56.547], [119.844,58.828], [118.578,61.281], [115.703,59.438]]
		}]
	}, {
		disabled:    true, // Broken, because spawn point has the same tag as the guard area.
		coords:      [118.703,58.766],  // 1x Noonwraith (L15) (in _km_04/ghost_group_01)
		name:        "noonwraith",
		level:       "#15",
		fromTime:    "#5",
		toTime:      "#19",
		toTimeM:     "#30",
		areas: [{
			name: "monster.spawn",
			coords: [[118.219,56.547], [119.844,58.828], [118.578,61.281], [115.703,59.438]]
		}]
	}, {
		coords:      [123.406,65.938],  // 1x-2x Nekker Warrior (L12), 6x-8x Nekker (L8) (in _km_04/nekker_group_01)
		name:        "nekker",
		level:       "#8 & 12",
		after:       "mainquest.trial",
		areas: [{
			name: "monster.spawn",
			coords: [[123.188,63.344], [126.188,65.469], [123.281,68.656], [120.625,66.219]]
		}]
	}, {
		coords:      [125.219,68.641],  // 1x-2x Nekker Warrior (L12) (in _km_04/nekker_group_02)
		name:        "nekker",
		level:       "#12",
		after:       "mainquest.trial",
		areas: [{
			name: "monster.spawn",
			coords: [[126.578,67.141], [126.766,68.109], [126.453,68.938], [124.703,69.297],
			        [124.063,68.781], [125.078,67.547]]
		}]
	}, {
		coords:      [120.188,69.094],  // 1x-2x Nekker Warrior (L12), 3x-4x Nekker (L8) (in _km_04/nekker_group_03)
		name:        "nekker",
		level:       "#8 & 12",
		after:       "mainquest.trial",
		areas: [{
			name: "monster.spawn",
			coords: [[121.594,68.031], [121.938,70.938], [119.469,71.250], [118.688,68.844], [119.656,66.813]]
		}]
	}, {
		coords:      [130.719,71.563],  // 1x-2x Nekker Warrior (L12), 3x-4x Nekker (L8), 6x-8x Nekker (L6) (in _km_04/nekker_group_04)
		name:        "nekker",
		level:       "#6, 8 & 12",
		after:       "mainquest.trial",
		areas: [{
			name: "monster.spawn",
			coords: [[133.625,73.750], [125.875,72.094], [127.031,69.438], [134.250,71.031]]
		}]
	}, {
		coords:      [110.438,63.234],  // 4x-6x Drowner (L10) (in _km_04/uw_drowners_01)
		name:        "drowner",
		level:       "#10",
		underwater:  true,
		areas: [{
			name: "monster.spawn",
			coords: [[111.641,62.047], [111.641,64.469], [109.281,64.469], [109.281,62.047]]
		}]
	}, {
		// Weird, stupid bear infinity spawner.
		coords:      [60.422,52.641],   // unlimited (2x-3x at once) Bear (L12) (in quests/q401_konsylium/valley/encounters)
		name:        "bear",
		level:       "#12",
		notAfter:    "mainquest.baby",
		areas: [{
			name: "monster.spawn",
			coords: [[60.969,50.813], [63.469,54.656], [58.031,53.172]]
		}]
	}],
	// ----------------- Places of Power ----------------
	pop: [{
		coords:      [125.781,67.891],
		id:          "igniPop",
		extraLabel:  "pop.igni.label"
	}],
	// ----------------- Points of Interest -------------
	poi: [{
		coords:      [46.219,54.375],
		label:       "k:poi.deadDog.label",
		extraDesc:   "k:poi.deadDog.desc",
		special:     true
	}, {
		coords:      [66.906,66.734],
		label:       "k:poi.earring.label"
	}, {
		coords:      [78.906,52.016],
		label:       "k:poi.graveyard.label"
	}, {
		coords:      [46.625,58.875],
		label:       "k:poi.leoGrave.label",
		extraDesc:   "k:poi.leoGrave.desc"
	}, {
		coords:      [127.406,64.625],
		label:       "k:poi.deathZone.label",
		extraDesc:   "k:poi.deathZone.desc"
	}],
	// ----------------- Scavenger Hunts ----------------
	scavengerhunt: [{
		coords:      [58.297,90.828],
		id:          "superiorWolvenBootsDiag",
		upgrade:     "superior",
		school:      "wolven",
		items:       "boots"
	}, {
		coords:      [35.313,74.281],
		id:          "enhancedWolvenGauntletsDiag",
		upgrade:     "enhanced",
		school:      "wolven",
		items:       "gauntlets",
		underground: true,
		entrances:   "forktail_cave"
	}, {
		coords:      [46.672,48.656],
		id:          "superiorWolvenGauntletsDiag",
		upgrade:     "superior",
		school:      "wolven",
		items:       "gauntlets",
		underground: true,
		entrances:   "iron_mine"
	}, {
		coords:      [117.031,60.312],
		id:          "wolvenSilverSwordDiag",
		upgrade:     "basic",
		school:      "wolven",
		items:       "silverSword"
	}, {
		coords:      [62.796,41.718],
		id:          "wolvenSteelSwordDiag",
		upgrade:     "basic",
		school:      "wolven",
		items:       "steelSword"
	}, {
		coords:      [117.437,58.687],
		id:          "enhancedWolvenSteelSwordDiag",
		upgrade:     "enhanced",
		school:      "wolven",
		items:       "steelSword"
	}, {
		coords:      [89.843,69.968],
		id:          "enhancedWolvenTrousersDiag",
		upgrade:     "enhanced",
		school:      "wolven",
		items:       "trousers"
	}, {
		coords:      [72.625,37.438],
		id:          "superiorWolvenTrousersDiag",
		upgrade:     "superior",
		school:      "wolven",
		items:       "trousers",
		underground: true,
		entrances:   "echoes_cave"
	}, {
		coords:      [57.031,58.375],
		id:          "wolvenArmorDiags",
		upgrade:     "basic",
		school:      "wolven",
		items:       ["armor", "boots", "gauntlets", "trousers"]
	}],
	// ----------------- Sidequests ---------------------
	sidequest: [{
		coords:      [64.156,59.828],
		name:        "berengar"
	}, {
		coords:      [39.703,77.000],
		name:        "greenhouse"
	}, {
		coords:      [82.500,66.156],
		name:        "slayer"
	}, {
		coords:      [62.750,42.531],
		name:        "bastion"
	}, {
		coords:      [63.906,72.875],
		name:        "forge"
	}],
	// ----------------- Sign Posts ---------------------
	signpost: [{
		coords:      [82.109,65.656],
		name:        "k:lakesideHut"
	}, {
		coords:      [47.922,55.547],
		name:        "k:ironMine"
	}, {
		coords:      [61.172,58.734],
		name:        "k:kaerMorhen"
	}, {
		coords:      [62.531,43.719],
		name:        "k:bastion"
	}, {
		coords:      [116.625,58.813],
		name:        "k:ruinedWatchtower"
	}],
	// ----------------- Stashes ------------------------
	stash: [{
		coords:      [64.656,68.438]
	}],
	// ----------------- Treasure -----------------------
	treasure: [{
		coords:      [[107.563,60.938],
		             [97.750,54.813],
		             [61.063,42.875],
		             [72.688,56.000],
		             [47.313,64.406],
		             [135.063,74.031]]
	}, {
		coords:      [136.469,74.750],
		underground: true,
		entrances:   "no_pointy_sticks_cave"
	}, {
		coords:      [[122.578,68.563],
		             [121.203,66.109],
		             [123.469,68.031],
		             [126.703,64.109],
		             [128.391,64.031],
		             [129.109,66.016]],
		underground: true,
		entrances:   "speartip_cave"
	}, {
		coords:      [47.188,57.000],
		underwater:  true
	}, {
		coords:      [67.234,67.289],
		images:      "k/wallChest"
	}]
}; };

registerMap({
	name:          "kaer_morhen",
	ns:            "k",
	bounds:        [{ lat: 0, lng: 0 }, { lat: 160, lng: 128 }],
	initialPos:    [80, 64],
	minZoom:       2,
	maxZoom:       7,
	minNativeZoom: 2,
	maxNativeZoom: 5,
	initialZoom:   3,
	getMapData:    getMapData
}); }
