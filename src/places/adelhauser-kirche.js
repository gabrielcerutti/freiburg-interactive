// The Adelhauser Kirche: the church of the Dominican nuns' convent of Adelhausen, built from 1687 under French rule
// and consecrated in 1699, the south wing of the convent's square of buildings, its front on the Adelhauser
// Klosterplatz.
//
// How it is made:
//   - The footprint is OpenStreetMap's outline (way 217363725) as it is: a long block turned some 23° from east–west,
//     the middle of its west front standing a little forward, its east end (about 11 m) a little wider to the south.
//   - After the German Wikipedia: a hall church whose «Satteldach über einem hohlkehligen Gesims, das auf die
//     Westfassade umbiegt» sits on pilasters; «Auf dem Chordach reitet ein Zwiebeltürmchen»; on the south side
//     «segmentbogigen, durch Rahmen hervorgehobenen Fenstern», «Die sechs Südfenster»; in the west front «Statuennischen
//     mit Holzskulpturen des Engels der Verkündigung links und Marias rechts», the door «mit vergittertem Oberlicht und
//     Dreiecksdach», over it a window of the gallery, and «Der Dreiecksgiebel darüber ist fast ungeschmückt»; the whole
//     outside «ursprünglich weiß, heute rot».
//   - After the photos (listed in `sources`): the red plaster, the darker red sandstone of the door's frame and of the
//     plinth, the round-headed window over the door, a small square window in the gable, the brown tiles, the green
//     onion turret.
//
// ASSUMED: every height (no source gives one; read off the photo of the front taken head-on, its width taken as the
// outline's 14 m: the cornice at 12 m, the top of the gable at 18.7 m, the door 2 m wide and 4.4 m high, the window from
// 6.9 to 10.6 m); the turret's size and shape (the one photo that shows it is from far below) and where on the choir
// roof it stands; that the roof ends in a gable at the east too, like the west; the south windows' sizes and their
// even spacing (four on the nave, two on the wider east end); the outside red at every year (it was white at first,
// and no source read says when it was painted); the shades. Not drawn: the pilasters along the walls, the statues
// themselves, the walled-up doors on the choir's east wall, the convent buildings around it.

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'adelhauser-kirche',
  name: 'Adelhauser Kirche',
  localName: 'Adelhauser Kirche Mariä Verkündigung und St. Katharina',
  kind: 'church',
  built: { from: 1687, consecrated: 1699 }, // de: «als ab 1687 der bestehende Klosterkomplex errichtet wurde»; «Am 13. Mai 1699 … konsekriert»
  coordinates: [47.992824, 7.851419], // Wikidata Q354626, coordinate location (P625)
  osm: 'w217363725',
  war: { state: 'spared', rebuilt: null, source: 'German Wikipedia, «Adelhauser Kirche Mariä Verkündigung und St. Katharina»: the church «den Zweiten Weltkrieg ohne nennenswerten Schaden überstanden hat». (The viewer’s own reading of the city’s damage map of 27 November 1944 likewise does not count its outline among the buildings destroyed.)' },
  sources: [
    'German Wikipedia, «Adelhauser Kirche Mariä Verkündigung und St. Katharina» (revision 262814255): «ursprünglich die Kirche des Dominikanerinnenklosters Adelhausen», today a branch church of the Minster parish; «Freiburg war französisch, als ab 1687 der bestehende Klosterkomplex errichtet wurde»; «Leitender Architekt war der französische Festungsbaumeister Jean La Douze»; in 1693 the vault partly collapsed and the mason Jacob Martin was killed; «Am 13. Mai 1699 … wurden die Kirche und drei – wohl provisorische – Altäre … konsekriert»; its architecture «folgt vereinfachend» the Jesuit church begun in 1683, today’s Universitätskirche; «Die Kirche liegt im Südtrakt des Klostergevierts»; «Die Westfassade, wie das gesamte Äußere ursprünglich weiß, heute rot, sieht auf den Adelhauser Klosterplatz»; the niches with the angel of the Annunciation and Mary; the door «mit vergittertem Oberlicht und Dreiecksdach», a window of the nuns’ and organ gallery over it, the gable «fast ungeschmückt»; Tuscan pilasters on the long walls, the south one with «segmentbogigen, durch Rahmen hervorgehobenen Fenstern»; «ein Satteldach über einem hohlkehligen Gesims»; «Auf dem Chordach reitet ein Zwiebeltürmchen» with two historic bronze bells; «Die sechs Südfenster»; the choir «stark eingezogen»; restored 1929–1931 and 2012–2013; it «den Zweiten Weltkrieg ohne nennenswerten Schaden überstanden hat»',
    'Wikidata, Q354626: coordinates 47.992824 N, 7.851419 E',
    'Wikimedia Commons, «Adelhauser Kirche (Freiburg) 3985» (joergens.mi, January 2011, CC BY-SA 3.0): the west front head-on — the proportions read off it',
    'Wikimedia Commons, «Adelhauser Kirche in Freiburg» (Andreas Schwarzkopf, March 2013, CC BY-SA 4.0): the west front from the south-west, the convent building beside it',
    'Wikimedia Commons, «Adelhauser Straße mit Konventsgebäude des früheren Klosters Adelhausen» (Andreas Schwarzkopf, October 2013, CC BY-SA 4.0): the onion turret of copper over the roofs',
    'OpenStreetMap, way 217363725 (building=church, name=Adelhauser Kirche): the footprint',
  ],
  assumptions: [
    'every height: no source gives one, so they are read off a photo of the front taken head-on, its width taken as the outline’s 14 m — the cornice at 12 m, the top of the gable at 18.7 m, the door 2 m wide and 4.4 m high, the window over it from 6.9 to 10.6 m',
    'the onion turret: its size, its shape and its place on the choir roof (the one photo that shows it is taken from far below)',
    'the east end: a plain gable like the west one; the wider east part of the outline under the same roof',
    'the six south windows: their size, and their spacing, four along the nave and two on the east end',
    'the colour: red at every year of the timeline, though the source says the church was white at first, and none read says when it was painted red',
    'the shades of the plaster, the sandstone, the tiles and the copper; left out: the pilasters along the walls, the statues, the walled-up doors of the choir, the convent buildings around the church',
  ],
  card: {
    title: 'Adelhauser Kirche',
    years: '1687 – 1699',
    text: [
      'The church of the Dominican nuns of Adelhausen. Their convent had stood outside the walls; when it was built anew here, from 1687, Freiburg belonged to France, and the work was led by the French fortress builder Jean La Douze, with soldiers helping. In 1693 part of the vault fell in and killed the master mason. The church was consecrated on 13 May 1699.',
      'It is the south wing of the convent’s square of buildings, its front on the small Adelhauser Klosterplatz with its fountain. Its plan follows, more simply, the Jesuit church begun in 1683, today the Universitätskirche: one hall under a steep roof, with a narrower choir and a small onion turret on the choir roof holding two old bells. The front was white at first; today the whole church is red.',
      'It came through the Second World War without much damage.',
      'The dates and the description come from the German Wikipedia. No source found gives a height: they are read off photos. The turret is drawn after a single distant photo, and the east end, which no photo shows, as a plain gable.',
    ],
  },
};

