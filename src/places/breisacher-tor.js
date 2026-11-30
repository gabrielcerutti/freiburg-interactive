// The Breisacher Tor: the one building left of the Baroque fortress the French built round Freiburg from 1677 —
// the gate then called Porte Saint-Martin — at the corner of Rempartstraße and Gartenstraße.
//
// What it is today, from the sources: a gate building first of two storeys, raised by a third in the second half of
// the 19th century, when its slightly projecting middle part («Mittelrisalit») got a triangular gable; its east wing
// was pulled down in 1903 for the new Gartenstraße, so the middle part now stands at the east end. Heavily damaged in
// the Second World War, restored in 1950/51 in its late-19th-century form.
//
// How it is made:
//   - The footprint is OpenStreetMap's (way 96787531: one outline, no height, no levels, no roof). Its long side on
//     Rempartstraße has a step of half a metre: east of it the outline stands out — the projecting part, 13.7 m wide,
//     which the front photo of 2018 shows to be as wide as the part with the gable. The outline is cut there across
//     its depth: the east block (the old middle part) and the west wing, each with walls and a hipped roof.
//   - What the photos show and is made by hand on them (Wikimedia Commons, see `sources`): yellow plaster with grey
//     shutters; on the block a grey rusticated ground floor with round arches — three on the front, the middle one the
//     old gateway, two on the side to Gartenstraße, the gateway again at the back — grey corner pilasters, a cornice,
//     and the triangular gable with a round window; on the wing four bays of windows and a door.
//
// ASSUMED: every height (no source gives one; read off the front photo of 2018, scaled by OSM's 13.7 m of the block's
// front: the wing's eaves at 11.7 m, the block's at 12.2 m, the gable's top at 15.1 m, the ground floor 4.2 m), the
// pitch of the roofs, the size and place of every window and arch, the windows of the back and of the east side (only
// partly seen), the colours. The building is drawn as it is today at every stop of the timeline: before 1903 it still
// had its east wing, and before the later 19th century it had two storeys.

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'breisacher-tor',
  name: 'Breisacher Tor',
  localName: 'Breisach Gate',
  kind: 'building',
  built: { from: 1677 }, // the plaque: «erbaute Vauban im Jahre 1677»; de.wikipedia: the fortification «ab 1677 von Vauban errichtet»
  // de.wikipedia: «im Zweiten Weltkrieg stark beschädigt und 1950/51 … restauriert»; the damage map marks the west part
  // black. Restored, not rebuilt from a ruin: the weaker state.
  war: { state: 'damaged', rebuilt: null, source: 'German Wikipedia, «Breisacher Tor»: «Das Breisacher Tor wurde im Zweiten Weltkrieg stark beschädigt und 1950/51 in der Form des späten 19. Jahrhunderts restauriert»; City of Freiburg, damage map after the air raid of 27 November 1944 (the viewer’s «Nov 1944» plan): the west part of the building lies in black, which the legend gives as heavy damage to total loss, not habitable; the east part is not clearly marked' },
  coordinates: [47.99245, 7.8479], // en.wikipedia «Breisach Gate» (3 m from the middle of OSM's outline; de.wikipedia's is 16 m off, the list's 34 m)
  osm: 'w96787531',
  sources: [
    'German Wikipedia, «Breisacher Tor» (revision of 3 August 2026): «ein ehemaliges Stadttor der Stadt Freiburg im Breisgau», «am Rande der Altstadt an der Ecke Rempartstraße und Gartenstraße»; «Das Tor ist das einzige teilweise erhaltene Gebäude der ab 1677 von Vauban errichteten barocken Befestigung Freiburgs»; when the French razed the fortress in 1745, of the four gates only the one then called Porte Saint-Martin was left, the representative way into the town; later named Breisacher Tor for the road south towards Breisach and Basel; Marie Antoinette passed through it into the town in 1770 on her bridal journey to the French court; «Der ursprünglich zweigeschossig errichtete Bau wurde in der zweiten Hälfte des 19. Jahrhunderts um ein drittes Stockwerk erhöht, wobei der leicht vorspringende Mittelrisalit einen Dreiecksgiebel bekam»; then a school; the east wing pulled down in 1903 for the new Gartenstraße, its plan marked in the paving; heavily damaged in the Second World War and restored in 1950/51 in the form of the late 19th century; offices of an insurance company, then of the city until 2007; the square behind planted with trees and a Bächle in 1989; sold, renovated; the university in the upper floors, a restaurant on the ground floor using the square behind, «die ehemalige Zufahrt»; coordinates 47.992507 N, 7.848058 E',
    'English Wikipedia, «Breisach Gate»: coordinates (47.99245 N, 7.84790 E); «the only preserved edifice of the fortifications of Freiburg designed by Vauban in 1677 in the Baroque style»; called Porte Saint-Martin, «like the one in Paris, both built for Louis XIV»; otherwise the same history as the German article',
    'German Wikipedia, «Liste von historischen Objekten in der Freiburger Altstadt», no. 164: «Gartenstraße 2, Rempartstraße 2, 4», «Breisacher Tor, dann Schule, heute Bürohaus», a Kulturdenkmal under § 12; coordinates 47.992607 N, 7.848263 E',
    'The plaque on the building (Wikimedia Commons, «Tafel am Breisacher Tor (Freiburg im Breisgau) 3533 jiw», joergens.mi, 2011, CC BY-SA 3.0): «Das Breisacher Tor erbaute Vauban im Jahre 1677 als Teil der bastionären Befestigung der Stadt Freiburg»',
    'City of Freiburg, damage map after the air raid of 27 November 1944 (1:10,000; the viewer’s «Nov 1944» plan): the west part of the outline in black (heavy damage to total loss, not habitable); the east part not clearly marked at this scale',
    'OpenStreetMap, way 96787531 (name=Breisacher Tor): the footprint, with its step of half a metre on Rempartstraße. No height, levels or roof',
    'Wikimedia Commons, «Rempartstraße 4 (Freiburg im Breisgau) jm61076» (joergens.mi, February 2018, CC BY-SA 3.0): the front on Rempartstraße — the block with its gable, round window, grey corner pilasters and three rusticated arches; the wing of four bays; the colours; every height of the model, read off it',
    'Wikimedia Commons, «Freiburg i. Br.- Ehemaliges Breisacher Tor mit Basler Versicherungsgesellschaft - LABW - Staatsarchiv Freiburg W 134 Nr. 074309b» (Willy Pragher, 22 July 1965, CC BY 4.0): the block from the corner — its own hipped roof, the gable, two arches on the side to Gartenstraße',
    'Wikimedia Commons, «Breisacher Tor in Freiburg» (Red Baron 2, March 2016, CC BY-SA 4.0): the old gateway at the back, a rusticated round arch with a keystone, now glazed',
  ],
  assumptions: [
    'every height: the eaves, the ground floor, the gable and the roofs (read off the front photo of 2018, scaled by the width of OSM’s outline); the pitch of the roofs',
    'where the projecting block ends inside the building: the outline is cut straight back from its step on the street',
    'the size and place of the windows, arches and shutters; the back and the east side, which the photos show only in part',
    'the colours',
    'the building as it is today at every year: before 1903 it still had its east wing, and before the later 19th century it had two storeys',
  ],
  card: {
    title: 'Breisacher Tor',
    years: '1677 · raised in the 19th century · restored 1950/51',
    text: [
      'The gate is the only building left of the Baroque fortress built round Freiburg from 1677. A plaque on it says Vauban built it in that year; the German Wikipedia says Vauban built the fortification, the English one that he designed it. When the French razed the fortress in 1745, this was the only one of its four gates left standing, then called the Porte Saint-Martin. It later took its name from the road south, towards Breisach and Basel. In 1770 Marie Antoinette passed through it into the town on her bridal journey to the French court.',
      'It was first built with two storeys. In the second half of the 19th century a third was added, and the slightly projecting middle part got its triangular gable. The building became a school. In 1903 its east wing was pulled down for the new Gartenstraße: its plan is marked in the paving, and the middle part with the gable now stands at the end. Heavily damaged in the Second World War — the city’s damage map marks part of it black — it was restored in 1950/51 in its late-19th-century form.',
      'It then held offices of an insurance company and, until 2007, of the city. Today the university uses the upper floors and a restaurant the ground floor and the square behind, the old way in. The sources place it a little differently: the English Wikipedia’s coordinates fall on it, the German one’s 16 metres away and the list of historic buildings’ 34 metres away.',
      'The footprint is OpenStreetMap’s. No source gives a height: the heights, the roofs, the windows and the arches are read off photographs. It is drawn as it is today at every year of the timeline.',
    ],
  },
};

