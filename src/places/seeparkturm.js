// The Seeparkturm, the wooden lookout tower on a small mound on the north shore of the lake in the Seepark
// (Betzenhausen): built for the state garden show of 1986, burnt down in 2003 and rebuilt to the same look in 2004.
//
// Where it stands: OpenStreetMap's outline (way 448752090, building=tower, height=15, no building:parts) is a
// near-circle about 11.2 m across. The model stands on its middle. The German Wikipedia's infobox gives 48.01131 N,
// 7.82027 E, which falls inside that outline, about 1.5 m from its middle.
//
// How it is made (all of it by hand, read off three photos on Wikimedia Commons: «Seeparkturm vom Forsthaus», Andreas
// Schwarzkopf, 2013; «Seeparkturm (Freiburg) 1» and «… 2», Joergens.mi, 2009):
//   - The foot: the way up winds inwards like a snail shell between walls of upright boards. From outside it shows as
//     three stepped tiers, each wall top rising along the way. It is drawn as one spiral wall of two and a half turns,
//     with the ramp between its turns.
//   - The shaft: above the foot the stair goes on round a thin boarded core, inside a ring of timber posts, with a
//     boarded parapet that winds up with it.
//   - The platform: a many-sided deck standing out beyond the posts, on struts, with a railing of wooden posts and
//     steel bars; over its middle a low many-sided roof with a metal skin, on the same posts.
//   - Which way it winds and where the way in is: the photos show every wall top rising to the right, so the way
//     climbs anticlockwise seen from above. OpenStreetMap maps the path up the mound winding the same way, and steps
//     (ways tagged highway=steps) reaching the outline on its south-south-west side: the way in is put there.
//
// The height: 15 m (German Wikipedia, OSM), taken to the tip of the roof. The platform: «~ 12» m in Wikipedia's
// infobox, and that is where it is drawn; the Badische Zeitung of 22 October 2003 speaks of «der Aussichtsplattform in
// 15 Metern Höhe». The card says so. The 106 steps (Wikipedia, OSM) are not drawn one by one: the way up is a ramp.
//
// ASSUMED (read off the photos by eye, no source gives them): every width — the foot about 10 m across at the way in
// (OSM's outline is 11.2 m; the photos, scaled by the 15 m, suggest 8 to 9.5 m), the shaft 3.2 m, the deck 5.7 m, the
// roof 4.4 m; the height of each wall and of the roof; that the foot makes two and a half turns and the shaft a little
// over three; eight posts, eight sides to the deck and the roof; the parapets' height; the struts; the colours; that
// the 15 m are measured to the tip of the roof. The steel fence round the foot is left out. The mound is not in the
// viewer's terrain, which slopes a little under the tower: the walls are carried on below the ground so that nothing
// hangs in the air, and the first metre of the ramp is drawn level so that the grass does not cover it.

import * as THREE from 'three';
import { KIND } from '../kit.js';

const HEIGHT = 15; // de.wikipedia: «ein 15 Meter hoher Aussichtsturm in Holzbauweise»; OSM height=15
const DECK = 12; // de.wikipedia, infobox: height of the viewing platform «~ 12»

