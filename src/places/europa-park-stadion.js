// The Europa-Park Stadion: the football stadium of SC Freiburg beside the airfield, opened in October 2021 — a
// rectangular bowl of stands under one flat roof that reaches far out beyond them, held along its edge by white
// raking struts.
//
// Where it is: OpenStreetMap maps it three times over. Way 908440531 (leisure=stadium, name=Europa-Park Stadion,
// wikidata Q64586775) is the stadium as a place, not a building. The stands are relation 10068163
// (building=grandstand, capacity=34700): an outline about 175 by 150 m with a hole of 127.7 by 91.8 m for the pitch
// and its surround. The roof is relation 13159553 (building=roof, height=25, architect=HPP Architekten): its outer
// ring is the same way 908440531, a rectangle of about 203 by 162 m, and its inner ring (way 1177370956) the opening
// over the pitch, 117.7 by 75.5 m. Eight small building:parts (ways 993581487 to 993581494, shop=kiosk) stand under
// the roof at the two ends, four at each. The German Wikipedia's coordinates (48.021536 N, 7.830006 E) fall inside
// the stands' outline, on the pitch, about 25 m from its middle.
//
// How it is made:
//   - The frame: x runs along the pitch from the north end to the south end (the long side of the hole in OSM's
//     grandstand: about 20° east of south), z towards the west side, the origin in the middle of that hole.
//   - The roof: OSM's two rings, as they are, 25 m above the walkway round the stands (German Wikipedia: «Der Bau ist
//     25 Meter hoch»; OSM: height=25). `tools/city.mjs` does not keep the outline of a building that has parts inside
//     it, so the two rings are written out below, in the viewer's metres, from the OSM extract in `sources/osm/`.
//     Between the opening and the edge the roof is 42 to 44 m deep, which agrees with the architects' «bis zu 44 m
//     Auskragung». It carries the solar panels fitted from May to July 2022 (German Wikipedia), drawn as dark rows.
//   - The stands: between OSM's hole and OSM's outer outline. HPP Architekten and the German Wikipedia say: two
//     tiers all round, a walkway («Promenade») level with the ground running under the upper tier, the south stand
//     one single tier, the inside eight-sided, the pitch below ground level, the main building with five levels on
//     the west side. So: a lower tier from the pitch up to the walkway, an upper tier above it, one long slope at
//     the south end, the corners cut, and behind the west stand a taller block on the part of OSM's outline that
//     reaches further out there, with the lower piece that juts out in its middle.
//   - The struts: the photos on Wikimedia Commons («Europa Park Stadion in Freiburg mit Fußgängerboulevard» and
//     «… Gebäudeseite mit Name 6», Andreas Schwarzkopf, 17 October 2021) show pairs of white round struts rising in
//     V shapes from concrete feet to the edge of the roof, and a long one to each corner. At the two ends the feet are
//     put in the gaps between OSM's kiosks.
//   - The seats: red on the long sides, pale concrete at the two ends («SC-Stadion Südtribüne (enhanced)»,
//     Thorbjörn Jörger, 6 October 2021, taken from the south stand).
//   - The pitch: 105 by 68 m (German Wikipedia, infobox), in the middle of the hole.
//
// The ground: the viewer lifts a place as a whole to the lowest ground under its OSM outlines. Its terrain climbs
// between 4 and 5 m across the site, towards the west and north-west. The architects say the stadium stands «leicht
// erhöht»; the photos show steps up to it. So the whole of it stands on a paved base whose top, the walkway, is
// 5 m above that lowest point: just high enough for neither it nor the pitch to be buried on the uphill side. The 25 m are measured from
// that walkway, so the top of the roof is 30 m above the model's foot; for that reason the file gives no
// `checks.height` (the check measures from the foot).
//
// ASSUMED: every height but the 25 m — the base (5 m), the pitch 1.9 m below the walkway, the tops of the stands
// (14 m above the walkway), the deck under the upper tier, the thickness of the roof (2.5 m), the main building
// (18 m) and the piece that juts out (9 m), the kiosks (3.2 m); where each tier begins and ends between OSM's hole
// and OSM's outline, and how much each corner is cut; that the west stand is as deep as the east one and the rest
// of the outline behind it is the main building; the outline of the base; the number, the places and the thickness
// of the struts and their feet (the photos show the pattern, not the count), and that they stand upright along
// the west side; the rows of solar panels (their number and size); which stands have red seats and which are
// pale; the lines on the pitch, drawn to the usual pattern; every colour. Not drawn: the lettering, the video
// screens, the stairs and ramps of the base, the extensions to the walkway finished in 2025.

