{ let getMapData = function() { return {
	// ----------------- Entrances ----------------------
	entrance: [{
		coords:      [[221.188,303.563],
		             [216.938,307.563]],
		notInGame:   true,
		groupId:     "cave"
	}, {
		coords:      [[212.688,309.313],
		             [198.462,296.715]],
		notInGame:   true
	}],
	// ----------------- Hollow Trees -------------------
	hollow: [{
		coords:      [226.245,314.043], // _tree_cont_with_gold_1
		during:      "mainquest.mists",
		special:     false,
		log:         true,
		images:      "i/gameplay-loot-_tree_cont_with_gold_11"
	}, {
		coords:      [221.018,281.330], // _tree_cont_with_gold_2
		during:      "mainquest.mists",
		special:     false,
		stump:       true,
		images:      "i/gameplay-loot-_tree_cont_with_gold_4"
	}, {
		coords:      [219.972,278.043], // _tree_cont_with_gold_2
		during:      "mainquest.mists",
		special:     false,
		stump:       true,
		images:      "i/gameplay-loot-_tree_cont_with_gold_5"
	}, {
		coords:      [220.420,268.932], // _tree_cont_with_gold_1
		during:      "mainquest.mists",
		special:     false,
		log:         true,
		images:      "i/gameplay-loot-_tree_cont_with_gold_6"
	}, {
		coords:      [185.915,262.957], // _tree_cont_with_gold_2
		during:      "mainquest.mists",
		special:     false,
		stump:       true,
		images:      "i/gameplay-loot-_tree_cont_with_gold_8"
	}, {
		coords:      [170.977,246.675], // _tree_cont_with_gold_2
		during:      "mainquest.mists",
		special:     false,
		stump:       true,
		images:      "i/gameplay-loot-_tree_cont_with_gold_9"
	}, {
		coords:      [189.611,275.243], // _tree_cont_with_gold_2
		during:      "mainquest.mists",
		special:     false,
		stump:       true,
		images:      "i/gameplay-loot-_tree_cont_with_gold_3"
	}, {
		coords:      [201.151,282.749], // _tree_cont_with_gold_1
		during:      "mainquest.mists",
		special:     false,
		log:         true,
		images:      "i/gameplay-loot-_tree_cont_with_gold_2"
	}, {
		coords:      [214.744,265.870], // _tree_cont_with_gold_2
		during:      "mainquest.mists",
		special:     false,
		stump:       true,
		images:      "i/gameplay-loot-_tree_cont_with_gold_7"
	}, {
		coords:      [234.312,313.520], // _tree_cont_with_gold_2
		during:      "mainquest.mists",
		special:     false,
		stump:       true,
		images:      "i/gameplay-loot-_tree_cont_with_gold_10"
	}],
	// ----------------- Monsters -----------------------
	monster: [{
		coords:      [185.313,268.438], // 1x-2x Tangalore (L19) (in quests/monsters/q402_foglings)
		name:        "tangalore",
		level:       "#19",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[192.063,270.063], [182.813,276.250], [178.063,267.063], [187.750,261.188]]
		}]
	}, {
		coords:      [181.563,254.500], // 1x-2x Tangalore (L19) (in quests/monsters/q402_foglings)
		name:        "tangalore",
		level:       "#19",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[174.875,251.063], [185.500,248.438], [187.625,258.375], [177.125,260.938]]
		}]
	}, {
		coords:      [228.313,301.125], // 1x Bilge Hag (L20) (in quests/monsters/q402_water_hags)
		name:        "bilgehag",
		level:       "#20",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[234.625,306.063], [224.813,306.063], [224.813,296.750], [234.625,296.750]]
		}]
	}, {
		coords:      [200.000,208.375], // 5x-7x Ekhidna (L19) (in quests/monsters/q402_sirens)
		name:        "ekhidna",
		level:       "#19",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[192.500,201.000], [208.750,201.000], [208.750,216.250], [192.500,216.250]]
		}]
	}, {
		coords:      [219.875,193.125], // 5x-7x Ekhidna (L19) (in quests/monsters/q402_sirens)
		name:        "ekhidna",
		level:       "#19",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[229.125,195.125], [217.375,204.750], [207.625,192.625], [222.250,182.250]]
		}]
	}, {
		coords:      [215.813,279.500], // 6x-8x Harpy (L19) (in quests/monsters/q402_harpies)
		name:        "harpy",
		level:       "#19",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[221.625,280.875], [218.563,285.250], [209.625,277.750], [213.688,273.625]]
		}]
	}, {
		coords:      [174.375,207.375], // 5x-7x Ekhidna (L19) (in quests/monsters/q402_sirens)
		name:        "ekhidna",
		level:       "#19",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[174.000,217.750], [163.125,205.875], [175.125,196.250], [184.125,208.500]]
		}]
	}, {
		coords:      [153.500,257.500], // 5x-7x Ekhidna (L19) (in quests/monsters/q402_sirens)
		name:        "ekhidna",
		level:       "#19",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[155.750,247.625], [165.000,258.625], [151.625,268.625], [141.625,256.375]]
		}]
	}, {
		coords:      [198.750,327.750], // 5x-7x Ekhidna (L19) (in quests/monsters/q402_sirens)
		name:        "ekhidna",
		level:       "#19",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[187.375,326.250], [201.125,316.875], [209.125,330.000], [196.000,338.250]]
		}]
	}, {
		coords:      [198.813,263.813], // 2x Tangalore (L19) (in quests/q402_ciri/triggers/q402_monster_encounters)
		name:        "tangalore",
		level:       "#19",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[198.125,259.938], [202.625,265.188], [199.063,268.063], [194.813,262.688]]
		}]
	}, {
		coords:      [223.063,268.063], // 2x Tangalore (L19) (in quests/q402_ciri/triggers/q402_monster_encounters)
		name:        "tangalore",
		level:       "#19",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[225.750,266.938], [222.938,272.813], [219.063,270.875], [222.125,264.875]]
		}]
	}, {
		coords:      [236.250,198.500], // 1x Ekhidna (L19) (in quests/q402_ciri/triggers/q402_triggers)
		name:        "ekhidna",
		level:       "#19",
		once:        true
	}, {
		coords:      [223.125,239.250], // 3x Ekhidna (L19) (in quests/q402_ciri/triggers/q402_triggers)
		name:        "ekhidna",
		level:       "#19",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[237.125,239.250], [224.250,254.125], [207.000,238.500], [219.875,225.125]]
		}]
	}, {
		coords:      [177.875,243.938], // 1x Fiend (L22) (in quests/q402_ciri/triggers/q402_triggers)
		name:        "fiend",
		level:       "#22",
		once:        true
	}, {
		coords:      [230.000,284.375], // 2x Bilge Hag (L20) (in quests/q402_ciri/triggers/q402_monster_encounters)
		name:        "bilgehag",
		level:       "#20",
		once:        true,
		areas: [{
			name: "monster.spawn",
			coords: [[235.813,278.188], [237.188,289.375], [224.750,291.313], [223.000,279.375]]
		}]
	}, {
		coords:      [214.125,234.125], // 1x Ekhidna (L19)
		name:        "ekhidna",
		level:       "#19",
		once:        true
	}],
	// ----------------- Points of Interest -------------
	poi: [{
		coords:      [205.482,291.189],
		label:       "i:poi.hut.label",
		during:      "mainquest.mists",
		special:     false
	}, {
		coords:      [175.757,244.285],
		label:       "i:poi.ferenc.label",
		during:      "mainquest.mists",
		special:     false
	}, {
		coords:      [240.884,247.721],
		label:       "i:poi.gasp.label",
		during:      "mainquest.mists",
		special:     false
	}, {
		coords:      [227.440,283.720],
		label:       "i:poi.ivo.label",
		during:      "mainquest.mists",
		special:     false
	}],
	// ----------------- Treasure -----------------------
	treasure: [{
		coords:      [242.378,245.630],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-ironbound_chest_container_chest_with_uniq_runes_oils8"
	}, {
		coords:      [211.158,257.579],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_container__treasure__q3__skelige7"
	}, {
		coords:      [207.274,255.637],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_unerwater_container__weaponsmith_area__novigrad3"
	}, {
		coords:      [200.254,252.500],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_unerwater_container__treasure__q4__novigrad7"
	}, {
		coords:      [168.139,245.779],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_muddy_container__unique_nml_weapon_epic9"
	}, {
		coords:      [184.272,281.479],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_muddy_container__treasure__q5__skelige8"
	}, {
		coords:      [191.889,284.616],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_unerwater_container_chest_with_uniq_runes_oils9"
	}, {
		coords:      [189.350,288.798],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_unerwater_container__weaponsmith_area__novigrad9"
	}, {
		coords:      [206.677,287.902],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_unerwater_container__weaponsmith_area__novigrad11"
	}, {
		coords:      [191.591,324.947],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_unerwater_container__weaponsmith_area__novigrad10"
	}, {
		coords:      [191.105,325.396],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_unerwater_container_chest_with_uniq_runes_oils11"
	}, {
		coords:      [217.261,317.777],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_unerwater_container_chest_with_uniq_runes_oils10"
	}, {
		coords:      [217.730,313.296],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_muddy_container__treasure__q5__skelige10"
	}, {
		coords:      [219.225,305.903],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-_prolog_dead_soldier10",
		underground: true,
		entrances:   "cave"
	}, {
		coords:      [218.478,305.977],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_muddy_container__tailor_area__skelige10",
		underground: true,
		entrances:   "cave"
	}, {
		coords:      [223.855,300.450],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-crate__unique_oils8"
	}, {
		coords:      [236.104,289.097],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_container__weaponsmith_area__skelige6"
	}, {
		coords:      [210.710,231.140],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/island_of_mist-loot-old_chest_container__unique_nml_weapon1"
	}, {
		coords:      [230.941,299.507],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_muddy_container__treasure__q5__skelige6"
	}, {
		coords:      [237.000,300.301],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_muddy_container__tailor_area__skelige6"
	}, {
		coords:      [235.321,288.837],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_unerwater_container__weaponsmith_area__novigrad6"
	}, {
		coords:      [230.727,301.197],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-crate__unique_oils7"
	}, {
		coords:      [232.146,317.404],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_unerwater_container__treasure__q4__novigrad16"
	}, {
		coords:      [225.200,304.483],
		during:      "mainquest.mists",
		special:     false,
		images:      "i/gameplay-loot-old_chest_muddy_container__unique_nml_weapon11"
	}, {
		coords:      [211.008,253.247],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/gameplay-loot-old_chest_unerwater_container__weaponsmith_area__novigrad7"
	}, {
		coords:      [211.938,249.875],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/gameplay-loot-old_chest_unerwater_container__weaponsmith_area__novigrad4"
	}, {
		coords:      [211.308,241.746],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/gameplay-loot-old_chest_unerwater_container__weaponsmith_area__novigrad5"
	}, {
		coords:      [198.611,216.054],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/island_of_mist-loot-old_chest_unerwater_container_chest_with_uniq_runes_oils5"
	}, {
		coords:      [203.390,229.796],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/island_of_mist-loot-old_chest_unerwater_container__treasure__q4__novigrad1"
	}, {
		coords:      [240.585,292.981],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/gameplay-loot-old_chest_unerwater_container_chest_with_uniq_runes_oils6"
	}, {
		coords:      [243.722,288.201],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/gameplay-loot-old_chest_unerwater_container_chest_with_uniq_runes_oils7"
	}, {
		coords:      [212.503,322.408],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/gameplay-loot-old_chest_unerwater_container__treasure__q1__novigrad10"
	}, {
		coords:      [207.723,319.570],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/gameplay-loot-old_chest_unerwater_container__treasure__q4__novigrad10"
	}, {
		coords:      [166.869,248.243],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/gameplay-loot-old_chest_unerwater_container__treasure__q4__novigrad9"
	}, {
		coords:      [166.496,249.887],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/gameplay-loot-old_chest_unerwater_container_chest_with_uniq_runes_oils12"
	}, {
		coords:      [164.255,260.566],
		during:      "mainquest.mists",
		special:     false,
		underwater:  true,
		images:      "i/gameplay-loot-old_chest_unerwater_container_chest_with_uniq_runes_oils5"
	}]
}; };

registerMap({
	name:          "isle_mists",
	ns:            "i",
	bounds:        [{ lat: 0, lng: 0 }, { lat: 384, lng: 512 }],
	initialPos:    [192, 256],
	minZoom:       2,
	maxZoom:       5,
	minNativeZoom: 2,
	maxNativeZoom: 3,
	initialZoom:   3,
	getMapData:    getMapData
}); }
