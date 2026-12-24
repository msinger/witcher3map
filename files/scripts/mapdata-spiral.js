{ let getMapData = function() { return {
	// ----------------- Entrances ----------------------
	entrance: [{
		coords:      [137.586,31.750],
		portal:      true,
		notInGame:   true, // TODO: Check if in game
		during:      "mainquest.through",
		special:     false,
		routes: [{
			name:   "entrance.portal.dest.label",
			coords: [[137.586,31.750], [176.219,127.125]]
		}]
	}, {
		coords:      [161.766,127.063],
		portal:      true,
		notInGame:   true, // TODO: Check if in game
		groupId:     "poisonToUnderwater",
		during:      "mainquest.through",
		special:     false,
		routes: [{
			name:   "entrance.portal.dest.label",
			coords: [[161.766,127.063], [36.227,289.710]]
		}]
	}, {
		coords:      [34.279,289.646],
		portal:      true,
		underwater:  true,
		underground: true,
		entrances:   "poisonToUnderwater",
		notInGame:   true, // TODO: Check if in game
		during:      "mainquest.through",
		special:     false,
		routes: [{
			name:   "entrance.portal.dest.label",
			coords: [[34.279,289.646], [36.697,296.512]]
		}]
	}, {
		coords:      [76.488,301.158],
		portal:      true,
		underground: true,
		notInGame:   true, // TODO: Check if in game
		during:      "mainquest.through",
		special:     false,
		routes: [{
			name:   "entrance.portal.dest.label",
			coords: [[76.488,301.158], [273.828,331.000]]
		}]
	}],
	// ----------------- Hollow Trees -------------------
	hollow: [{
		coords:      [[139.656,48.281],
		             [136.250,48.563],
		             [137.000,44.563],
		             [136.625,40.594],
		             [138.281,37.000],
		             [138.031,35.563]],
		desc:        "p:hollow.desc",
		during:      "mainquest.through",
		special:     false
	}],
	// ----------------- Points of Interest -------------
	poi: [{
		coords:      [139.656,52.156],
		label:       "p:poi.start.label"
	}, {
		coords:      [49.188,298.612],
		label:       "p:poi.travelersNotes.label",
		during:      "mainquest.through",
		special:     false
	}, {
		coords:      [59.156,297.000],
		label:       "p:poi.annasNotes.label",
		during:      "mainquest.through",
		special:     false
	}, {
		coords:      [67.953,295.250],
		label:       "p:poi.ervylsDiary.label",
		during:      "mainquest.through",
		special:     false
	}, {
		coords:      [75.875,299.438],
		label:       "p:poi.citySecretarysDiary.label",
		during:      "mainquest.through",
		special:     false
	}, {
		coords:      [276.844,331.219],
		label:       "p:poi.report.label",
		during:      "mainquest.through",
		special:     false
	}],
	// ----------------- Places of Power ----------------
	pop: [{
		coords:      [168.125,127.500],
		id:          "aardPop",
		extraLabel:  "pop.aard.label",
		during:      "mainquest.through",
		special:     false
	}],
	// ----------------- Treasure -----------------------
	treasure: [{
		coords:      [[172.547,129.625],
		             [172.438,131.813],
		             [170.594,131.156],
		             [173.656,126.531]],
		during:      "mainquest.through",
		special:     false
	}, {
		coords:      [[36.063,289.172],
		             [35.656,291.094],
		             [34.242,289.961]],
		underwater:  true,
		underground: true,
		entrances:   "poisonToUnderwater",
		during:      "mainquest.through",
		special:     false
	}]
}; };

registerMap({
	name:          "spiral",
	ns:            "p",
	bounds:        [{ lat: -32, lng: -32 }, { lat: 384+32, lng: 384+32}],
	initialPos:    [192, 192],
	minZoom:       1,
	maxZoom:       7,
	minNativeZoom: 1,
	maxNativeZoom: 5,
	initialZoom:   2,
	getMapData:    getMapData
}); }
