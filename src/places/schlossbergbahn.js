// The Schlossbergbahn: the inclined lift from the Stadtgarten up the Schlossberg to the Dattler restaurant, running
// since 2008, and its two stations, which were built in 1968 for the cable car it replaced.
//
// Where it is: OpenStreetMap maps the track as four ways (railway=funicular, «Schlossbergbahn», start_date=2008,
// gauge=1200): a covered piece in the valley station (way 39690211), the long piece up the hill, mapped as a bridge
// (way 42156825 — a mapper's note on it: «Die Position ist wohl noch nicht ganz korrekt»), and two short pieces into
// the upper station (ways 42156823 and 1026558703). The stops (nodes 475874149 and 475874150) are at its two ends. The
// valley station is an area (way 1026558704, public_transport=station) holding two one-storey service buildings
// (ways 1026558707 and 220410904) and a flat roof round them (way 1026558706); the upper station is a building
// (way 281013904, «Bergstation Schlossbergbahn»). These four buildings are this place's OSM outlines. The German
// Wikipedia's coordinates (47°59′50″ N, 7°51′26″ E) fall at the valley station. The track and the stations come to
// the place through public/data/city.json (`lifts`, from the OSM layer `lifts`: tools/osm.mjs, tools/city.mjs).
//
// How it is made:
//   - The stations (since 1968: de.wikipedia, the cable car «wurde 1968 … gebaut», and «Die Bauten der Berg- und
//     Talstation blieben erhalten»). The valley station is OSM's three outlines as the viewer draws any building, in
//     grey concrete. The upper station is drawn by hand on OSM's outline from the photo of 2012 («Schlossbergbahn»,
//     Andreas Schwarzkopf): bare concrete walls and a roof that slants up towards the valley, overhanging, with the
//     track running in under it.
//   - The track (since 2008: de.wikipedia «seit dem 19. Juli 2008 offiziell in Betrieb»; OSM start_date=2008): along
//     OSM's line, a steel girder of two chords with the two rails on top, 1.2 m apart (de.wikipedia and OSM: gauge
//     1.2 m), on pairs of steel posts (the photos of 2012 and 2014). Its height: never less than 1.2 m above the
//     viewer's ground, and never steeper than 22° (de.wikipedia: «einer maximalen Steigung von 22°») — where the
//     viewer's hill is steeper, the track starts climbing earlier, on taller posts, as the photos show it over the
//     road. It ends level with the floors of the two stations.
//   - The car: one level blue cabin on a frame that follows the slope (the photos), drawn about a third of the way up.
//
// ASSUMED: every height and size of the stations (OSM gives one storey for the valley station's two buildings and
// nothing for the upper one); the shape of the upper station's roof beyond what the photo shows; the girder's depth,
// the posts' spacing and thickness; the profile of the track (the rule above, on the viewer's coarse terrain, not a
// survey); the size of the car and where it stands; the colours. That the stations stood unchanged from 1968: the
// source says they were kept, not that they were not altered (the kiosk in the valley station was refitted in 2021
// «ohne Veränderung der Fassade»).

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'schlossbergbahn',
  name: 'Schlossbergbahn',
  localName: 'Inclined lift up the Schlossberg',
  kind: 'group',
  built: { stations: 1968, from: 2008, opened: 2008 }, // de.wikipedia: the cable car «wurde 1968 … gebaut»; «Der Schrägaufzug ist seit dem 19. Juli 2008 offiziell in Betrieb», built «in sechs Monaten»
  since: 1968, // (the stations; the track and the car from 2008: kit.during)
  coordinates: [47.997222, 7.857222], // de.wikipedia «Schlossbergbahn (Freiburg im Breisgau)»: 47°59′50″ N, 7°51′26″ E, at the valley station
  osm: 'w281013904',
  sources: [
    'German Wikipedia, «Schlossbergbahn (Freiburg im Breisgau)»: «ein automatisierter Schrägaufzug, der … bis zu 25 Fahrgäste vom Stadtgarten auf den Schlossberg befördert. Dabei überwindet die Bahn 73 Höhenmeter bei einer maximalen Steigung von 22°. Die Spurweite beträgt 1,2 Meter, die Geschwindigkeit beträgt 1,5 Meter pro Sekunde, somit benötigt die Bahn etwa drei Minuten für die 262 Meter lange Strecke»; it can carry wheelchairs and prams; «Die Bauten der Berg- und Talstation blieben erhalten. In letzterer befindet sich ein Kiosk, der sich seit 2014 Café Marcel nennt», refitted early in 2021 «ohne Veränderung der Fassade»; no listed monument; «seit dem 19. Juli 2008 offiziell in Betrieb», to the Dattler restaurant, whose owner had it built in six months for 2.1 million euros; the cable car before it: 259 m long, «im Dezember 2007 abgebaut», built in 1968 «mit ihren drei Zwischenstützen in Stahlgitterkonstruktion», a gondola lift with eight two-seat cabins, the valley station at 276 m and the upper station at 348 m above sea level, «die einzige innerstädtische Luftseilbahn in Deutschland», closed in December 2006; the coordinates',
    'German Wikipedia, «Stadtgarten (Freiburg im Breisgau)»: «Seit 2008 führt die Schlossbergbahn, ein Schrägaufzug, auf den Schlossberg. Sie ersetzte die 1968 gebaute Schlossbergseilbahn»; «In den 1960er Jahren wurde dann die Schlossberg-Seilbahn zum Restaurant Dattler gebaut, die schon 1914 geplant gewesen war»',
    'OpenStreetMap: ways 39690211, 42156825, 42156823 and 1026558703 (railway=funicular, «Schlossbergbahn», description «Schrägaufzug», gauge=1200, start_date=2008; 42156825 bridge=yes, with the note «Die Position ist wohl noch nicht ganz korrekt»); nodes 475874149 and 475874150, the stops «Talstation» and «Bergstation Schlossbergbahn»; way 1026558704, the valley station’s area; ways 1026558707 and 220410904 (building=service, one level, flat roof) and 1026558706 (building=roof); way 281013904 (building=service, «Bergstation Schlossbergbahn»); the Black Forest Club’s guideposts «Stadtgarten Schlossbergbahn» (ele=276) and «Bergstation Schlossbergbahn» (ele=343)',
    'Wikimedia Commons, «Schlossbergbahn» (Andreas Schwarzkopf, 2012, CC BY-SA 3.0): the upper station — bare concrete, its roof slanting up towards the valley — and the track on its steel posts with the car',
    'Wikimedia Commons, «Talstation der Schlossbergbahn mit Kiosk im Freiburger Stadtgarten 4» (Andreas Schwarzkopf, 2015, CC BY-SA 3.0): the valley station, grey concrete with a planted roof, and the kiosk; «Landappbw 1000406 1823 Seilbahn Schlossbergbahn Freiburg» (Klemens Maier, uploaded June 2008, CC0): the steel posts braced in pairs, while it was built',
    'Wikimedia Commons, «Schloßbergbahn (Freiburg im Breisgau) jm2509» (joergens.mi, 2014, CC BY-SA 3.0): the track from above, a steel lattice girder with two rails on angled steel posts, high over the road, and the blue car',
  ],
  assumptions: [
    'every height and size of the two stations: OpenStreetMap gives one storey for the valley station’s buildings and nothing for the upper station; the upper station’s roof is drawn as the photo of 2012 shows it, the rest of its shape guessed',
    'the profile of the track: at least 1.2 metres above the viewer’s ground and never steeper than 22°, the steepest the German Wikipedia gives; the viewer’s terrain is coarse on the hill, so the posts’ heights are not a survey',
    'the girder (two chords, its depth), the spacing and thickness of the posts, and the rails',
    'the car: its size, and where it stands (about a third of the way up)',
    'that the two stations looked as they do now from 1968 on: the source says they were kept, not that they were not altered',
    'the colours',
  ],
  card: {
    title: 'Schlossbergbahn',
    years: 'Stations 1968 · inclined lift 2008',
    text: [
      'An automated inclined lift that carries up to 25 people from the Stadtgarten up the Schlossberg to the Dattler restaurant. The German Wikipedia gives its track as 262 metres long, climbing 73 metres at up to 22°, with rails 1.2 metres apart; the car takes about three minutes. Unlike the cable car before it, it takes wheelchairs and prams.',
      'It has run since 19 July 2008. The restaurant’s owner had it built, in six months, for 2.1 million euros.',
      'The two stations are older: they were built in 1968 for the Schlossbergseilbahn, a cable car with eight two-seat gondolas and three steel lattice pylons, which the German Wikipedia calls the only cable car inside a German city. It was planned as early as 1914. It stopped running in December 2006 and was taken down in December 2007. The valley station holds a kiosk, the Café Marcel since 2014.',
      'How high the lift climbs is given differently: 73 metres in the German Wikipedia, 72 between the cable car’s stations (276 and 348 metres above sea level, the same article), and 67 between the Black Forest Club’s signposts at the two stations (276 and 343 metres, as OpenStreetMap records them).',
      'The track follows OpenStreetMap’s line, which a mapper notes may not yet be quite in place. How high it runs over the ground, the posts, the car and the stations’ heights are guesses from photos; the cable car of 1968–2007 is not drawn.',
    ],
  },
};