import * as THREE from 'three';
import { KIND } from '../kit.js';

const ROOF_HEIGHT = 25; // de.wikipedia «Europa-Park-Stadion»: «Der Bau ist 25 Meter hoch»; OSM relation 13159553: height=25
const PITCH = [105, 68]; // de.wikipedia, infobox: «Spielfläche 105 m × 68 m»

export const PLACE = {
  key: 'europa-park-stadion',
  name: 'Europa-Park Stadion',
  localName: 'Stadium of SC Freiburg · «Mooswaldstadion»',
  kind: 'building',
  built: { from: 2018, to: 2021 }, // de.wikipedia: preparatory works from November 2018, foundation stone 29 March 2019, opened 7 October 2021
  since: 2021, // de.wikipedia: «Am 7. Oktober 2021 wurde das Stadion … eröffnet»; en.wikipedia, infobox: «opened = 7 October 2021»; HPP Architekten: «Fertigstellung 2021»; OSM: opening_date=2021-10-07
  // (no `war`: it did not stand in 1944)
  coordinates: [48.021536, 7.830006], // de.wikipedia «Europa-Park-Stadion», infobox (Breitengrad, Längengrad): inside OSM's outline of the stands, on the pitch
  osm: 'r10068163',
  sources: [
    'German Wikipedia, «Europa-Park-Stadion» (read on 30 November 2026): coordinates (48.021536 N, 7.830006 E); «seit seiner Eröffnung im Oktober 2021 die Heimspielstätte des Fußballvereins SC Freiburg», «im Stadtteil Brühl neben dem Flugplatz der Stadt»; «Nach dem Entwurf der HPP Architekten aus Düsseldorf erbaute die Köster GmbH aus Osnabrück ein Stadion mit umlaufendem Ober- und Unterrang, wobei die Heimtribüne hinter dem Tor auf der Südseite aus einem durchgehenden Rang besteht»; «Bei einer Kapazität von 34.700 Plätzen ist ein hoher Anteil von 36 Prozent (ca. 12.400 Plätze) als Stehplätze ausgewiesen»; «Der Bau ist 25 Meter hoch und weist eine rechteckige Form auf»; the south stand «ca. 9.000 Fans»; the main building, the players’ tunnel and the business seats on the west side; «Die Nähe zum Flughafen limitiert die Gebäudehöhe. Deshalb ist die Dachgeometrie flach gehalten und das Spielfeldniveau liegt unter Geländeniveau»; the referendum of 1 February 2015 (58.2 per cent in favour); the building permit of 16 November 2018; the foundation stone on 29 March 2019; the topping-out on 5 March 2020; due in August 2020; «Am 7. Oktober 2021 wurde das Stadion … mit einem 3:0-Testspielsieg gegen den Zweitligisten FC St. Pauli eröffnet»; the first Bundesliga match on 16 October 2021, 1:1 against RB Leipzig; «Die Baukosten betrugen ca. 76,5 Millionen Euro. Hinzu kamen ca. 51 Millionen Euro für Infrastrukturmaßnahmen»; the name: the Europa-Park in Rust as sponsor since 1 October 2021, «Mooswaldstadion» for the fans, «Stadion am Wolfswinkel» for UEFA; the solar roof: fitted from May to July 2022, 6,200 modules on 15,000 m², 2.4 MW, «die laut Herstellerangaben bis dato zweitgrößte Solaranlage auf einem europäischen Stadiondach», and further down «das größte Solardach auf einem Fußballstadion»; the Dreisamstadion, the club’s ground before, opened in 1954. Infobox: «Baubeginn November 2018», «Eröffnung 7. Oktober 2021», «Spielfläche 105 m × 68 m», «Kosten 76 Mio. Euro (mit Infrastrukturmaßnahmen: 131 Mio. Euro)»',
    'HPP Architekten, «Europa-Park Stadion Freiburg» (hpp.com/de/projekte/europa-park-stadion-freiburg/): «34.700 Plätze, davon 12.400 Stehplätze»; «Zwei-Rang-Tribüne»; «2.000 Hospitality-Plätze, inkl. 20 Logen»; «15.000 m² Photovoltaik»; «Das Stadion liegt leicht erhöht im Westen Freiburgs»; «Die Nähe zum Flughafen fordert die flache Dachgeometrie … orthogonale Stahl-Fachwerkkonstruktion mit bis zu 44 m Auskragung und diagonalen Zugstäben an der Fassade»; «Im Süden bildet die durchgängige Ein-Rang-Tribüne mit 8.700 Stehplätzen die Bühne der Heimfans»; «Alle Tribünen sind über eine ebenerdige Promenade erschlossen»; «Die umlaufende, regengeschützte Promenade unterhalb des Oberrangs»; «Die achteckige Grundform des Innenraums definiert die Hauptzugänge an den Ecken»; «Das Hauptgebäude an der Westseite … in fünf Ebenen»; «Das gesamte Dach ist auf 15.000 m² mit 6.200 Photovoltaikmodulen ausgestattet; eines der größten Solarkraftwerke auf einem Stadion weltweit»; «Fertigstellung 2021»',
    'English Wikipedia, «Europa-Park Stadion» (read on 30 November 2026): infobox «opened = 7 October 2021», «groundbreaking = November 2018», «capacity = 34,700», «architect = HPP Architekten»; coordinates 48.0216 N, 7.8297 E (2 m from the middle of the pitch in OpenStreetMap); «The stadium is 25 metres high and is rectangular»',
    'OpenStreetMap: way 908440531 (leisure=stadium, name=Europa-Park Stadion, alt_name=Mooswaldstadion, capacity=34700, opening_date=2021-10-07, wikidata=Q64586775); relation 10068163 (building=grandstand, capacity=34700), the outline of the stands and the hole in it; relation 13159553 (building=roof, height=25, architect=HPP Architekten), whose outer ring is way 908440531 and whose inner ring is way 1177370956: the roof and its opening; ways 993581487 to 993581494 (building:part=yes, shop=kiosk), the eight kiosks under the roof. No other heights',
    'Wikimedia Commons, «Aerial image of the Freiburg airfield» (Carsten Steger, 3 September 2021, CC BY-SA 4.0): the stadium from the air beside the runway — the white rectangular roof, far wider than the stands, its rectangular opening, red seats, the struts along the edge',
    'Wikimedia Commons, «Europa Park Stadion in Freiburg mit Fußgängerboulevard» and «Europa Park Stadion in Freiburg, Gebäudeseite mit Name 6» (Andreas Schwarzkopf, 17 October 2021, CC BY-SA 4.0): the white struts in V shapes on concrete feet, the long strut to the corner of the roof, the stands set back under the roof with their sloping underside, a low dark ticket booth under the roof, the dark main building with a glazed piece jutting out, steps up to the stadium',
    'Wikimedia Commons, «SC-Stadion Südtribüne (enhanced)» (Thorbjörn Jörger, 6 October 2021, CC BY-SA 3.0 de): the inside from the south stand — two tiers of red seats on the long sides with the walkway between them, pale stands at the far end, the corners filled in at an angle, glazed boxes above the west stand, the roof’s steel trusses',
  ],
  assumptions: [
    'every height except the 25 metres of the roof: the paved base (5 metres), the pitch about 2 metres below the walkway, the stands (14 metres above the walkway), the roof’s thickness (2.5 metres), the main building (18 metres), the kiosks',
    'that the 25 metres are measured from the walkway round the stands, not from the lowest ground',
    'where each tier begins and ends between OpenStreetMap’s hole and its outer outline, and how much the corners are cut',
    'that the west stand is as deep as the east one and that the rest of the outline behind it is the main building, with a lower glazed piece jutting out in the middle',
    'the paved base and its outline: the viewer’s ground climbs between 4 and 5 metres across the site, so the stadium is set level on a base; its stairs and ramps are not drawn',
    'the struts: how many there are, where their feet stand and how thick they are (the photos show the pattern, not the count); along the west side they are drawn upright',
    'the rows of solar panels on the roof: their number and their size',
    'which stands are red and which are pale; the lines on the pitch; every colour',
    'not drawn: the lettering, the video screens, the extensions to the walkway finished in 2025',
  ],
  card: {
    title: 'Europa-Park Stadion',
    years: '2018 – 2021',
    text: [
      'The football stadium of SC Freiburg, beside the airfield in the district of Brühl. It opened on 7 October 2021 with a friendly against FC St. Pauli, which Freiburg won 3:0; the first Bundesliga match followed on 16 October, a 1:1 against RB Leipzig. Until then the club played at the Dreisamstadion, opened in 1954. The stadium is named after its sponsor, the amusement park in Rust; the fans call it «Mooswaldstadion», after the woods next to it, and in European matches it is the «Stadion am Wolfswinkel».',
      'HPP Architekten of Düsseldorf designed it and the builders Köster of Osnabrück put it up. It holds 34,700 people, about 12,400 of them standing. Two tiers of stands run all the way round, with a walkway level with the ground between them; only the south stand, where the home fans stand, is one single slope. The architects give it 8,700 standing places, the German Wikipedia about 9,000.',
      'The airfield next door limits how tall anything here may be. So the building is only 25 metres high, the roof is flat and the pitch lies below ground level. The roof is a steel frame that reaches up to 44 metres out over the stands, tied down along its edge by slanting white struts. Since the summer of 2022 it carries 6,200 solar panels on 15,000 square metres. The sources rank it differently: the German Wikipedia calls it, after its maker, the second largest solar plant on a stadium roof in Europe at the time, and elsewhere the largest on a football stadium; the architects say one of the largest on a stadium in the world.',
      'The people of Freiburg voted for the new stadium on 1 February 2015, with 58.2 per cent in favour. The permit came on 16 November 2018 and the foundation stone was laid on 29 March 2019. It was to be ready in August 2020 and was finished more than a year late. Building it cost about 76 million euros; the city paid about 51 million more for roads, the tram stop and car parks.',
      'The outlines of the stands, of the roof and its opening, and of the kiosks are OpenStreetMap’s; the 25 metres and the size of the pitch, 105 by 68 metres, come from Wikipedia. Everything else is a guess made from photos: the other heights, where each tier begins and ends, the number of struts, the rows of panels, the colours. The viewer’s ground slopes here, so the stadium is set on a level base that is not there in that form.',
    ],
  },
};

