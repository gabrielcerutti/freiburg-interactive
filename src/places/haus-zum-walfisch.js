// The Haus zum Walfisch, Franziskanerstraße 3: the town house that Jakob Villinger, treasurer-general of Emperor
// Maximilian I, built in 1514–1516, where Erasmus of Rotterdam lived from 1529 to 1531; since 1911 the city's savings
// bank. Burnt out on 27 November 1944, all but its front; rebuilt in 1947–48.
//
// How it is made:
//   - The footprint is OpenStreetMap's outline (way 217363726): the house, eaves to the street, its front the outline's
//     longest straight run (18.7 m on the Franziskanerstraße), and at the back the many-sided stair tower.
//   - The heights are measured on an architect's elevation of the front with a scale in metres (Wikimedia Commons,
//     «Haus zum Walfisch (Freiburg) 02», drawn for the Städtische Sparkasse): the ground at 0, the floor bands at 5.5
//     and 9.3 m, the cornice at 12.1 m, the ridge at 22.6 m (the German Wikipedia: «Das etwa 22 Meter hohe traufständige
//     Hauptgebäude»), the tops of the gables at 24.5 m; three rows of windows in seven columns, the middle one the
//     oriel's, its middle 9.8 m from the west corner of a front 20.5 m wide — «etwas links von der Mitte». The stair
//     tower after the elevation of the back from the same set («… 01»): its cornice at 15.1 m, its copper dome to 20.3 m.
//   - After the German Wikipedia: «drei Vollgeschosse»; «Das Satteldach ist mit Biberschwanzziegeln gedeckt»; the gable
//     walls «als Staffelgiebel ausgebildet», removed in the 18th century and put back in 1909–11; «vier große und zwei
//     kleine Schleppgauben» on each side of the roof; the late-Gothic oriel «aus gelbem Pfaffenweiler Sandstein» over
//     the entrance, up to the second floor, where a balcony with a «reich durchbrochene Maßwerkbrüstung» closes it;
//     plinth and window frames of red sandstone; the walls white and green when the city bought the house in 1905, red
//     with white corner stones until 1946, red again after the rebuilding.
//
// ASSUMED: the width — the drawing's front is 20.5 m, OpenStreetMap's 18.7 m: the outline is kept, the drawing's
// heights and the places of its window columns (as shares of the front) are used; the windows' sizes, read off the
// drawing; that the windows were the same before 1909 (no source read shows them); the house white before 1909 at every
// year (the source gives white only for 1905); the plain gables before 1909 (the source says only that the stepped ones
// were taken down in the 18th century); the dormers from 1909 on only, all alike; the oriel as plain blocks of yellow
// stone with three windows, its tracery and carvings not drawn; the stair tower above the eaves as a six-sided shaft
// (the source calls it «rund» once and «sechseckig» once; the outline and the photo of the back show flat sides). No
// `checks`: the source's «etwa 22 Meter» is the house, and the gables stand higher.

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'haus-zum-walfisch',
  name: 'Haus zum Walfisch',
  localName: 'House of the Whale',
  kind: 'building',
  built: { from: 1514, finished: 1516, occupied: 1517 }, // de: the plaque «in den Jahren 1514 bis 1516»; «Erst 1517 konnte das … Haus zum Walfisch bezogen werden»
  coordinates: [47.9965, 7.8507778], // de.wikipedia «Haus zum Walfisch»: 47° 59′ 47,4″ N, 7° 51′ 2,8″ O
  osm: 'w217363726',
  war: { state: 'ruin', rebuilt: 1948, source: 'German Wikipedia, «Haus zum Walfisch»: it «brannte … beim britischen Bombenangriff Operation Tigerfish vom 27. November 1944 vollständig aus. Die kostbare Innenausstattung ging verloren, lediglich die Fassade blieb erhalten. Der Erker wurde durch eine schnelle Sicherung und Abstützung gerettet»; «Das Gebäude wurde von 1947 bis 1948 neu aufgebaut»' },
  sources: [
    'German Wikipedia, «Haus zum Walfisch» (as of 17 October 2026): Jakob Villinger von Schönenberg, Maximilian I’s treasurer-general, had a house here from 1506; the building permit of 1516; the plaque on the front, built «in den Jahren 1514 bis 1516»; «Erst 1517 konnte das … Haus zum Walfisch bezogen werden»; Erasmus of Rotterdam moved in at Christmas 1529, the house still «unvollendet», and left in 1531; owned by Colmar from 1536, then noble families; bought by the city in 1905, sold to the Städtische Sparkasse in 1909, which opened there on 9 October 1911; «drei Vollgeschosse»; «Das etwa 22 Meter hohe traufständige Hauptgebäude»; «Das Satteldach ist mit Biberschwanzziegeln gedeckt»; the gables «als Staffelgiebel ausgebildet», removed in the 18th century, restored in 1909–11; «vier große und zwei kleine Schleppgauben»; the oriel «aus gelbem Pfaffenweiler Sandstein», «etwas links von der Mitte», over the segmental-arched entrance, up to the second floor and its balcony with a «reich durchbrochene Maßwerkbrüstung»; plinth, portals and window frames of red sandstone; walls of «verputztem Bruchsteinmauerwerk», white and green in 1905, red with white corner stones until 1946, red after 1947; a stair tower at the back, called «rundem» and, further on, «sechseckige», with a copper cap; burnt out on 27 November 1944 but for the front, the oriel saved; rebuilt 1947–1948; coordinates 47° 59′ 47,4″ N, 7° 51′ 2,8″ O',
    'Wikimedia Commons, «Haus zum Walfisch (Freiburg) 02» (public domain): an elevation of the front on the Franziskanerstraße, from the drawings for the «Städtische Sparkasse zu Freiburg im Breisgau» (its title), with a scale in metres and two signatures — the heights, the rows and columns of windows and the oriel’s place measured on it',
    'Wikimedia Commons, «Haus zum Walfisch (Freiburg) 01» (public domain): the elevation of the back on the Gauchstraße from the same set — the stair tower and its dome measured on it',
    'Wikimedia Commons, «Haus zum Walfisch Franziskanerstraße 3 Freiburg 07» (Giftzwerg 88, September 2023, CC BY-SA 4.0): the front today — the stepped gables, the dormers, the red walls with lighter corner stones, the windows in their frames, the oriel',
    'Wikimedia Commons, «Haus zum Walfisch 2» (Joergens.mi, 2009, CC BY-SA 3.0): the back from above — the stair tower with its copper dome, the dormers at the back',
    'Wikimedia Commons, «Freiburg Bauten b 054» (public domain): the oriel and the entrance in the book «Freiburg im Breisgau. Die Stadt und ihre Bauten» of 1898, drawn by C. Schuster',
    'OpenStreetMap, way 217363726 (building=yes, name=Haus zum Walfisch, building:colour=red, roof:shape=gabled): the footprint',
  ],
  assumptions: [
    'the width: the drawing makes the front 20.5 m wide, OpenStreetMap 18.7 m; the outline is kept, with the drawing’s heights and the places of its window columns as shares of the front',
    'the windows: their sizes read off the drawing, and the same at every year (no source read shows them before 1909)',
    'the house white at every year before 1909: the source gives white (and green) only for 1905',
    'plain gables before 1909: the source says only that the stepped gables were taken down in the 18th century',
    'the dormers drawn from 1909 on, as today, all alike',
    'the oriel as plain blocks of yellow stone with three windows, its tracery and carvings not drawn',
    'the stair tower above the eaves as a six-sided shaft: the source calls it round in one place and six-sided in another; the outline and the photo of the back show flat sides',
    'the shades of the plaster, the sandstone, the tiles and the copper; the rear wing and the courtyard wall belong to other outlines and are drawn as ordinary buildings',
  ],
  card: {
    title: 'Haus zum Walfisch',
    years: '1514 – 1516 · rebuilt 1947 – 1948',
    text: [
      'Jakob Villinger, treasurer-general of Emperor Maximilian I, built this house in 1514–1516, as the plaque on its front says; according to the German Wikipedia it could be lived in only from 1517. In 1529 Erasmus of Rotterdam, who had left Basel, rented it from Villinger’s widow and lived here, in a house still unfinished, until 1531.',
      'Three storeys under a steep tiled roof, with stepped gables at both ends. Its pride is the late-Gothic oriel of yellow sandstone over the entrance, a little left of the middle, closed at the top by a balcony with pierced tracery. The stepped gables, taken down in the 18th century, were put back when the city’s savings bank moved in, in 1911; the bank is still here.',
      'On 27 November 1944 the house burnt out; only its front was left standing, and the oriel was saved by propping it up quickly. It was rebuilt in 1947–48.',
      'The heights are measured on an architect’s drawing of the front with a scale in metres. That drawing makes the front 20.5 m wide, OpenStreetMap 18.7 m: the outline is kept. The house is shown white before 1909, as it was in 1905; earlier colours are not known.',
    ],
  },
};