const VALLEY = ['w1026558707', 'w220410904', 'w1026558706'], TOP = 'w281013904';
// sizes in metres — ALL ASSUMED (see the top of the file)
const CLEAR = 1.2, MAX_SLOPE = Math.tan((22 * Math.PI) / 180), STEP = 2, POSTS_EVERY = 6;
const GAUGE = 1.2, CHORD = 0.9, DEPTH = 0.8;              // rails 1.2 m apart (sourced); the girder: chords 0.9 m apart, 0.8 m deep
const STATION = { low: 5.0, high: 7.5, roof: 0.35, overhang: 1.2 }; // the upper station: wall heights over its highest ground, its slanting roof
const CAR = { at: 0.33, w: 2.4, h: 2.9, l: 4.4 };
const CONCRETE = '#b9b4aa', ROOF = '#8f8b84', STEEL = '#9aa3a8', RAIL = '#5d6468', BLUE = '#2f4a86', GLASS = 'OPENING';

export function build(kit, parts, city, ground) {
  const valley = parts.filter((b) => VALLEY.includes(b.id)), top = parts.find((b) => b.id === TOP);
  if (valley.length !== VALLEY.length || !top) throw new Error('Schlossbergbahn: a station’s OSM outline is missing from city.json');
  const lifts = (city.lifts ?? []).filter((l) => l.name === 'Schlossbergbahn' && l.kind === 'track');
  const stops = (city.lifts ?? []).filter((l) => l.kind === 'stop' && /Schlossbergbahn/.test(l.name ?? ''));
  const bottomStop = stops.find((s) => /Tal/.test(s.name)), topStop = stops.find((s) => /Berg/.test(s.name));
  if (!lifts.length || !bottomStop || !topStop) throw new Error('Schlossbergbahn: the track is missing from city.json (lifts: run node tools/osm.mjs, then npm run city)');
  const STATIONS = kit.during({ since: 1968 }), LIFT = kit.during({ since: 2008 });
  const S = STATIONS.frame({ x: 0, z: 0, kind: KIND.PLAIN }), L = LIFT.frame({ x: 0, z: 0, kind: KIND.PLAIN }); // (world metres)
  const lowest = (ring) => Math.min(...ring.map((p) => ground(...p))), highest = (ring) => Math.max(...ring.map((p) => ground(...p)));

  // ------------------------------------------------------------------------------------- 1. the valley station
  for (const b of valley) STATIONS.osm([{ ...b, colour: CONCRETE, roofColour: ROOF }], { walls: KIND.PLAIN, lift: lowest(b.rings[0]) });

  // -------------------------------------------------------------------------------------- 2. the upper station
  // Walls up to a roof that rises towards the valley (the photo of 2012), on OSM's outline; the roof overhangs.
  const ring = top.rings[0], base = lowest(ring) - 0.3, crest = highest(ring);
  const towards = [bottomStop.at[0] - topStop.at[0], bottomStop.at[1] - topStop.at[1]], tl = Math.hypot(...towards), dir = [towards[0] / tl, towards[1] / tl];
  const proj = ring.map(([x, z]) => x * dir[0] + z * dir[1]), p0 = Math.min(...proj), p1 = Math.max(...proj);
  const roofAt = ([x, z]) => crest + STATION.low + ((x * dir[0] + z * dir[1] - p0) / (p1 - p0)) * (STATION.high - STATION.low);
  const quads = [];
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length];
    quads.push([[a[0], base, a[1]], [b[0], base, b[1]], [b[0], roofAt(b), b[1]], [a[0], roofAt(a), a[1]]]);
  }
  const mid = [ring.reduce((s, p) => s + p[0], 0) / ring.length, ring.reduce((s, p) => s + p[1], 0) / ring.length];
  const out = ring.map(([x, z]) => { const d = [x - mid[0], z - mid[1]], l = Math.hypot(...d); return [x + (d[0] / l) * STATION.overhang, z + (d[1] / l) * STATION.overhang]; });
  const mesh = (tris, colour, F) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(tris.flat(2), 3)); g.computeVertexNormals(); F.put(g, colour); };
  const both = (a, b, c) => [[a, b, c], [a, c, b]]; // (a face seen from either side)
  mesh(quads.flatMap(([a, b, c, d]) => [...both(a, b, c), ...both(a, c, d)]), CONCRETE, S);
  const roofTop = out.map((p) => [p[0], roofAt(p) + STATION.roof, p[1]]), roofBottom = out.map((p) => [p[0], roofAt(p), p[1]]);
  const roofTris = [];
  for (let i = 0; i < out.length; i++) {
    const j = (i + 1) % out.length, c = [mid[0], roofAt(mid) + STATION.roof, mid[1]], cb = [mid[0], roofAt(mid), mid[1]];
    roofTris.push(...both(c, roofTop[i], roofTop[j]), ...both(cb, roofBottom[i], roofBottom[j]), ...both(roofTop[i], roofTop[j], roofBottom[j]), ...both(roofTop[i], roofBottom[j], roofBottom[i]));
  }
  mesh(roofTris, ROOF, S);
  // a glazed opening where the track runs in, on the valley side
  const glassAt = [mid[0] + dir[0] * ((p1 - p0) / 2 + 0.05), mid[1] + dir[1] * ((p1 - p0) / 2 + 0.05)];
  S.panel(3.2, 3.0, glassAt[0], crest + 0.6, glassAt[1], Math.atan2(-dir[1], dir[0]), GLASS);

  // -------------------------------------------------------------------------------------------- 3. the track
  // OSM's pieces chained from the valley stop to the upper one, then sampled every STEP metres
  const line = [bottomStop.at]; const left = [...lifts];
  while (left.length) {
    const end = line[line.length - 1], i = left.findIndex((w) => Math.hypot(w.pts[0][0] - end[0], w.pts[0][1] - end[1]) < 0.5);
    if (i < 0) break; line.push(...left.splice(i, 1)[0].pts.slice(1));
  }
  const pts = []; // [x, z, s] along it
  for (let i = 0, s = 0; i < line.length - 1; i++) {
    const [a, b] = [line[i], line[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(l / STEP));
    for (let k = i ? 1 : 0; k <= n; k++) pts.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n, s + (l * k) / n]);
    s += l;
  }
  // its height: CLEAR over the ground, never steeper than MAX_SLOPE (from the top down: where the hill is steeper,
  // the track is raised further down), never going down on the way up
  const y = pts.map(([x, z]) => ground(x, z) + CLEAR);
  for (let i = pts.length - 2; i >= 0; i--) y[i] = Math.max(y[i], y[i + 1] - MAX_SLOPE * (pts[i + 1][2] - pts[i][2]));
  for (let i = 1; i < pts.length; i++) y[i] = Math.max(y[i], y[i - 1]);
  const side = (i, off) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [pts[i][0] - ((b[1] - a[1]) / l) * off, pts[i][1] + ((b[0] - a[0]) / l) * off]; };
  const at3 = (i, off, dy) => { const [x, z] = side(i, off); return [x, y[i] + dy, z]; };
  for (let i = 0; i < pts.length - 1; i++) {
    for (const o of [-CHORD / 2, CHORD / 2]) { L.beam(at3(i, o, -0.1), at3(i + 1, o, -0.1), 0.22, STEEL); L.beam(at3(i, o, -DEPTH), at3(i + 1, o, -DEPTH), 0.16, STEEL); }
    for (const o of [-GAUGE / 2, GAUGE / 2]) L.beam(at3(i, o, 0.08), at3(i + 1, o, 0.08), 0.1, RAIL);
    if (i % 2 === 0) L.beam(at3(i, -CHORD / 2, -DEPTH), at3(i + 1, CHORD / 2, -0.1), 0.08, STEEL); // (the lattice, one diagonal a bay)
  }
  for (let i = 0; i < pts.length; i += POSTS_EVERY / STEP) {
    for (const o of [-CHORD / 2, CHORD / 2]) {
      const [x, z] = side(i, o), g = ground(x, z) - 0.3, h = y[i] - DEPTH - g;
      if (h > 0.4) L.cylinder(0.14, h, x, g, z, STEEL, 6);
    }
  }

  // ----------------------------------------------------------------------------------------------- 4. the car
  // level, on a frame that follows the slope (the photos), about a third of the way up (ASSUMED)
  const total = pts[pts.length - 1][2], want = CAR.at * total, k = pts.findIndex((p) => p[2] >= want);
  const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)], turn = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
  const slope = (y[Math.min(pts.length - 1, k + 1)] - y[Math.max(0, k - 1)]) / (b[2] - a[2]), floor = y[k] + 0.6 + (CAR.l / 2) * slope;
  L.box(CAR.l, CAR.h, CAR.w, pts[k][0], floor, pts[k][1], BLUE, turn);
  L.box(CAR.l + 0.1, 0.9, CAR.w + 0.04, pts[k][0], floor + 1.5, pts[k][1], GLASS, turn); // (its windows, a band all round)
  L.box(CAR.l - 0.6, 0.15, CAR.w - 0.3, pts[k][0], floor + CAR.h, pts[k][1], '#e9e6df', turn); // (the roof)
  for (const e of [-1, 1]) { // (the frame under it, down to the rails)
    const p = pts[Math.max(0, Math.min(pts.length - 1, k + e))], j = pts.indexOf(p);
    L.beam([p[0], y[j] + 0.1, p[1]], [p[0], floor, p[1]], 0.3, RAIL);
  }

  return { anchor: bottomStop.at, top: 8 };
}