// OSM's outline of the stands (https://www.openstreetmap.org/relation/10068163); the other parts are the kiosks
const STAND = 'r10068163';
// The roof (https://www.openstreetmap.org/relation/13159553) in the viewer's metres (x east, z south, from the
// Münster), copied from the OSM extract: its outer ring (way 908440531) and the opening over the pitch (way 1177370956).
const ROOF_OUTER = [[-1850.5, -2963.4], [-1827.9, -2899.2], [-1806.8, -2839.2], [-1783.1, -2772.0], [-1630.7, -2827.0], [-1681.7, -2971.1], [-1698.4, -3018.3], [-1698.7, -3021.0], [-1796.8, -2982.6]];
const ROOF_INNER = [[-1797.1, -2938.6], [-1726.0, -2963.9], [-1686.4, -2853.1], [-1757.5, -2827.8]];

// heights in metres. ROOF_HEIGHT is sourced; ALL THE OTHERS ARE ASSUMED (see the top of the file). 0 is the lowest
// ground under OSM's outlines.
const WALK = 5;                                     // the walkway round the stands: the top of the paved base
const FLOOR = WALK - 1.9, FRONT = WALK - 1.2;         // the pitch, and the front row of the stands
const TIER = WALK + 14;                             // the top row of the stands
const DECK = [WALK + 3.6, WALK + 5];                // the slab that carries the upper tier, over the walkway
const ROOF = [WALK + ROOF_HEIGHT - 2.5, WALK + ROOF_HEIGHT];
const MAIN = WALK + 18, JUT = WALK + 9, KIOSK = 3.2;
// how far out, between OSM's hole (0) and the back of the stands (1), things begin — ASSUMED
const T_LOW = 0.4, T_UP = 0.35, T_CORE = 0.62, T_SOUTH = 0.86;
// how much each corner of the bowl is cut, [along x, along z] — inside: ASSUMED; outside: read off OSM's outline
const CUT_IN = [9, 9], CUT_OUT = { ne: [32, 23], se: [18, 17], sw: [9, 14], nw: [9.5, 18.5] };

