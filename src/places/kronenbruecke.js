// The Kronenbrücke: the crossing of the Dreisam at the end of the Kronenstraße, one of the two oldest in Freiburg,
// and the bridges that followed one another on it — a wooden footbridge, the iron bridge of 1869, the Friedrichsbrücke
// of 1903 with its Jugendstil railing and dragons, the oval double bridge of 1967–1969 («Elefantenklo»), and the
// bridge of 2017–2018 with its long opening between the carriageways.
//
// What the viewer draws without this file: the streets over the river, painted on the ground like the river itself
// (src/places/bridge.js says why a bridge here is only what stands on its deck). Today's outline is this place's AREA
// (PLACE_AREAS: OSM relation 7398280, man_made=bridge, with its opening as an inner ring), lit with it; the place has
// no building and stands on that ground.
//
// How it is made:
//   - Today (since 2018): OSM's outline, about 46 m along the road and 40 m across, and its opening, about 36 m long
//     and 4 m wide between the two carriageways. Galvanised railings along the two sides over the river and round the
//     opening, a kerb under them, and tall lamp posts lit blue at night (German Wikipedia; the photographs of
//     2017–2018).
//   - The oval double bridge (1967–1969 to 2015): an oval of two bridges round an oval opening (German Wikipedia: an
//     «ovalförmige Doppelbrücke»; the photograph of 2013). Drawn inside today's outline.
//   - The Friedrichsbrücke (1903–1967): 16.5 m wide (German Wikipedia), across the river bed the viewer draws, with
//     its railing, its lamp-bearers of white sandstone at the ends and the dragons.
//   - The iron bridge (1869 to 1902): about 10 m wide (German Wikipedia), with a lattice railing and lamps at the ends
//     (the photograph of about 1898).
//   - The wooden footbridge (before 1869): only its being a «Holzsteg» is known.
//   The older bridges run along the line of today's (the Kronenstraße and the Werthmannstraße) and span the river bed
//   the viewer draws (its water and grassy banks along that line, from city.json), with 3 m more at each end.
//
// ASSUMED: the line and the length of the older bridges (see above), and the width of the wooden one (4 m); the size
// of the oval and of its opening (no source gives them: from the photograph of 2013, inside today's outline); every
// height and the number of lamps; the dragons and lamp-bearers as simple shapes; the colours.

import { KIND } from '../kit.js';
import { open, sidesOf, lengthOf, bedAcross, railing, kerb, lamp, along } from './bridge.js';