const EAVES = 12, RIDGE = 18.7, PLINTH_H = 1.0, CORNICE = 0.5;
const WALL = '#b8493a', PLINTH = '#94392e', STONE = '#9e4436', NICHE = '#7a2e25', ROOF = '#6b4536', COPPER = '#6f9c8a', DARK = '#3b3a36';
const OPENING = 'OPENING';

export function build(kit, parts) {
  const ring = parts.find((b) => b.id === PLACE.osm)?.rings[0];
  if (!ring) throw new Error('Adelhauser Kirche: OSM outline missing from city.json');
  const n = ring.length, len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

  // 1. the frame: x along the longest edge (the north wall), towards the east; z to its right, the south
  const longest = ring.map((p, i) => ({ i, l: len(p, ring[(i + 1) % n]) })).sort((a, b) => b.l - a.l)[0].i;
  const p0 = ring[longest], p1 = ring[(longest + 1) % n];
  let dir = [p1[0] - p0[0], p1[1] - p0[1]]; const dl = Math.hypot(...dir); dir = [dir[0] / dl, dir[1] / dl];
  if (dir[0] < 0) dir = [-dir[0], -dir[1]];
  const mid = ring.reduce((s, p) => [s[0] + p[0] / n, s[1] + p[1] / n], [0, 0]);
  const T = kit.frame({ x: mid[0], z: mid[1], angle: Math.atan2(-dir[1], dir[0]), kind: KIND.PLAIN });
  const loc = ([x, z]) => { const v = [x - mid[0], z - mid[1]]; return [v[0] * dir[0] + v[1] * dir[1], -v[0] * dir[1] + v[1] * dir[0]]; };
  const L = ring.map(loc);
  const edges = L.map((a, i) => { const b = L[(i + 1) % n], l = len(a, b); return { a, b, l, along: Math.abs(b[0] - a[0]) / l > 0.9, mx: (a[0] + b[0]) / 2, mz: (a[1] + b[1]) / 2 }; });
  const xs = L.map((p) => p[0]), xW = Math.min(...xs), xE = Math.max(...xs);
  const zN = Math.min(...L.map((p) => p[1]));
  // (the walls: the south ones are the long edges south of the middle — the nave's and the wider east end's —, the
  // west front's middle the longest edge across at the west, the east wall the longest across at the east)
  const south = edges.filter((e) => e.along && e.mz > 0).sort((a, b) => b.l - a.l);
  const nave = south[0], eastEnd = south.find((e) => e !== nave && e.mx > nave.mx);
  const zS = nave.mz, zc = (zN + zS) / 2;
  const across = edges.filter((e) => !e.along);
  const front = across.filter((e) => e.mx < 0).sort((a, b) => b.l - a.l)[0];
  const frontSides = across.filter((e) => e.mx < 0 && e !== front && e.l > 1.5);

  // a wall: shapes drawn on it, in (u along it, v up), facing out of the church
  const wall = (e) => {
    const d = [(e.b[0] - e.a[0]) / e.l, (e.b[1] - e.a[1]) / e.l];
    let o = [-d[1], d[0]]; if (o[0] * (e.mx - 0) + o[1] * (e.mz - zc) < 0) o = [-o[0], -o[1]];
    const theta = Math.atan2(o[0], o[1]);
    const shape = (pts, t, off, colour) => {
      const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([u, v]) => new THREE.Vector2(u, v)))).rotateY(theta);
      T.put(g.translate(e.a[0] + d[0] * t + o[0] * off, 0, e.a[1] + d[1] * t + o[1] * off), colour);
    };
    return { L: e.l, shape };
  };
  const rect = (w, y0, h) => [[-w / 2, y0], [w / 2, y0], [w / 2, y0 + h], [-w / 2, y0 + h]];
  const arch = (w, y0, spring, rise, N = 8) => { // (round when rise = w / 2, a segment when less)
    const hw = w / 2, pts = [[-hw, y0], [hw, y0], [hw, spring]];
    if (rise >= hw - 1e-6) for (let i = 1; i < N; i++) { const a = (Math.PI * i) / N; pts.push([hw * Math.cos(a), spring + hw * Math.sin(a)]); }
    else { const R = (hw * hw + rise * rise) / (2 * rise), c = spring + rise - R, a0 = Math.asin(hw / R);
      for (let i = 1; i < N; i++) { const a = a0 - (2 * a0 * i) / N; pts.push([R * Math.sin(a), c + R * Math.cos(a)]); } } // (from the right side over to the left)
    pts.push([-hw, spring]); return pts;
  };
  const tri = (w, y0, h) => [[-w / 2, y0], [w / 2, y0], [0, y0 + h]];
  const circle = (r, cy, N = 14) => Array.from({ length: N }, (_, i) => [r * Math.cos((2 * Math.PI * i) / N), cy + r * Math.sin((2 * Math.PI * i) / N)]);

  // 2. the walls: a sandstone plinth, the red plaster up to the cornice, the cornice round the main block
  T.prism(L, -1.5, PLINTH_H, PLINTH);
  T.prism(L, PLINTH_H, EAVES, WALL);
  T.box(xE - xW + 0.5, CORNICE, zS - zN + 0.5, (xW + xE) / 2, EAVES - CORNICE, zc, WALL);

  // 3. the roof: one gable roof from the west front to the east end, over the main block; the gables filled
  const s = (RIDGE - EAVES) / ((zS - zN) / 2), ov = 0.45, t = 0.25;
  const section = (pts, x0, x1, colour) => {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(-z, y))), { depth: x1 - x0, bevelEnabled: false });
    T.put(g.rotateY(Math.PI / 2).translate(x0, 0, 0), colour);
  };
  for (const [x0, x1] of [[xW, xW + 1.2], [xE - 0.5, xE]]) section([[zN, EAVES - 0.01], [zS, EAVES - 0.01], [zc, RIDGE - 0.05]], x0, x1, WALL);
  const yAt = (dz) => EAVES - ov * s + dz * s;
  section([[zN - ov, yAt(0)], [zc, RIDGE + 0.02], [zS + ov, yAt(0)], [zS + ov, yAt(0) - t], [zc, RIDGE + 0.02 - t * Math.sqrt(1 + s * s)], [zN - ov, yAt(0) - t]], xW - 0.2, xE + 0.3, ROOF);
  // (the east end's strip to the south, wider than the main block, under a flat cap of tiles below the eaves)
  if (eastEnd) T.box(Math.abs(eastEnd.b[0] - eastEnd.a[0]), 0.12, eastEnd.mz - zS + 0.2, eastEnd.mx, EAVES - 0.02, (zS + eastEnd.mz + 0.2) / 2, ROOF);

  // 4. the onion turret on the choir roof, towards the east end
  const tx = xE - 5.5, base = RIDGE - 1.0;
  const DRUM = 1.6; // (its eight-sided base: 0.6 m above the ridge)
  T.cylinder(0.85, DRUM, tx, base, zc, COPPER, 8, 0.85, Math.PI / 8);
  T.lathe([[0.95, 0], [1.05, 0.5], [0.95, 1.1], [0.55, 1.6], [0.2, 2.0], [0.12, 2.3], [0, 2.4]], base + DRUM, COPPER, 16, tx, zc);
  T.box(0.07, 1.0, 0.07, tx, base + DRUM + 2.4, zc, DARK);
  T.box(0.42, 0.07, 0.07, tx, base + DRUM + 3.1, zc, DARK);

  // 5. the west front: the door with its pediment, the gallery window over it, the two niches with their statues
  //    (drawn as dark hollows), the small window in the gable and the round opening near its top
  const F = wall(front), c = F.L / 2;
  F.shape(rect(2.6, 0.2, 4.6), c, 0.02, STONE); F.shape(rect(2.0, 0.25, 4.15), c, 0.04, OPENING);
  F.shape(tri(3.2, 4.8, 1.3), c, 0.03, STONE);
  F.shape(arch(2.2, 6.7, 9.6, 1.1), c, 0.02, STONE); F.shape(arch(1.8, 6.9, 9.7, 0.9), c, 0.04, OPENING);
  F.shape(rect(0.87, 13.2, 1.2), c, 0.04, OPENING);
  F.shape(circle(0.22, 17.2), c, 0.04, OPENING);
  for (const e of frontSides) { const W = wall(e); W.shape(arch(0.95, 3.5, 6.5, 0.47), W.L / 2, 0.03, NICHE); }

  // 6. the six south windows, in frames: four along the nave, two on the wider east end
  const windows = (e, count) => {
    const W = wall(e);
    for (let k = 0; k < count; k++) {
      const at = (W.L * (k + 0.5)) / count;
      W.shape(arch(2.0, 4.6, 9.4, 0.45), at, 0.02, STONE); W.shape(arch(1.6, 4.8, 9.4, 0.35), at, 0.04, OPENING);
    }
  };
  windows(nave, 4);
  if (eastEnd) windows(eastEnd, 2);

  return { anchor: T.toWorld(0, zc), top: base + DRUM + 3.4 };
}
