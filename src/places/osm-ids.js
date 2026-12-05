// Which OpenStreetMap building outlines belong to each hand-made place. tools/city.mjs tags these outlines (and every
// building:part inside them) with the place's key; the generic city then leaves them out and the place file decides
// what to draw with them. Kept apart from the place files so the Node tools can read it without loading three.js.
// List OUTLINES (building=*), never the ids of building:parts: a part is tagged only through the outline it lies in,
// so a place that lists its parts alone gets nothing («OSM parts missing from city.json» after `npm run city`).
// An outline with building:parts inside it is normally left out of city.json (the parts stand in for it). A place that
// needs the outline as well — because its parts cover only some of the building — names it in KEEP_OUTLINE: the
// outline then comes to its build() with the parts, as a building of its own (its `type` is the outline's building=*).
export const KEEP_OUTLINE = new Set(['w17062362']);

export const PLACE_OSM = {
  // "Münster Unserer Lieben Frau", https://www.openstreetmap.org/way/110404213
  muenster: ['w110404213'],
  // "Martinstor", https://www.openstreetmap.org/way/1105286648
  martinstor: ['w1105286648'],
  // "Schwabentor", https://www.openstreetmap.org/way/129932309
  schwabentor: ['w129932309'],
  // "Historisches Kaufhaus", https://www.openstreetmap.org/way/767726339
  kaufhaus: ['w767726339'],
  // "Altes Rathaus", https://www.openstreetmap.org/way/23226923
  'altes-rathaus': ['w23226923'],
  // "Neues Rathaus", https://www.openstreetmap.org/relation/6824, and the bridge over Turmstraße to the Altes Rathaus
  // (https://www.openstreetmap.org/way/551176977)
  'neues-rathaus': ['r6824', 'w551176977'],
  // "Archäologisches Museum Colombischlössle", https://www.openstreetmap.org/way/146291591
  colombischloessle: ['w146291591'],
  // "Universitätsbibliothek", https://www.openstreetmap.org/way/219971985
  universitaetsbibliothek: ['w219971985'],
  // "Kollegiengebäude I", https://www.openstreetmap.org/relation/5626
  'kollegiengebaeude-1': ['r5626'],
  // "Theater Freiburg", https://www.openstreetmap.org/way/113767229, with what OSM maps as outlines of their own
  // against its front block: the low south wing with the entrance of the Kleines Haus (way 254048365) and the raised
  // terraces on its south (way 254048364) and north side (ways 113767224 and 113767228)
  theater: ['w113767229', 'w254048365', 'w254048364', 'w113767224', 'w113767228'],
  // "Kollegiengebäude II", https://www.openstreetmap.org/way/273332423
  'kollegiengebaeude-2': ['w273332423'],
  // "Kollegiengebäude III", https://www.openstreetmap.org/relation/12450227 (its outline: two bodies) and
  // https://www.openstreetmap.org/relation/12036358 (the same building as a relation of its ten parts), with the roof
  // OSM maps between the two bodies (https://www.openstreetmap.org/way/442217813)
  'kollegiengebaeude-3': ['r12450227', 'r12036358', 'w442217813'],
  // "Alte Universität", https://www.openstreetmap.org/way/285561959 (the range on Bertoldstraße; the wings around the
  // courtyard and the Universitätskirche are outlines of their own and stay with the generic city)
  'alte-universitaet': ['w285561959'],
  // "Brauerei Ganter", https://www.openstreetmap.org/relation/7509071 (the old block west of the yard), and the block
  // north of the yard with the tower (https://www.openstreetmap.org/way/766716133, unnamed in OSM: see the place file)
  'brauerei-ganter': ['r7509071', 'w766716133'],
  // "Greiffenegg-Schlössle", https://www.openstreetmap.org/way/118656365, and the kiosk at the upper edge of its beer
  // garden, the Kastaniengarten (https://www.openstreetmap.org/way/285810376; the garden itself is a point in OSM)
  kastaniengarten: ['w118656365', 'w285810376'],
  // "Hauptbahnhof", https://www.openstreetmap.org/way/233444291 (today's station), with the two office towers
  // (https://www.openstreetmap.org/way/308486108) and the range along Bismarckallee north of them
  // (https://www.openstreetmap.org/way/308486107). The two station buildings that stood here before
  // ('alter-hauptbahnhof', 'hauptbahnhof-1949') are gone and have no outline: they place themselves.
  hauptbahnhof: ['w233444291', 'w308486108', 'w308486107'],
  // "Johanneskirche" (St. Johann, Wiehre), https://www.openstreetmap.org/way/643437367, with its 15 building:parts
  johanneskirche: ['w643437367'],
  // "Christuskirche" (the Protestant church of the Wiehre), https://www.openstreetmap.org/way/92130186 (one outline,
  // no building:parts)
  christuskirche: ['w92130186'],
  // "Wasserschlössle" (the covered reservoir in the Sternwald, with its castle front),
  // https://www.openstreetmap.org/relation/18949359 (one outline, no building:parts)
  wasserschloessle: ['r18949359'],
  // "Alter Wiehrebahnhof", https://www.openstreetmap.org/way/145404229
  'alter-wiehrebahnhof': ['w145404229'],
  // "Bismarckturm", https://www.openstreetmap.org/way/429699075 (one outline, no building:parts)
  bismarckturm: ['w429699075'],
  // "Breisacher Tor", https://www.openstreetmap.org/way/96787531 (one outline, no building:parts)
  'breisacher-tor': ['w96787531'],
  // "Seeparkturm", https://www.openstreetmap.org/way/448752090 (one outline, no building:parts)
  seeparkturm: ['w448752090'],
  // "Europa-Park Stadion": the stands (https://www.openstreetmap.org/relation/10068163, building=grandstand) and the
  // roof over them (https://www.openstreetmap.org/relation/13159553, building=roof), with the eight kiosks OSM maps
  // as building:parts under the roof. The stadium itself (way 908440531, leisure=stadium) is the roof's outer ring.
  'europa-park-stadion': ['r10068163', 'r13159553'],
  // "Dreisamstadion": OSM maps the ground as an area (https://www.openstreetmap.org/way/116674751, leisure=stadium,
  // not a building) and its four stands as buildings: "Haupttribüne" (https://www.openstreetmap.org/way/235371142,
  // with the tower at its north end), "Osttribüne" (way 36857292), "Nordtribüne" (way 116674747) and "Südtribüne"
  // (way 116674748). No building:parts.
  dreisamstadion: ['w235371142', 'w36857292', 'w116674747', 'w116674748'],
  // "Gaskugel" (https://www.openstreetmap.org/way/487845255, disused:man_made=gasometer): OSM draws the ball as two
  // outlines on the same circle, its upper half (that way: a dome from 16.5 m to 32 m) and its lower half upside down
  // (https://www.openstreetmap.org/way/488353507, building=service, min_height=16.5, roof:height=-15). Both are the
  // ball. The buildings round it stay ordinary houses.
  gaskugel: ['w487845255', 'w488353507'],
  // "Hildaturm" (https://www.openstreetmap.org/way/194516198, man_made=tower), and the curved building against its
  // north face (https://www.openstreetmap.org/way/126094819, building=yes, no name), drawn with it. The low building to
  // the west (way 194516222) stays an ordinary house.
  hildaturm: ['w194516198', 'w126094819'],
  // "Kornhaus" (https://www.openstreetmap.org/way/32657103, building=yes, roof:shape=gabled), on the Münsterplatz.
  kornhaus: ['w32657103'],
  // "Lorettokapelle" (https://www.openstreetmap.org/way/126094789, building=chapel): the three chapels in one outline.
  lorettokapelle: ['w126094789'],
  // "Sankt Martin" (https://www.openstreetmap.org/way/106951792, building=church): the outline, which brings its
  // building:parts with it (tools/city.mjs gives a part the place of the outline it lies in, never by its own id) —
  // the nave with the choir, the tower, the two aisles, the stair turret, nine buttresses, two low buildings.
  'sankt-martin': ['w106951792'],
  // "Universitätskirche" (https://www.openstreetmap.org/way/106950622, building=church): the outline, and so its parts —
  // the nave, the choir and its rounded end, and the tower's two parts (its stone shaft and its onion).
  universitaetskirche: ['w106950622'],
  // "Adelhauser Kirche" (https://www.openstreetmap.org/way/217363725, building=church): the outline; it has no parts.
  'adelhauser-kirche': ['w217363725'],
  // "Haus zum Walfisch" (https://www.openstreetmap.org/way/217363726, building=yes): the house with its stair tower; no parts.
  'haus-zum-walfisch': ['w217363726'],
  // "Musikpavillon im Stadtgarten" (https://www.openstreetmap.org/way/208175332, building=roof, leisure=bandstand): the
  // outline of the pavilion's roof; the park itself, its lawns, paths, ponds and trees, is the viewer's own green.
  'stadtgarten': ['w208175332'],
  // the Schlossbergbahn's two stations of 1968: in the valley, two service buildings and the flat roof round them
  // (ways 1026558707, 220410904 and 1026558706, inside the station area way 1026558704); on the hill, «Bergstation
  // Schlossbergbahn» (way 281013904). The track is not a building: it comes through city.json's `lifts`.
  'schlossbergbahn': ['w1026558707', 'w220410904', 'w1026558706', 'w281013904'],
  // «Augustinermuseum» (https://www.openstreetmap.org/relation/6944, building=civic): the whole former monastery, one
  // outline with its two courtyards; the model cuts it into church, choir and wings by hand.
  'augustinermuseum': ['r6944'],
  // «Konzerthaus Freiburg» (https://www.openstreetmap.org/way/17062362, building=civic; kept with its parts: KEEP_OUTLINE)
  // and the Stadtloggia over its forecourt (https://www.openstreetmap.org/way/291536369, building=roof).
  'konzerthaus': ['w17062362', 'w291536369'],
  // «Basler Hof» (https://www.openstreetmap.org/relation/1440149, building=public: the outline round its courtyard)
  'basler-hof': ['r1440149'],
  // «Herz-Jesu-Kirche» (https://www.openstreetmap.org/way/146291827, building=church): its fourteen building:parts come with it
  'herz-jesu-kirche': ['w146291827'],
  // The Hauptfriedhof's buildings of before 1945: «Einsegnungshalle» (https://www.openstreetmap.org/way/151260267, with
  // its building:parts), the gate on the Friedhofstraße (https://www.openstreetmap.org/way/553651863, «Eingangstor»),
  // «Krematorium Freiburg» (https://www.openstreetmap.org/way/29582906) and «Mitscherlich Kapelle»
  // (https://www.openstreetmap.org/way/153667321, with its two parts). Its ground: PLACE_AREAS below.
  'hauptfriedhof': ['w151260267', 'w553651863', 'w29582906', 'w153667321'],
  // «St. Michaelskapelle» (https://www.openstreetmap.org/way/217363727), the chapel of the Alter Friedhof; the house
  // against its choir (way 220587471) is left to the city. Its ground: PLACE_AREAS below.
  'alter-friedhof': ['w217363727'],
  // The Schwabentorbrücke's buildings: the north tower (https://www.openstreetmap.org/way/103022168), the south tower
  // (https://www.openstreetmap.org/way/759420332) and the river wall with the fountain house
  // (https://www.openstreetmap.org/way/103022165). Its deck: PLACE_AREAS below.
  'schwabentorbruecke': ['w103022168', 'w759420332', 'w103022165'],
  // «Zum Roten Bären» (https://www.openstreetmap.org/relation/1548463, building=hotel, with its courtyard)
  'zum-roten-baeren': ['r1548463'],
};