export const PLACE = {
  key: 'kronenbruecke',
  name: 'Kronenbrücke',
  localName: 'Crown Bridge',
  kind: 'group',
  built: { iron: 1869, friedrichsbruecke: 1903, oval: 1969, today: 2018 },
  coordinates: [47.990381, 7.844775], // German Wikipedia, «Kronenbrücke» (47° 59′ 25,4″ N, 7° 50′ 41,2″ O)
  osm: 'r7398280',
  sources: [
    'German Wikipedia, «Kronenbrücke» (as of 5 December 2026): one of the two oldest bridges of Freiburg, on the trade route from Frankfurt to Basel by the Martinstor, the Garten- and the Kronenstraße; in the Middle Ages a wooden footbridge («Holzsteg»); «Der Holzsteg über die Dreisam wurde 1869 durch eine Eisenkonstruktion ersetzt», with a stone base, not stable enough: it fell in a flood «drei Jahre später» and was rebuilt; linked in 1876 with the Bertoldstraße by the new Werderstraße (today Werthmannstraße); around 1900 the «etwa 10 Meter breite» bridge was found «reichlich schmal»; the flood of 1896 passed it «vergleichsweise glimpflich», but the council decided to renew six crossings of the Dreisam; inaugurated in 1903 for 267,000 Mark as the Friedrichsbrücke, for the fiftieth year of Grand Duke Friedrich I’s reign, a «16,5 Meter breite Brücke» of three parts on shared abutments, built apart so that the road would not shake the footways; its Jugendstil railing by the Gebrüder Armbrüster with native trees and shrubs, the coat of arms in the middle, «mächtige Drachen» at the ends and lamp-bearers with lions’ heads of «weißem Sandstein» — the «Schwiegermutterbrücke»; the railing later put on the Schnewlinbrücke; in 1963 the council decided on an «ovalförmige Doppelbrücke»; the first bridge finished in 1967 for 1.4 million D-Mark, west of the Friedrichsbrücke; the Friedrichsbrücke then rebuilt for 1.67 million D-Mark, its foundations blasted; the whole double bridge opened in 1969 as the Kronenbrücke, the «Elefantenklo» for its oval; closed to cars on 2 February 2015, pulled down from December 2015; the new bridge begun in March 2017 — reinforced concrete on a steel frame with cast-steel nodes, «40 mal 40 Meter», its opening not oval; open to cars on 12 December 2018, the first tram over it on 10 February 2019, the trams on it from 16 March 2019; lit blue at night. The introduction gives 1902 for the Friedrichsbrücke’s opening, the history 1903',
    'English Wikipedia, «Kronenbrücke» (as of 5 December 2026): the same history; it gives the Friedrichsbrücke «a width of 5 m (16 ft)» against the German article’s 16.5 metres, two lorries against eight for the steel triangles, and «In 1977» for the railing’s new place on the Schnewlinbrücke',
    'OpenStreetMap: relation 7398280 («Kronenbrücke», old_name «Friedrichsbrücke», man_made=bridge), the outline with its opening as an inner ring; ways 439494235, 545113536 and 728201117 (the carriageways, opening_date 2018-12-12 on the first)',
    'Wikimedia Commons, «Gartenstraße Bridge» (unknown author, about 1898, public domain; its description: «a predecessor of Kronenstraße. Built in 1896»): the iron bridge on its stone abutments, a lattice railing, lamps at its ends',
    'Wikimedia Commons, photographs by Andreas Schwarzkopf: «Kronenbrücke in Freiburg (6)» (1 March 2013, CC BY-SA 3.0), the oval double bridge round its opening; «Schnewlinbrücke über die Dreisam und B 31a in Freiburg, Jugendstilgeländer mit Drache 3» and «… Laternenträger aus Sandstein mit Löwen» (6 January 2015, CC BY-SA 3.0), the railing, a dragon and a lamp-bearer of the old Friedrichsbrücke on the Schnewlinbrücke; «2018-08-26, Neubau der Freiburger Kronenbrücke, die – im Vergleich zur alten Brücke – schmalere Lichtöffnung» (CC BY-SA 4.0), the opening from below, with the masts of the tram wires',
    'Wikimedia Commons, «Kronenbrücke (Freiburg im Breisgau) jm89818 02» (joergens.mi, 24 December 2018, CC BY-SA 3.0): the new bridge at night, its lamp posts lit blue',
  ],
  assumptions: [
    'the river: the viewer paints it on the ground, so each bridge is what stands on its deck at the height of the street; the arches, girders and abutments are not drawn',
    'the older bridges: on the line of today’s, across the river bed the viewer draws with 3 metres more at each end — where exactly each stood and how long it was is not known',
    'the wooden footbridge before 1869: 4 metres wide, with a plain wooden rail; only that it was a footbridge of wood is known',
    'the oval double bridge: the size of the oval and of its opening, from the photograph of 2013, inside today’s outline',
    'the heights of the railings and lamps and how many lamps; the dragons and the lamp-bearers of the Friedrichsbrücke drawn as simple shapes',
    'the Friedrichsbrücke’s width: 16.5 metres (German Wikipedia); the English article’s «5 m (16 ft)» is not used',
    'the colours, from the photographs',
  ],
  card: {
    title: 'Kronenbrücke',
    years: 'Iron bridge 1869 · Friedrichsbrücke 1903 · double bridge 1969 · today’s 2018',
    text: [
      'One of the two oldest crossings of the Dreisam in Freiburg, at the end of the Kronenstraße, on the old trade route from Frankfurt to Basel. In the Middle Ages a wooden footbridge stood here. In 1869 it was replaced by an iron bridge on a stone base, which fell in a flood three years later and was built again; a photograph of about 1898 shows it with a lattice railing and lamps at its ends, and its Commons page says it was built in 1896. Around 1900 the bridge, about 10 metres wide, was found too narrow, and after the flood of 1896 the council decided to renew six crossings of the river.',
      'In 1903 the Friedrichsbrücke was opened for 267,000 Mark, named for the fiftieth year of Grand Duke Friedrich I’s reign: 16.5 metres wide in the German article (5 metres in the English one), its roadway and footways built apart on shared abutments. Its Jugendstil railing by the Gebrüder Armbrüster, with native trees and shrubs, the coat of arms in the middle, great dragons at the ends and lamp-bearers of white sandstone with lions’ heads, earned it the name «Schwiegermutterbrücke»; the railing and its dragons now stand on the Schnewlinbrücke.',
      'For the car-friendly city the council decided in 1963 on an oval double bridge: the first half was finished in 1967 beside the Friedrichsbrücke, which was then pulled down, and the whole opened in 1969 as the Kronenbrücke, known for its shape as the «Elefantenklo». It was not fit for the new tram line: it closed to cars in February 2015 and came down from December 2015. Its successor of reinforced concrete on a steel frame, about 40 by 40 metres with a long opening between its carriageways, opened to cars on 12 December 2018; the trams have crossed it since March 2019, and at night it is lit blue.',
      'In the viewer the river is painted on the ground: each bridge is drawn as what stands on it at the height of the street, and the older ones on the line of today’s, as long as the river bed the viewer draws.',
    ],
  },
};