const EAVES = 12.1, RIDGE = 22.6, GABLE_TOP = 24.5, FLOOR1 = 5.5, FLOOR2 = 9.3, DRAWING_W = 20.5;
const TOWER = { cornice: 15.1, dome: 20.3, cross: 22.1 };
const RED = '#c4483c', WHITE = '#e8e2d4', PLINTH = '#9b3d33', FRAME = '#a84a3e', YELLOW = '#cdb27c', GILT = '#c9a548';
const TILES = '#6e3a2e', COPPER = '#6f9c8a', DARK = '#3b3a36', QUOIN_WHITE = '#efe9dd', QUOIN_RED = '#d6766a';
const OPENING = 'OPENING';
const COLUMNS = [2.32, 5.0, 7.6, 12.0, 15.1, 17.8].map((x) => x / DRAWING_W), ORIEL = 9.83 / DRAWING_W; // (on the drawing, from the west corner)
const ROWS = [[1.85, 3.9], [5.6, 7.75], [9.5, 11.6]];

export function build(kit, parts) {
  const ring = parts.find((b) => b.id === PLACE.osm)?.rings[0];
  if (!ring) throw new Error('Haus zum Walfisch: OSM outline missing from city.json');
  const n = ring.length, len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const at = (i) => ring[((i % n) + n) % n], dirOf = (i) => { const a = at(i), b = at(i + 1); return Math.atan2(b[1] - a[1], b[0] - a[0]); };

  // 1. the front: the longest straight run of the outline (edges in one line); its west end, the other end, and the
  //    corners at the back of the side walls next to it
  let front = null;
  for (let i = 0; i < n; i++) {
    let j = i;
    while (j - i < n - 1) { const d = Math.abs(((dirOf(j + 1) - dirOf(i) + 3 * Math.PI) % (2 * Math.PI)) - Math.PI); if (d > 0.035) break; j++; }
    const L = len(at(i), at(j + 1));
    if (!front || L > front.L) front = { i, j, L };
  }
  let [W0, E0, BWp, BEp] = [at(front.i), at(front.j + 1), at(front.i - 1), at(front.j + 2)];
  if (W0[0] > E0[0]) [W0, E0, BWp, BEp] = [E0, W0, BEp, BWp];
  const u = [(E0[0] - W0[0]) / front.L, (E0[1] - W0[1]) / front.L];
  // the frame: x along the front from its west end; z across it (its sign: `s`, so that s·z is the depth into the house)
  const fz = (p) => -(p[0] - W0[0]) * u[1] + (p[1] - W0[1]) * u[0];
  const loc = (p) => [(p[0] - W0[0]) * u[0] + (p[1] - W0[1]) * u[1], fz(p)];
  const centre = ring.reduce((c, p) => [c[0] + p[0] / n, c[1] + p[1] / n], [0, 0]);
  const s = Math.sign(fz(centre)) || 1, Z = (depth) => s * depth;
  const opts = { x: W0[0], z: W0[1], angle: Math.atan2(-u[1], u[0]), kind: KIND.PLAIN };
  const T = kit.frame(opts), OLD = kit.during({ until: 1909 }).frame(opts), NEW = kit.during({ since: 1909 }).frame(opts);
  const QUOINS_WHITE = kit.during({ since: 1909, until: 1947 }).frame(opts), QUOINS_RED = kit.during({ since: 1947 }).frame(opts);
  const L = ring.map(loc), FW = [0, 0], FE = [front.L, 0], BW = loc(BWp), BE = loc(BEp);
  const depthOf = (p) => s * p[1];

  // a wall from a to b (frame coordinates): flat shapes on it in (along, up), facing out of the house
  const flat = (B, a, b) => {
    const l = len(a, b), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
    let o = [-d[1], d[0]]; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], c = loc(centre);
    if (o[0] * (c[0] - m[0]) + o[1] * (c[1] - m[1]) > 0) o = [-o[0], -o[1]];
    const theta = Math.atan2(o[0], o[1]);
    return {
      l, o,
      shape(pts, t, off, colour, b2 = B) {
        const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)))).rotateY(theta);
        b2.put(g.translate(a[0] + d[0] * t + o[0] * off, 0, a[1] + d[1] * t + o[1] * off), colour);
      },
      point: (t, off) => [a[0] + d[0] * t + o[0] * off, a[1] + d[1] * t + o[1] * off],
    };
  };
  const rect = (w, y0, h) => [[-w / 2, y0], [w / 2, y0], [w / 2, y0 + h], [-w / 2, y0 + h]];
  const segment = (w, y0, spring, rise, N = 8) => { // (a door under a segmental arch)
    const hw = w / 2, R = (hw * hw + rise * rise) / (2 * rise), c = spring + rise - R, a0 = Math.asin(hw / R), pts = [[-hw, y0], [hw, y0], [hw, spring]];
    for (let i = 1; i < N; i++) { const a = a0 - (2 * a0 * i) / N; pts.push([R * Math.sin(a), c + R * Math.cos(a)]); }
    pts.push([-hw, spring]); return pts;
  };
  const circle = (r, cy, N = 12) => Array.from({ length: N }, (_, i) => [r * Math.cos((2 * Math.PI * i) / N), cy + r * Math.sin((2 * Math.PI * i) / N)]);

  // 2. the walls: the red sandstone plinth, then plaster — white until 1909, red from then on
  T.prism(L, -1.5, 0.8, PLINTH);
  OLD.prism(L, 0.8, EAVES, WHITE);
  NEW.prism(L, 0.8, EAVES, RED);

  // 3. the roof: two slopes from the front and the back wall up to a ridge between the middles of the side walls,
  //    the eaves a little over the walls; each slope a slab of tiles (its top facing up, its underside down)
  const slabs = (B, quads, t, colour) => {
    const pos = [];
    const add = (a, b, c, up) => { const v1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const ny = v1[2] * v2[0] - v1[0] * v2[2]; pos.push(...a, ...((ny >= 0) === up ? [...b, ...c] : [...c, ...b])); };
    for (const q of quads) {
      const low = q.map(([x, y, z]) => [x, y - t, z]);
      add(q[0], q[1], q[2], true); add(q[0], q[2], q[3], true); add(low[0], low[1], low[2], false); add(low[0], low[2], low[3], false);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); B.put(g, colour);
  };
  const RW = [(FW[0] + BW[0]) / 2, (FW[1] + BW[1]) / 2], RE = [(FE[0] + BE[0]) / 2, (FE[1] + BE[1]) / 2];
  const halfDepth = (depthOf(BW) + depthOf(BE)) / 4, k = (RIDGE - EAVES) / halfDepth, ov = 0.35, yE = EAVES - ov * k;
  const backN = (() => { const d = [BE[0] - BW[0], BE[1] - BW[1]], l = Math.hypot(...d); let o = [-d[1] / l, d[0] / l]; if (s * o[1] < 0) o = [-o[0], -o[1]]; return o; })();
  const out = (p, o) => [p[0] + o[0] * ov, p[1] + o[1] * ov];
  const fFW = [FW[0], Z(-ov)], fFE = [FE[0], Z(-ov)], fBW = out(BW, backN), fBE = out(BE, backN);
  const v3 = (p, y) => [p[0], y, p[1]];
  slabs(T, [[v3(fFW, yE), v3(fFE, yE), v3(RE, RIDGE), v3(RW, RIDGE)], [v3(fBW, yE), v3(fBE, yE), v3(RE, RIDGE), v3(RW, RIDGE)]], 0.25, TILES);

  // 4. the gables, on the side walls: plain until 1909; stepped from then on, five steps a side and a top over the ridge
  const gable = (B, a, b, pts, thick, colour) => {
    const l = len(a, b), g = new THREE.ExtrudeGeometry(new THREE.Shape(pts(l).map(([x, y]) => new THREE.Vector2(x, y))), { depth: thick, bevelEnabled: false });
    B.put(g.translate(0, 0, -thick / 2).rotateY(Math.atan2(-(b[1] - a[1]), b[0] - a[0])).translate(a[0], 0, a[1]), colour);
  };
  const plain = (l) => [[0, EAVES - 0.02], [l, EAVES - 0.02], [l / 2, RIDGE - 0.05]];
  const stepped = (l) => {
    const N = 5, half = l / 2, d = half / (N + 0.5), kk = (RIDGE - EAVES) / half, pts = [[0, EAVES - 0.02]];
    for (let i = 0; i < N; i++) { const y = EAVES + (i + 1) * d * kk + 0.7; pts.push([i * d, y], [(i + 1) * d, y]); }
    pts.push([N * d, GABLE_TOP], [l - N * d, GABLE_TOP]);
    for (let i = N - 1; i >= 0; i--) { const y = EAVES + (i + 1) * d * kk + 0.7; pts.push([l - (i + 1) * d, y], [l - i * d, y]); }
    pts.push([l, EAVES - 0.02]); return pts;
  };
  for (const [a, b] of [[FW, BW], [FE, BE]]) {
    gable(OLD, a, b, plain, 0.5, WHITE);
    gable(NEW, a, b, stepped, 0.6, RED);
  }

  // 5. the dormers, from 1909: four large and two small on each slope (the back ones clear of the stair tower)
  const dormer = (B, x, depthFront, w, h, back) => {
    const yRoof = EAVES + depthFront * k, d1 = (yRoof + h + 0.3 - EAVES) / k, deep = d1 - depthFront;
    const zFront = back ? depthOf(BW) + (depthOf(BE) - depthOf(BW)) * (x / front.L) - depthFront : depthFront;
    const zc = Z(back ? zFront - deep / 2 : zFront + deep / 2);
    B.box(w, h + 0.3, deep, x, yRoof - 0.3, zc, TILES);
    const face = Z(back ? zFront + 0.02 : zFront - 0.02);
    const g = new THREE.PlaneGeometry(w * 0.62, h * 0.55).rotateY(back === (s > 0) ? 0 : Math.PI);
    B.put(g.translate(x, yRoof + h * 0.42, face), OPENING);
  };
  for (const back of [false, true]) {
    for (const f of back ? [0.15, 0.85] : [0.17, 0.39, 0.61, 0.83]) dormer(NEW, f * front.L, 1.3, 2.2, 1.6, back);
    for (const f of [0.3, 0.7]) dormer(NEW, f * front.L, 5.6, 1.2, 0.95, back);
  }

  // 6. the front: windows in red sandstone frames with gilt mullions (six columns, three rows), the corner stones
  //    (white until 1946, a lighter red since), the portal and the oriel of yellow sandstone over it
  const F = flat(T, FW, FE);
  for (const [y0, y1] of ROWS) for (const f of COLUMNS) {
    const t = f * front.L, w = 1.8, h = y1 - y0;
    F.shape(rect(w + 0.36, y0 - 0.18, h + 0.36), t, 0.02, FRAME);
    F.shape(rect(w, y0, h), t, 0.04, OPENING);
    F.shape(rect(0.09, y0, h), t, 0.05, GILT); F.shape(rect(w, y0 + h * 0.62, 0.08), t, 0.05, GILT);
  }
  for (let y = 0.8, i = 0; y < EAVES - 0.5; y += 0.62, i++) for (const [t, w] of [[0.45 + (i % 2) * 0.12, 0.9 + (i % 2) * 0.24], [front.L - 0.45 - (i % 2) * 0.12, 0.9 + (i % 2) * 0.24]]) {
    F.shape(rect(w, y + 0.04, 0.54), t, 0.03, QUOIN_WHITE, QUOINS_WHITE); F.shape(rect(w, y + 0.04, 0.54), t, 0.03, QUOIN_RED, QUOINS_RED);
  }
  const to = ORIEL * front.L, P = (off) => F.point(to, off), [ox, oz] = P(0);
  const along = Math.atan2(-(FE[1] - FW[1]), FE[0] - FW[0]); // (0 in this frame: the front runs along x)
  const proj = (d) => [ox + F.o[0] * d, oz + F.o[1] * d];
  F.shape(segment(1.8, 0.35, 2.9, 0.55), to, 0.02, OPENING);
  for (const side of [-1, 1]) { const [px, pz] = [proj(0.75)[0] + side * 1.2, proj(0.75)[1]]; T.box(0.42, 4.0, 0.42, px, 0, pz, YELLOW, along); }
  { const [cx, cz] = proj(0.6); T.box(2.9, 0.75, 1.2, cx, 4.0, cz, YELLOW, along); } // (the vault over the entrance, carrying the oriel)
  { const [cx, cz] = proj(0.55); T.box(2.5, FLOOR2 - 4.75, 1.1, cx, 4.75, cz, YELLOW, along); } // (the oriel)
  for (const dx of [-0.75, 0, 0.75]) F.shape(rect(0.5, FLOOR1 + 0.3, 2.0), to + dx, 1.12, OPENING);
  { const [cx, cz] = proj(0.6); T.box(2.9, 1.0, 1.2, cx, FLOOR2, cz, YELLOW, along); } // (the balcony's parapet)
  for (const dx of [-0.9, -0.3, 0.3, 0.9]) F.shape(circle(0.2, FLOOR2 + 0.5), to + dx, 1.22, OPENING);
  { const [cx, cz] = proj(0.55); T.box(2.2, 0.25, 1.1, cx, 0, cz, PLINTH, along); } // (the step)

  // 7. the back: windows in three rows on the long stretches of wall, the stair tower and its copper dome
  for (let i = 0; i < n; i++) {
    const a = L[i], b = L[(i + 1) % n], l = len(a, b);
    if (l < 3 || i === front.i || (i > front.i && i <= front.j)) continue;
    const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (depthOf(mid) < Math.min(depthOf(BW), depthOf(BE)) - 1) continue; // (only the back wall: the side walls touch the neighbours)
    const B = flat(T, a, b), cols = Math.floor(l / 3);
    for (const [y0, y1] of ROWS) for (let c = 0; c < cols; c++) {
      const t = (l * (c + 0.5)) / cols;
      B.shape(rect(1.5, y0 - 0.15, y1 - y0 + 0.3), t, 0.02, FRAME); B.shape(rect(1.2, y0, y1 - y0), t, 0.04, OPENING);
    }
  }
  const backLine = (x) => depthOf(BW) + (depthOf(BE) - depthOf(BW)) * (x / front.L);
  const towerPts = L.filter((p) => depthOf(p) > backLine(p[0]) + 0.3);
  if (towerPts.length) {
    const tc = towerPts.reduce((c, p) => [c[0] + p[0] / towerPts.length, c[1] + p[1] / towerPts.length], [0, 0]);
    const tx = tc[0], tz = Z(backLine(tx) + 2.0), r = 2.2;
    NEW.cylinder(r, TOWER.cornice - EAVES + 0.4, tx, EAVES - 0.4, tz, RED, 6, r, Math.PI / 6);
    OLD.cylinder(r, TOWER.cornice - EAVES + 0.4, tx, EAVES - 0.4, tz, WHITE, 6, r, Math.PI / 6);
    T.cylinder(r + 0.15, 0.3, tx, TOWER.cornice, tz, FRAME, 6, r + 0.15, Math.PI / 6);
    T.lathe([[r + 0.1, 0], [r + 0.2, 0.6], [r * 0.95, 1.8], [r * 0.6, 3.2], [r * 0.2, 4.6], [0.12, 4.9], [0, 5.05]], TOWER.cornice + 0.3, COPPER, 18, tx, tz);
    T.box(0.08, TOWER.cross - TOWER.dome, 0.08, tx, TOWER.dome, tz, DARK);
  }

  return { anchor: T.toWorld(front.L / 2, Z(halfDepth)), top: GABLE_TOP };
}