export const PLACE = {
  key: 'seeparkturm',
  name: 'Seeparkturm',
  localName: 'Seepark Tower',
  kind: 'building',
  built: { from: 1986, rebuilt: 2004 }, // de.wikipedia and the Bürgerforum Flückiger See: built 1986, burnt 14 June 2003, reopened 29 June 2004
  since: 1986, // de.wikipedia: «Er wurde 1986 anlässlich der Landesgartenschau … errichtet»; the Bürgerforum's notice says the same
  coordinates: [48.01131, 7.82027], // de.wikipedia «Seeparkturm», infobox; inside OpenStreetMap's outline, about 1.5 m from its middle
  osm: 'w448752090',
  checks: { height: HEIGHT },
  sources: [
    'German Wikipedia, «Seeparkturm» (revision of 29 November 2025): coordinates (48.01131 N, 7.82027 E); «ein 15 Meter hoher Aussichtsturm in Holzbauweise im Seepark»; built in 1986 for the Landesgartenschau «auf einer kleinen Erhebung am Nordufer des Sees» to plans by the architects Heinz Hilmer and Christoph Sattler (it cites Kurzbach and Schark, «Freiburg zu Fuß», 2018, p. 136), for 100,000 DM; burnt down by arson on 14 June 2003; rebuilt on the old ring foundation by the architect Richard Kramer and the carpenters Gampp of Schluchsee, for 200,000 euros paid by the fire insurer, reopened on 29 June 2004; closed from January 2011 for more than half a year to replace rotten timbers; closed again in February 2017 (railing screws removed) and September 2017 (rot in the middle platform), open again since April 2018; the infobox: platform at «~ 12» m, 106 steps; since 2019 a 33-metre copy in Suwon, South Korea, the Gwanggyo Lake Park Observatory',
    'Bürgerforum Flückiger See (flueckigersee.de), «Offizielle Wiedereröffnung des Seeparkturms» (2004): opened on 29 June by Baubürgermeister Matthias Schmelas; 200,000 euros, paid by the Badischer Gemeinde-Versicherungs-Verband; built in 1986 for the Landesgartenschau for about 100,000 DM; burnt in the night to 14 June 2003; pulled down at the end of June 2003 «bis auf das Ringfundament»; the architect Richard Kramer had only old structural drawings «für den 15 Meter hohen Turm» and redrew it from old photos and talks with the carpenter of the time; built by the firm Gampp of Schluchsee',
    'Bürgerforum Flückiger See (flueckigersee.de), «Seepark-Turm entsteht wieder», reprinted from the Badische Zeitung of 22 October 2003: to be rebuilt true to the original, as the insurer required; «Die Kosten werden rund 250 000 Euro betragen»; «den Blick von der Aussichtsplattform in 15 Metern Höhe»; first built in 1986 on the grounds of the Landesgartenschau',
    'OpenStreetMap, way 448752090 (name=Seeparkturm, building=tower, tower:type=observation, height=15, material=wood, step_count=106, ele=256): where the model stands; the footway that winds up the mound and the steps that reach the outline from the south-south-west: which way the tower winds and where the way in is',
    'Wikimedia Commons, «Seeparkturm vom Forsthaus» (Andreas Schwarzkopf, June 2013, CC BY-SA 3.0): the whole tower on its mound — the boarded foot winding inwards, the shaft with its posts and winding parapet, the deck and the roof — and the proportions of the model',
    'Wikimedia Commons, «Seeparkturm (Freiburg) 1» (Joergens.mi, May 2009, CC BY-SA 3.0): the three tiers of the foot, the posts, the struts under the deck, the railing',
    'Wikimedia Commons, «Seeparkturm (Freiburg) 2» (Joergens.mi, May 2009, CC BY-SA 3.0): on the platform — the timber roof on its posts, the steel railing, the stair arriving beside a boarded parapet',
  ],
  assumptions: [
    'every width: the foot about 10 metres across at the way in (OpenStreetMap’s outline is 11.2 metres; the photos suggest 8 to 9.5), the shaft 3.2 metres, the deck 5.7 metres, the roof 4.4 metres',
    'the height of each wall of the foot, of the parapets and of the roof; that the 15 metres are measured to the tip of the roof',
    'how many turns the way makes: two and a half in the foot and a little over three in the shaft',
    'eight posts, and eight sides to the deck and to the roof; the struts under the deck',
    'the way up is drawn as a ramp: the 106 steps are not drawn one by one',
    'the way in on the south-south-west side, where OpenStreetMap’s steps reach the outline; the steel fence round the foot is left out',
    'the colours of the weathered boards, the timber and the roof’s metal',
    'the ground: the mound is not in the viewer’s terrain, so the walls are carried on below the ground and the first metre of the ramp is drawn level',
  ],
  card: {
    title: 'Seeparkturm',
    years: '1986 · rebuilt 2004',
    text: [
      'A wooden lookout tower on a small mound on the north shore of the lake in the Seepark. It was built in 1986 for the state garden show, the Landesgartenschau, to plans by the architects Heinz Hilmer and Christoph Sattler, and cost about 100,000 Deutsche Mark. The way up winds inwards between boarded walls, like a snail shell, then climbs a slender shaft to a roofed platform. There are 106 steps.',
      'In the night to 14 June 2003 the tower was set on fire and burnt down; the arsonist was caught the same night. What was left was pulled down to the ring foundation. The architect Richard Kramer had only old structural drawings — the builder’s plans had been thrown away half a year before the fire — and redrew the tower from old photos and from talks with the carpenter who had built it. The carpenters Gampp of Schluchsee put it up again, the city’s fire insurer paid, and it reopened on 29 June 2004. That is the tower shown here.',
      'Rot has closed it more than once: for over half a year from January 2011, and again from September 2017 to April 2018. Since 2019 a copy 33 metres tall, the Gwanggyo Lake Park Observatory, stands by a lake in Suwon in South Korea, Freiburg’s partner city.',
      'The sources do not agree on everything. The German Wikipedia gives a tower 15 metres tall with its platform at about 12 metres; a report in the Badische Zeitung of October 2003 speaks of the platform «in 15 Metern Höhe». The model is 15 metres to the tip of its roof, with the platform at 12. The same report expected the rebuilding to cost about 250,000 euros; the notice of the reopening and Wikipedia say 200,000.',
      'Only the position, the height and the years come from sources. The widths, the walls, the number of turns and of posts and the roof are read off photos by eye: their sizes are guesses. The steps are drawn as a ramp, and the mound the tower stands on is missing from the viewer’s ground.',
    ],
  },
};