const GALV = '#b9bec0', CONCRETE = '#b3b1aa', BLUE = '#4d6be0', MAST = '#8c9296', IRON = 'IRON', IRON_GREY = '#55524e', WHITE_STONE = '#e2dccd', WOOD = '#7a5b3e', STONE = '#9d917e', CAST = '#a8adb0';

export function build(kit, parts, city, ground) {
  const area = (city.areas ?? []).find((a) => a.id === 'r7398280');
  if (!area || area.rings.length < 2) throw new Error('Kronenbrücke: the area r7398280 (with its opening) is missing from city.json (node tools/osm.mjs, npm run city)');
  const outer = open(area.rings[0]), hole = open(area.rings[1]);
  const centre = (r) => r.reduce((m, p) => [m[0] + p[0] / r.length, m[1] + p[1] / r.length], [0, 0]);
  const mid = centre(outer);
  // the road's line: the opening's long axis (its two points farthest apart)
  let best = [hole[0], hole[1]], bd = 0; for (const p of hole) for (const q of hole) { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d > bd) { bd = d; best = [p, q]; } }
  if (!(bd > 25 && bd < 45)) throw new Error(`Kronenbrücke: the opening's length is off (${bd})`);
  const u = [(best[1][0] - best[0][0]) / bd, (best[1][1] - best[0][1]) / bd], v = [-u[1], u[0]];
  const at = (c, s, t) => [c[0] + u[0] * s + v[0] * t, c[1] + u[1] * s + v[1] * t]; // (s along the road, t across)
  const rotU = Math.atan2(-u[1], u[0]);
  const frame = (o, kind = KIND.PLAIN) => kit.during(o).frame({ x: 0, z: 0, angle: 0, kind });

  // --------------------------------------------------------------------------------------------- today's, since 2018
  const now = frame({ since: 2018 });
  // (its sides over the river: those running along the road)
  const sides = sidesOf(outer).filter((s) => { const a = s[0], b = s.at(-1), l = lengthOf([a, b]); return l > 20 && Math.abs(((b[0] - a[0]) * u[0] + (b[1] - a[1]) * u[1]) / l) > 0.8; });
  if (sides.length !== 2) throw new Error(`Kronenbrücke: expected two sides along the road, found ${sides.length}`);
  for (const s of sides) {
    kerb(now, ground, s, { w: 0.7, colour: CONCRETE });
    railing(now, ground, s, { h: 1.2, colour: GALV, every: 2.5, bars: 0.4 });
    const l = lengthOf(s); for (let k = 1; k < 4; k++) { const [x, z] = along(s[0], s.at(-1), l / 4)[k]; lamp(now, ground, [x, z], { h: 7, mast: MAST, light: BLUE, r: 0.1, lantern: 0.2 }); }
  }
  kerb(now, ground, [...hole, hole[0]], { w: 0.6, colour: CONCRETE });
  railing(now, ground, [...hole, hole[0]], { h: 1.2, colour: GALV, every: 2.5, bars: 0.4 });

  // ------------------------------------------------------------------------------- the oval double bridge, 1969–2015
  // (the first half from 1967; at the stops of the timeline, 1981 is the one that falls in its years)
  const oval = frame({ since: 1969, until: 2015 });
  const ext = (r, w) => { const ds = r.map((p) => (p[0] - mid[0]) * w[0] + (p[1] - mid[1]) * w[1]); return (Math.max(...ds) - Math.min(...ds)) / 2; };
  const A = ext(outer, u) - 1, B = ext(outer, v) - 1, ring = (a, b, from = 0, to = Math.PI * 2, n = 48) => Array.from({ length: n + 1 }, (_, k) => { const t = from + ((to - from) * k) / n; return at(mid, a * Math.cos(t), b * Math.sin(t)); });
  for (const [from, to] of [[Math.PI * 0.2, Math.PI * 0.8], [Math.PI * 1.2, Math.PI * 1.8]]) { const r = ring(A, B, from, to, 20); kerb(oval, ground, r, { w: 0.6, colour: CONCRETE }); railing(oval, ground, r, { h: 1.1, colour: IRON_GREY, every: 2.5, bars: 0.4 }); }
  const inner = ring(A * 0.62, B * 0.42); kerb(oval, ground, inner, { w: 0.6, colour: CONCRETE }); railing(oval, ground, inner, { h: 1.1, colour: IRON_GREY, every: 2.5, bars: 0.4 });
  for (const s of [-1, 1]) lamp(oval, ground, at(mid, s * A * 0.9, B * 0.62 * s), { h: 10, mast: '#8a8470', light: '#d8d2bd', r: 0.12, lantern: 0.3 });

  // ------------------------------------------------------------------------------ the older bridges, across the bed
  const bed = bedAcross(city, mid, u);
  if (!bed || !(bed.to - bed.from > 12 && bed.to - bed.from < 45)) throw new Error(`Kronenbrücke: the river bed across the bridge's line is off (${bed && bed.to - bed.from})`);
  const c = at(mid, (bed.from + bed.to) / 2, 0), half = (bed.to - bed.from) / 2 + 3;
  const deck = (F, width, rail, lamps) => {
    for (const side of [-1, 1]) { const s = [at(c, -half, (side * width) / 2), at(c, half, (side * width) / 2)]; kerb(F, ground, s, { w: 0.5, colour: STONE }); railing(F, ground, s, rail); }
    for (const p of lamps ?? []) p();
  };
  // the Friedrichsbrücke, 1903–1967: lamp-bearers of white sandstone at the four ends, and a dragon by each
  const fr = frame({ since: 1903, until: 1967 });
  deck(fr, 16.5, { h: 1.15, colour: CAST, every: 2.2, bars: 0.2 }, [-1, 1].flatMap((e) => [-1, 1].map((side) => () => {
    const [x, z] = at(c, e * (half + 0.6), (side * 16.5) / 2), y = ground(x, z) - 0.2;
    fr.box(0.9, 1.9, 0.9, x, y, z, WHITE_STONE, rotU); fr.box(1.1, 0.25, 1.1, x, y + 1.9, z, WHITE_STONE, rotU);
    lamp(fr, () => y + 1.9, [x, z], { h: 2.4, mast: IRON, light: '#e8dfb8', r: 0.08, lantern: 0.3 });
    const [dx, dz] = at(c, e * (half - 0.4), (side * 16.5) / 2); // (the dragon, at the railing's end)
    fr.beam([dx, y + 0.3, dz], [dx, y + 1.5, dz], 0.22, CAST); const [hx, hz] = at(c, e * (half - 1.1), (side * 16.5) / 2); fr.beam([dx, y + 1.45, dz], [hx, y + 1.75, hz], 0.2, CAST);
  })));
  // the iron bridge, 1869 to 1902: a lattice railing and lamps at its ends
  const ir = frame({ since: 1869, until: 1903 });
  deck(ir, 10, { h: 1.1, colour: IRON, every: 2.0, infill: IRON_GREY }, [-1, 1].flatMap((e) => [-1, 1].map((side) => () => lamp(ir, ground, at(c, e * (half - 0.3), (side * 10.6) / 2), { h: 3.6, mast: IRON, light: '#e8dfb8', r: 0.07, lantern: 0.25 }))));
  // the wooden footbridge, before 1869
  const wd = frame({ until: 1869 });
  deck(wd, 4, { h: 1.0, colour: WOOD, every: 1.8, post: 0.16, rail: 0.12 });
  const P = (s, t) => { const [x, z] = at(c, s, t); return [x, ground(x, z) + 0.1, z]; }; // (its two edge beams)
  for (const side of [-1, 1]) wd.beam(P(-half, side * 2.0), P(half, side * 2.0), 0.25, WOOD);

  return { anchor: mid, top: 8 };
}