// Read off the front photo of 2018 (ASSUMED), in metres; colours by eye
const H = { ground: 4.2, wingEaves: 11.7, blockEaves: 12.2, gableTop: 15.1, wingRoof: 4.0, blockRoof: 5.0 };
const YELLOW = '#e8c664', GREY = '#8d8b83', SHUTTER = '#b5b0a2', TRIM = '#dcd7cb', TILE = '#8f4b39', OPENING = 'OPENING';

/** the part of a ring on one side of a line: keep the points with f(p) >= 0 (Sutherland–Hodgman, one edge) */
function clip(ring, f) {
  const out = [];
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i], q = ring[(i + 1) % ring.length], fp = f(p), fq = f(q);
    if (fp >= 0) out.push(p);
    if ((fp >= 0) !== (fq >= 0)) { const t = fp / (fp - fq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
  }
  return out;
}

export function build(kit, parts) {
  const ring = parts.find((b) => b.id === PLACE.osm)?.rings[0];
  if (!ring) throw new Error('Breisacher Tor: OSM outline missing from city.json');

  // 1. the street front: the short step (under 1 m) between two long, nearly parallel edges
  const n = ring.length, edge = (i) => [ring[i], ring[(i + 1) % n]];
  const len = ([p, q]) => Math.hypot(q[0] - p[0], q[1] - p[1]), dir = ([p, q]) => { const l = len([p, q]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; };
  let step = -1;
  for (let i = 0; i < n; i++) {
    const a = edge((i + n - 1) % n), b = edge((i + 1) % n), da = dir(a), db = dir(b);
    if (len(edge(i)) < 1 && len(a) > 10 && len(b) > 10 && da[0] * db[0] + da[1] * db[1] > 0.99) { step = i; break; }
  }
  if (step < 0) throw new Error('Breisacher Tor: the step on the street front is not in the outline any more');
  const before = edge((step + n - 1) % n), after = edge((step + 1) % n), u0 = dir(before);
  const v0 = [-u0[1], u0[0]]; // (to the right of the front's direction)
  const c = ring.reduce((s, p) => [s[0] + p[0] / n, s[1] + p[1] / n], [0, 0]);
  const outward = (v0[0] * (before[0][0] - c[0]) + v0[1] * (before[0][1] - c[1])) < 0 ? -1 : 1; // (is +v outward?)
  // the block is the side that stands out towards the street
  const off = (e) => outward * (v0[0] * e[0][0] + v0[1] * e[0][1]);
  const blockEdge = off(after) > off(before) ? after : before;
  const o = blockEdge === after ? after[0] : before[1]; // (the corner where the block's front starts)
  const u = blockEdge === after ? u0 : [-u0[0], -u0[1]]; // (along the front, from the wing to the block)
  const blockRing = clip(ring, (p) => (p[0] - o[0]) * u[0] + (p[1] - o[1]) * u[1]);
  const wingRing = clip(ring, (p) => -((p[0] - o[0]) * u[0] + (p[1] - o[1]) * u[1]));

  // 2. the two volumes, each with its hipped roof
  const solid = (id, rings, eaves, roof) => ({ id: `${PLACE.osm}-${id}`, rings: [rings], height: eaves + roof, roofShape: 'hipped', roofHeight: roof, colour: YELLOW, roofColour: TILE });
  kit.osm([solid('wing', wingRing, H.wingEaves, H.wingRoof), solid('block', blockRing, H.blockEaves, H.blockRoof)], { walls: KIND.PLAIN });

  // 3. the walls the openings go on, as OSM's outline has them: a frame on each, x along the wall from its first
  //    corner, its outside towards −z or +z (whichever side the building is not on)
  const wallOf = ([a, b]) => {
    const d = dir([a, b]), L = len([a, b]);
    const F = kit.frame({ x: a[0], z: a[1], angle: Math.atan2(-d[1], d[0]), kind: KIND.PLAIN });
    const side = (c[0] - a[0]) * -d[1] + (c[1] - a[1]) * d[0] > 0 ? -1 : 1; // (−1: the outside is −z)
    const at = (out) => side * out, facing = side < 0 ? Math.PI / 2 : -Math.PI / 2;
    const flip = (g) => (side < 0 ? g.rotateY(Math.PI) : g); // (a flat shape faces +z: turned when the outside is −z)
    // where on this wall a point lies that is `pu` metres along the street front from the step (see `along`)
    const xOf = (pu) => (pu - along(a)) / (d[0] * u[0] + d[1] * u[1]);
    return {
      F, L, side, at, xOf,
      panel: (w, h, x, y, colour, out = 0.04) => F.panel(w, h, x, y, at(out), facing, colour),
      arch: (w, x, crown, out = 0.08) => {
        const s = new THREE.Shape(), r = w / 2, spring = crown - r;
        s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, spring); s.absarc(0, spring, r, 0, Math.PI, false); s.lineTo(-r, 0);
        F.put(flip(new THREE.ShapeGeometry(s, 8)).translate(x, 0, at(out)), OPENING);
      },
      window: (x, sill, w, h, out = 0.04) => {
        F.panel(w, h, x, sill, at(out), facing, OPENING);
        for (const k of [-1, 1]) F.panel(0.6, h, x + k * (w / 2 + 0.32), sill, at(out), facing, SHUTTER);
      },
      disc: (r, x, y, out, colour) => F.put(flip(new THREE.CircleGeometry(r, 20)).translate(x, y, at(out)), colour),
    };
  };
  const along = (p) => (p[0] - o[0]) * u[0] + (p[1] - o[1]) * u[1]; // (metres along the street front from the step)
  const blockFront = wallOf(blockEdge === after ? after : [before[1], before[0]]);
  const wingFront = wallOf(blockEdge === after ? [before[1], before[0]] : after);
  const edges = ring.map((p, i) => edge(i));
  const backEdge = edges.reduce((x, y) => (len(y) > len(x) ? y : x)), back = wallOf(backEdge); // (the long side on the square behind)
  const WF = blockFront.L, WB = Math.max(along(backEdge[0]), along(backEdge[1])); // (the block's front, and how far its back runs)
  // the block's east side, on Gartenstraße: its long walls across the street front, at the block's end
  const east = edges.filter((e) => len(e) > 5 && Math.abs(dir(e)[0] * u[0] + dir(e)[1] * u[1]) < 0.3 && Math.min(along(e[0]), along(e[1])) > WF - 3).map(wallOf);

  // the grey ground floor of the block and the cornice of each part, on the outline itself (world metres)
  const world = kit.frame({ x: 0, z: 0, angle: 0, kind: KIND.PLAIN });
  const grown = (pts, dd) => { const m = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]); return pts.map(([x, z]) => { const l = Math.hypot(x - m[0], z - m[1]) || 1; return [x + ((x - m[0]) / l) * dd, z + ((z - m[1]) / l) * dd]; }); };
  world.prism(grown(blockRing, 0.06), 0, H.ground, GREY);
  world.prism(grown(blockRing, 0.18), H.blockEaves - 0.3, H.blockEaves, TRIM);
  world.prism(grown(wingRing, 0.15), H.wingEaves - 0.25, H.wingEaves, TRIM);

  // 4. the block's front: grey corner pilasters, the triangular gable with its round window, three arches (the old
  //    gateway in the middle) and two floors of three windows
  const BF = blockFront;
  for (const x of [0.5, WF - 0.5]) BF.F.box(1.0, H.blockEaves - 0.3 - H.ground, 0.16, x, H.ground, BF.at(0.06), GREY);
  const gable = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(WF, 0), new THREE.Vector2(WF / 2, H.gableTop - H.blockEaves)]);
  BF.F.put(new THREE.ExtrudeGeometry(gable, { depth: 0.5, bevelEnabled: false }).translate(0, H.blockEaves, BF.side < 0 ? -0.12 : -0.38), YELLOW);
  BF.disc(0.68, WF / 2, 13.2, 0.14, TRIM);
  BF.disc(0.45, WF / 2, 13.2, 0.16, OPENING);
  [[2.6, 1.9, 3.1], [WF / 2, 2.5, 3.3], [WF - 2.6, 2.0, 3.1]].forEach(([x, w, crown]) => BF.arch(w, x, crown));
  for (const sill of [5.4, 9.0]) for (const x of [2.6, WF / 2, WF - 2.6]) BF.window(x, sill, 1.15, 2.1);

  // 5. the block's east side: on each of its two long walls an arch and two windows above it (the photo of 1965)
  for (const E of east) { E.arch(2.0, E.L / 2, 3.1); for (const sill of [5.4, 9.0]) E.window(E.L / 2, sill, 1.15, 2.1); }

  // 6. the back, on the square: behind the block the ground floor is plastered like the rest and only the old gateway
  //    has its grey rusticated frame (the photo of 2016); windows above, in line with the front's (ASSUMED). (These
  //    stand a little further out, clear of the grey ground floor's edge.)
  back.panel(WB - 0.3, H.ground, back.xOf(WB / 2), 0, YELLOW, 0.1);
  back.panel(4.6, 4.0, back.xOf(WF / 2), 0, GREY, 0.12);
  back.arch(2.6, back.xOf(WF / 2), 3.4, 0.14);
  for (const sill of [5.4, 9.0]) for (const x of [2.6, WF / 2, WF - 2.6]) back.window(back.xOf(x), sill, 1.15, 2.1);

  // 7. the wing: four bays on the street, three windows and a door on the ground floor (the photo of 2018, read from
  //    the block outwards); the same bays at the back (ASSUMED)
  const bays = [1.9, 5.3, 8.8, 12.2].map((t) => (t / 14.2) * wingFront.L);
  for (const x of bays) for (const sill of [1.1, 5.3, 8.8]) {
    if (x === bays[3] && sill === 1.1) wingFront.panel(1.2, 2.3, x, 0, OPENING); // (the door, at the wing's far end)
    else wingFront.window(x, sill, 1.3, 1.9);
  }
  for (const x of bays) for (const sill of [1.1, 5.3, 8.8]) back.window(back.xOf(-x), sill, 1.3, 1.9);

  return { anchor: [blockRing.reduce((t, p) => t + p[0], 0) / blockRing.length, blockRing.reduce((t, p) => t + p[1], 0) / blockRing.length], top: H.blockEaves + H.blockRoof };
}