// The ground a place covers, for the places that are a piece of land more than a building (a cemetery, a park, a
// square): OSM areas (landuse, leisure, a pedestrian highway mapped as an area…), in any layer tools/osm.mjs fetches.
// tools/city.mjs copies them into city.json's `areas`; the viewer lays each on the ground under its place, lit when
// the place is hovered or picked, and a click on it picks the place (src/area.js). They are not buildings: the ground
// map draws them as it always does.
export const PLACE_AREAS = {
  // «Stadtgarten» (https://www.openstreetmap.org/way/281021739, leisure=park)
  'stadtgarten': ['w281021739'],
  // «Hauptfriedhof Freiburg» (https://www.openstreetmap.org/relation/13108791, landuse=cemetery, a multipolygon)
  'hauptfriedhof': ['r13108791'],
  // «Alter Friedhof» (https://www.openstreetmap.org/way/26290128, landuse=cemetery, barrier=wall)
  'alter-friedhof': ['w26290128'],
  // «Augustinerplatz» (https://www.openstreetmap.org/relation/1330564, highway=pedestrian, area=yes) and its steps,
  // «Augustinerplatztreppe» (https://www.openstreetmap.org/relation/11333751, area:highway=steps): both relations, in
  // the squares layer of tools/osm.mjs. The place has no building: it stands on this ground.
  'augustinerplatz': ['r1330564', 'r11333751'],
  // The bridges' outlines (man_made=bridge, the bridges layer of tools/osm.mjs): «Schwabentorbrücke»
  // (https://www.openstreetmap.org/relation/3271921) and «Kronenbrücke» (https://www.openstreetmap.org/relation/7398280,
  // with its opening as an inner ring). The Kronenbrücke has no building: it stands on this ground.
  'schwabentorbruecke': ['r3271921'],
  'kronenbruecke': ['r7398280'],
};