const WHITE = '#eeede8', CONCRETE = '#b5b3ad', SHADE = '#77756f', PAVING = '#c2beb4', SEATS = '#c5443b', TERRACE = '#c9c7c1';
const GRASS = '#5f9440', APRON = '#7d8a68', PANELS = '#34414f', ANTHRACITE = '#55575a', GLASS = '#7b8d97', BOOTH = '#4c4c4e', DARK = 'OPENING';

/** a polygon cut by a line: the part where f(p) >= 0 */
const clip = (poly, f) => {
  const out = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length], a = f(p), b = f(q);
    if (a >= 0) out.push(p);
    if ((a < 0) !== (b < 0)) { const t = a / (a - b); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
  });
  return out;
};
const box = (pts) => ({ x0: Math.min(...pts.map((p) => p[0])), x1: Math.max(...pts.map((p) => p[0])), z0: Math.min(...pts.map((p) => p[1])), z1: Math.max(...pts.map((p) => p[1])) });

export function build(kit, parts) {
  const stand = parts.find((b) => b.id === STAND), kiosks = parts.filter((b) => b.id !== STAND);
  if (!stand || !stand.rings[1]) throw new Error('Europa-Park Stadion: OSM’s outline of the stands (with its hole) is missing from city.json');

  // ------------------------------------------------------------------------------------------------- the frame
  // the origin in the middle of the hole; x along its longest side, towards the south end; z towards the west side
  const hole = stand.rings[1], o = [hole.reduce((t, p) => t + p[0], 0) / hole.length, hole.reduce((t, p) => t + p[1], 0) / hole.length];
  let u = [1, 0], longest = 0;
  hole.forEach((p, i) => { const q = hole[(i + 1) % hole.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l > longest) { longest = l; u = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; } });
  if (u[1] < 0) u = [-u[0], -u[1]]; // (z grows to the south)
  const F = kit.frame({ x: o[0], z: o[1], angle: Math.atan2(-u[1], u[0]), kind: KIND.PLAIN });
  const local = ([wx, wz]) => [(wx - o[0]) * u[0] + (wz - o[1]) * u[1], -(wx - o[0]) * u[1] + (wz - o[1]) * u[0]];
  const world = ([x, z], y) => { const [wx, wz] = F.toWorld(x, z); return [wx, y, wz]; };
  const turned = (x, z) => [x * u[0] - z * u[1], 0, x * u[1] + z * u[0]]; // (a direction of the frame, in the world)
  const colour = (c) => new THREE.Color(c), UP = [0, 1, 0];

  /** a floor plan with holes ([[x, z], …] each, in the frame) raised from y0 to y1 */
  const solid = (outer, holes, y0, y1, c) => {
    const s = new THREE.Shape(outer.map(([x, z]) => new THREE.Vector2(x, -z)));
    for (const h of holes) s.holes.push(new THREE.Path(h.map(([x, z]) => new THREE.Vector2(x, -z))));
    F.put(new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, y0, 0), c);
  };
  /** a sloping face between two edges: a (at ya) to b (at yb), and beyond them c (at yc) to d (at yd) */
  const slope = (a, ya, b, yb, c, yc, d, yd, col) => {
    const A = world(a, ya), B = world(b, yb), C = world(c, yc), D = world(d, yd), k = colour(col);
    kit.mesher.tri(A, B, D, k, UP); kit.mesher.tri(A, D, C, k, UP);
  };
  /** an upright face over the line a–b, from ya[0] to ya[1] at a and from yb[0] to yb[1] at b, looking away from the
   *  middle of the stadium (or towards it, with out = −1) */
  const wall = (a, b, ya, yb, col, out = 1) => {
    let n = [b[1] - a[1], -(b[0] - a[0])]; if ((n[0] * (a[0] + b[0]) + n[1] * (a[1] + b[1])) * out < 0) n = [-n[0], -n[1]];
    const want = turned(n[0], n[1]), k = colour(col), A0 = world(a, ya[0]), A1 = world(a, ya[1]), B0 = world(b, yb[0]), B1 = world(b, yb[1]);
    kit.mesher.tri(A0, B0, B1, k, want); kit.mesher.tri(A0, B1, A1, k, want);
  };

  // ------------------------------------------------------------------------------------- what OSM gives, in the frame
  const H = box(hole.map(local)), outline = stand.rings[0].map(local), O = box(outline);
  const roofOuter = ROOF_OUTER.map(local), roofInner = ROOF_INNER.map(local), R = box(roofOuter), RI = box(roofInner);
  // the stands: the hole's rectangle inside; outside, OSM's outline — but on the west side only as deep as on the east
  // (ASSUMED): what lies behind that is the main building
  const zWest = H.z1 + (H.z0 - O.z0);
  // two eight-sided rings with the same corners in the same order: east side, south-east corner, south end, …
  const eight = (x0, x1, z0, z1, c) => [[x0 + c.ne[0], z0], [x1 - c.se[0], z0], [x1, z0 + c.se[1]], [x1, z1 - c.sw[1]], [x1 - c.sw[0], z1], [x0 + c.nw[0], z1], [x0, z1 - c.nw[1]], [x0, z0 + c.ne[1]]];
  const inner = eight(H.x0, H.x1, H.z0, H.z1, { ne: CUT_IN, se: CUT_IN, sw: CUT_IN, nw: CUT_IN }), outer = eight(O.x0, O.x1, O.z0, zWest, CUT_OUT);
  const ring = (t) => inner.map((p, i) => [p[0] + (outer[i][0] - p[0]) * t, p[1] + (outer[i][1] - p[1]) * t]);
  const SOUTH = 2, sides = [0, 1, 2, 3, 4, 5, 6, 7], next = (i) => (i + 1) % 8; // (side i runs from corner i to corner i + 1)
  /** the ring at t, with the two corners of the south end pushed out to T_SOUTH: there is one single tier there */
  const open = (t) => { const r = ring(t), s = ring(T_SOUTH); r[SOUTH] = s[SOUTH]; r[next(SOUTH)] = s[next(SOUTH)]; return r; };

  // ------------------------------------------------------------------------------------------------ 1. the base
  // (ASSUMED) a paved platform under the whole roof and a little beyond, with the bowl sunk into it
  const m = 4, base = [[R.x0 - m, R.z0 - m], [R.x1 + m, R.z0 - m], [R.x1 + m, Math.max(R.z1, O.z1) + m], [R.x0 - m, Math.max(R.z1, O.z1) + m]];
  const low = ring(T_LOW);
  solid(base, [low], -1.5, WALK, PAVING);

  // ----------------------------------------------------------------------------------------------- 2. the pitch
  F.prism(low, FLOOR - 0.4, FLOOR, APRON);
  F.box(PITCH[0], 0.1, PITCH[1], 0, FLOOR, 0, GRASS);
  { // its lines (ASSUMED: the usual pattern), a little above the grass
    const y = FLOOR + 0.1, t = 0.5, hx = PITCH[0] / 2, hz = PITCH[1] / 2, line = (w, d, x, z) => F.box(w, 0.06, d, x, y, z, WHITE);
    for (const s of [-1, 1]) {
      line(PITCH[0], t, 0, s * hz); line(t, PITCH[1], s * hx, 0);
      line(t, 40.3, s * (hx - 16.5), 0); for (const e of [-1, 1]) line(16.5, t, s * (hx - 8.25), e * 20.15);
    }
    line(t, PITCH[1], 0, 0);
    F.put(new THREE.RingGeometry(8.9, 9.4, 32).rotateX(-Math.PI / 2).translate(0, y + 0.06, 0), WHITE);
  }

  // ---------------------------------------------------------------------------------------------- 3. the stands
  const up = ring(T_UP), pale = (i) => i === SOUTH || i === 6; // (the two ends are pale, the rest red: ASSUMED from the photo)
  // under the upper tier: the back wall of the walkway, and over it the deck the tier stands on (both to OSM's outline)
  solid(outline, [open(T_CORE)], WALK, DECK[0], SHADE);
  solid(outline, [open(T_UP)], DECK[0], DECK[1], CONCRETE);
  for (const i of sides) {
    const j = next(i), seats = pale(i) ? TERRACE : SEATS;
    wall(inner[i], inner[j], [FLOOR, FRONT], [FLOOR, FRONT], CONCRETE, -1); // the wall in front of the first row
    if (i === SOUTH) { // one single tier, from the pitch to the top
      slope(inner[i], FRONT, inner[j], FRONT, outer[i], TIER, outer[j], TIER, seats);
      wall(outer[i], outer[j], [WALK, TIER], [WALK, TIER], CONCRETE);
      for (const k of [i, j]) wall(inner[k], outer[k], [FLOOR, FRONT], [FLOOR, TIER], CONCRETE); // its two flanks
      continue;
    }
    slope(inner[i], FRONT, inner[j], FRONT, low[i], WALK, low[j], WALK, seats);          // the lower tier, up to the walkway
    slope(up[i], DECK[1], up[j], DECK[1], outer[i], TIER, outer[j], TIER, seats);        // the upper tier
    wall(outer[i], outer[j], [DECK[1], TIER], [DECK[1], TIER], CONCRETE);                // its back
  }
  // where the upper tier of a corner ends against the south stand
  for (const k of [SOUTH, next(SOUTH)]) wall(up[k], outer[k], [DECK[1], DECK[1]], [DECK[1], TIER], CONCRETE, -1);

  // ----------------------------------------------------------------------------------------- 4. the main building
  // behind the west stand, on the rest of OSM's outline: the block (ASSUMED 18 m), and the lower glazed piece that
  // juts out in its middle, where the outline steps out
  const JUT_FROM = 80, block = clip(clip(outline, (p) => p[1] - zWest), (p) => JUT_FROM - p[1]), jut = clip(outline, (p) => p[1] - JUT_FROM);
  if (block.length >= 3) {
    F.prism(block, DECK[1], MAIN, ANTHRACITE);
    const b = box(block); F.box((b.x1 - b.x0) * 0.8, 2.4, 0.3, (b.x0 + b.x1) / 2, TIER + 0.8, zWest - 0.05, DARK); // the boxes’ glazing, over the top row
  }
  if (jut.length >= 3) F.prism(jut, DECK[1], JUT, GLASS);
  const J = jut.length >= 3 ? box(jut) : null;

  // ------------------------------------------------------------------------------------------------ 5. the roof
  solid(roofOuter, [roofInner], ROOF[0], ROOF[1], WHITE);
  { // the solar panels (since 2022), in rows along each edge — their number and size ASSUMED
    const a = { x0: R.x0 + 3, x1: R.x1 - 3, z0: R.z0 + 3, z1: R.z1 - 3 }, c = { x0: RI.x0 - 2.5, x1: RI.x1 + 2.5, z0: RI.z0 - 2.5, z1: RI.z1 + 2.5 };
    const rows = (from, to, draw) => { const n = Math.max(1, Math.round((to - from) / 6)), d = (to - from) / n; for (let k = 0; k < n; k++) draw(from + (k + 0.5) * d, d - 0.9); };
    rows(a.x0, c.x0, (x, d) => F.box(d, 0.12, a.z1 - a.z0, x, ROOF[1], (a.z0 + a.z1) / 2, PANELS)); // north end
    rows(c.x1, a.x1, (x, d) => F.box(d, 0.12, a.z1 - a.z0, x, ROOF[1], (a.z0 + a.z1) / 2, PANELS)); // south end
    rows(a.z0, c.z0, (z, d) => F.box(c.x1 - c.x0 - 0.9, 0.12, d, (c.x0 + c.x1) / 2, ROOF[1], z, PANELS)); // east side
    rows(c.z1, a.z1, (z, d) => F.box(c.x1 - c.x0 - 0.9, 0.12, d, (c.x0 + c.x1) / 2, ROOF[1], z, PANELS)); // west side
  }

  // ---------------------------------------------------------------------------------------------- 6. the struts
  // White struts in V shapes from concrete feet on the base to the edge of the roof; the outermost of each side goes
  // to the corner. `at(v, inset)`: the point of a side at v along it, `inset` metres in from the roof’s edge.
  const THICK = 0.8, EDGE = 1.5, IN = 7;
  const struts = (at, from, to, feet, footIn, skip = () => false) => {
    const tops = [from + EDGE, ...feet.slice(1).map((f, i) => (feet[i] + f) / 2), to - EDGE];
    feet.forEach((f, i) => {
      const [fx, fz] = at(f, footIn); let stands = false;
      for (const t of [tops[i], tops[i + 1]]) {
        const [tx, tz] = at(t, Math.min(footIn, EDGE)); if (skip([fx, fz], [tx, tz])) continue;
        F.beam([fx, WALK + 0.6, fz], [tx, ROOF[0] + 0.2, tz], THICK, WHITE); stands = true;
      }
      if (stands) F.box(1.8, 0.9, 1.8, fx, WALK, fz, CONCRETE);
    });
  };
  const spread = (from, to, gap) => { const n = Math.max(2, Math.round((to - from) / gap)), d = (to - from) / n; return Array.from({ length: n }, (_, k) => from + (k + 0.5) * d); };
  // the two ends: a foot in each gap between OSM’s kiosks, and one more on either side of them
  for (const s of [-1, 1]) {
    const here = kiosks.map((k) => box(k.rings[0].map(local))).filter((b) => (b.x0 + b.x1) * s > 0).sort((p, q) => p.z0 - q.z0);
    const feet = here.length > 1 ? [here[0].z0 - 9, ...here.slice(1).map((b, i) => (here[i].z1 + b.z0) / 2), here[here.length - 1].z1 + 9] : spread(R.z0, R.z1, 27);
    struts((v, inset) => [s < 0 ? R.x0 + inset : R.x1 - inset, v], R.z0, R.z1, feet, IN);
  }
  // the east side, and the west side — where they stand upright just outside the main building, and none in front
  // of the piece that juts out
  struts((v, inset) => [v, R.z0 + inset], R.x0, R.x1, spread(R.x0, R.x1, 25), IN);
  const inJut = (x) => J && x > J.x0 - 1.5 && x < J.x1 + 1.5;
  struts((v, inset) => [v, R.z1 - Math.min(inset, 0.8)], R.x0, R.x1, spread(R.x0, R.x1, 25), 0.8, (f, t) => inJut(f[0]) || inJut(f[0] + (t[0] - f[0]) * 0.45));

  // ---------------------------------------------------------------------------------------------- 7. the kiosks
  // OSM’s eight outlines under the two ends of the roof (ASSUMED: low dark booths, like the ticket booth in the photo)
  for (const k of kiosks) F.prism(k.rings[0].map(local), WALK, WALK + KIOSK, BOOTH);

  return { anchor: F.toWorld(0, 0), top: ROOF[1] };
}