// Everything below, except HEIGHT and DECK, is read off the photos by eye (ASSUMED), in metres.
const FOOT = { turns: 2.5, outer: 5.0, inner: 1.62, top: 4.7, wall: 1.5, below: 2.5 }; // the spiral wall: its radius at the way in and at its end, the ramp's height at its end, the wall above the ramp
const SHAFT = { r: 1.62, core: 0.45, pitch: 2.2, parapet: 1.0, posts: 8 };
const TOP = { deck: 2.85, thick: 0.25, rail: 1.1, eaves: 14.45, roof: 2.2 };
const ENTRANCE = Math.atan2(0.9, -0.45); // the way in: south-south-west (x east, z south)
const PER_TURN = 24, CLEAR = 0.95;
const BOARDS = '#a8a498', BOARDS_IN = '#959184', FLOOR = '#8b8678', TIMBER = '#b39e7c', TIMBER_DARK = '#8f7d62', METAL = '#8e979b', STEEL = '#c3c8ca';

export function build(kit, parts) {
  const ring = parts.find((b) => b.id === PLACE.osm)?.rings[0];
  if (!ring) throw new Error('Seeparkturm: OSM outline missing from city.json');
  const c = [ring.reduce((s, p) => s + p[0], 0) / ring.length, ring.reduce((s, p) => s + p[1], 0) / ring.length];
  const T = kit.frame({ x: c[0], z: c[1], angle: 0, kind: KIND.PLAIN }); // (x east, z south, as the world)
  const polar = (r, a, y) => [r * Math.cos(a), y, r * Math.sin(a)];

  // flat four-cornered pieces, gathered by colour; each faces `out` ([x, y, z], roughly). Boards seen from both sides
  // are drawn as two faces a little apart: one skin drawn twice in the same place shades itself in patches.
  const sheets = new Map();
  const quad = (a, b, cc, d, colour, out) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const flip = n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0;
    if (!sheets.has(colour)) sheets.set(colour, []);
    sheets.get(colour).push(...(flip ? [...a, ...cc, ...b, ...a, ...d, ...cc] : [...a, ...b, ...cc, ...a, ...cc, ...d]));
  };
  const UP = [0, 1, 0], DOWN = [0, -1, 0];

  // the way up: `t` counts turns from the way in. It climbs anticlockwise seen from above (north up).
  const angle = (t) => ENTRANCE - 2 * Math.PI * t;
  const footTurns = FOOT.turns, shaftTurns = (DECK - FOOT.top) / SHAFT.pitch, turns = footTurns + shaftTurns;
  const floorAt = (t) => (t <= footTurns ? (FOOT.top * t) / footTurns : FOOT.top + SHAFT.pitch * (t - footTurns));
  const wallR = (t) => FOOT.outer + ((FOOT.inner - FOOT.outer) * Math.min(t, footTurns)) / footTurns;

  // 1. the foot: one spiral wall of upright boards (outside, inside and its top), and the ramp between its turns
  const THICK = 0.14, nFoot = Math.round(footTurns * PER_TURN);
  for (let i = 0; i < nFoot; i++) {
    const t0 = i / PER_TURN, t1 = (i + 1) / PER_TURN, a0 = angle(t0), a1 = angle(t1);
    const r0 = wallR(t0), r1 = wallR(t1), y0 = floorAt(t0) + FOOT.wall, y1 = floorAt(t1) + FOOT.wall;
    quad(polar(r0, a0, -FOOT.below), polar(r1, a1, -FOOT.below), polar(r1, a1, y1), polar(r0, a0, y0), BOARDS, polar(1, a0, 0));
    quad(polar(r0 - THICK, a0, -FOOT.below), polar(r1 - THICK, a1, -FOOT.below), polar(r1 - THICK, a1, y1), polar(r0 - THICK, a0, y0), BOARDS_IN, polar(-1, a0, 0));
    quad(polar(r0, a0, y0), polar(r1, a1, y1), polar(r1 - THICK, a1, y1), polar(r0 - THICK, a0, y0), BOARDS_IN, UP);
    // the ramp, from this wall in to the next turn of it (or to the core)
    const in0 = Math.max(wallR(t0 + 1), SHAFT.core), in1 = Math.max(wallR(t1 + 1), SHAFT.core);
    const lim = (t, r) => (t + 1 > footTurns ? SHAFT.core : r);
    // (the viewer’s ground slopes a little here and reaches up to 0.9 m above the model’s foot: the ramp is not drawn lower, or grass would cover it)
    const f0 = Math.max(floorAt(t0), CLEAR), f1 = Math.max(floorAt(t1), CLEAR);
    quad(polar(r0 - THICK, a0, f0), polar(r1 - THICK, a1, f1), polar(lim(t1, in1), a1, f1), polar(lim(t0, in0), a0, f0), FLOOR, UP);
  }
  // (the end of the wall at the way in, and where it meets the shaft)
  quad(polar(FOOT.outer, angle(0), -FOOT.below), polar(FOOT.outer - THICK, angle(0), -FOOT.below), polar(FOOT.outer - THICK, angle(0), FOOT.wall), polar(FOOT.outer, angle(0), FOOT.wall), BOARDS_IN, polar(1, angle(0) + Math.PI / 2, 0));

  // 2. the shaft: the stair round the core, with its boarded parapet winding up between the posts
  const nShaft = Math.ceil(shaftTurns * PER_TURN);
  for (let i = 0; i < nShaft; i++) {
    const t0 = footTurns + (i * shaftTurns) / nShaft, t1 = footTurns + ((i + 1) * shaftTurns) / nShaft, a0 = angle(t0), a1 = angle(t1);
    const y0 = floorAt(t0), y1 = floorAt(t1), r = SHAFT.r - 0.06;
    quad(polar(SHAFT.core, a0, y0), polar(SHAFT.core, a1, y1), polar(r, a1, y1), polar(r, a0, y0), FLOOR, UP);
    quad(polar(SHAFT.core, a0, y0 - 0.2), polar(SHAFT.core, a1, y1 - 0.2), polar(r, a1, y1 - 0.2), polar(r, a0, y0 - 0.2), TIMBER_DARK, DOWN);
    for (const [rr, side, colour] of [[r, 1, BOARDS], [r - 0.08, -1, BOARDS_IN]]) {
      quad(polar(rr, a0, y0 - 0.2), polar(rr, a1, y1 - 0.2), polar(rr, a1, Math.min(y1 + SHAFT.parapet, DECK)), polar(rr, a0, Math.min(y0 + SHAFT.parapet, DECK)), colour, polar(side, a0, 0));
    }
  }
  for (const [colour, p] of sheets) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    T.put(g, colour);
  }
  T.cylinder(SHAFT.core, DECK + FOOT.below, 0, -FOOT.below, 0, BOARDS_IN, 8);
  const postAngle = (i) => (2 * Math.PI * (i + 0.5)) / SHAFT.posts;
  for (let i = 0; i < SHAFT.posts; i++) {
    const a = postAngle(i);
    T.beam(polar(SHAFT.r, a, FOOT.top - 1), polar(SHAFT.r, a, TOP.eaves), 0.22, TIMBER);
  }

  // 3. the platform: the deck on its beams and struts, the railing, and the roof on the posts
  const under = DECK - TOP.thick, turn = Math.PI / SHAFT.posts; // (the deck's corners over the posts)
  T.cylinder(TOP.deck, TOP.thick, 0, under, 0, TIMBER, SHAFT.posts, TOP.deck, turn - Math.PI / 2);
  for (let i = 0; i < SHAFT.posts; i++) {
    const a = postAngle(i), b = postAngle(i + 1);
    T.beam(polar(SHAFT.core, a, under - 0.1), polar(TOP.deck - 0.1, a, under - 0.1), 0.2, TIMBER_DARK);
    T.beam(polar(SHAFT.r, a, under - 1.3), polar(TOP.deck - 0.25, a, under - 0.15), 0.14, TIMBER_DARK);
    // the railing: a wooden post at each corner, a hand rail, steel bars between
    const p = polar(TOP.deck - 0.1, a, DECK), q = polar(TOP.deck - 0.1, b, DECK);
    T.beam(p, [p[0], DECK + TOP.rail, p[2]], 0.13, TIMBER);
    T.beam([p[0], DECK + TOP.rail, p[2]], [q[0], DECK + TOP.rail, q[2]], 0.1, TIMBER_DARK);
    for (let k = 1; k <= 5; k++) {
      const f = k / 6, x = p[0] + (q[0] - p[0]) * f, z = p[2] + (q[2] - p[2]) * f;
      T.beam([x, DECK, z], [x, DECK + TOP.rail, z], 0.035, STEEL);
    }
    // the roof's ring beam, from post to post
    T.beam(polar(SHAFT.r, a, TOP.eaves - 0.1), polar(SHAFT.r, b, TOP.eaves - 0.1), 0.18, TIMBER_DARK);
  }
  T.cylinder(TOP.roof, 0.1, 0, TOP.eaves, 0, METAL, SHAFT.posts, TOP.roof, turn - Math.PI / 2);
  T.pyramid(TOP.roof, HEIGHT - TOP.eaves - 0.1, 0, TOP.eaves + 0.1, 0, METAL, SHAFT.posts, turn - Math.PI / 2);

  return { anchor: c, top: HEIGHT };
}
