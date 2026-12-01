// The Lorettokapelle on the Lorettoberg: three small chapels joined end to end — the Josephskapelle in the west, the
// Marienkapelle (the copy of the Holy House of Loreto) in the middle, the Annenkapelle in the east.
//
// How it is made:
//   - The footprint is OpenStreetMap's outline (way 126094789), split into its three chapels: its two longest edges
//     are the long walls of the Marienkapelle; the points between them on the west are the Josephskapelle, those on
//     the east the Annenkapelle's polygonal end.
//   - After the German Wikipedia: «drei aneinandergebaute kleine Kapellen mit jeweils abgestuftem Dach, die mittlere
//     Kapelle mit Dachreiter auf dem Satteldach»; the Marienkapelle's entrance on the north side; the Josephskapelle
//     «etwas niedriger und schmaler als die Marienkapelle», entered from outside «über Stufen»; the Annenkapelle «wirkt
//     von außen wie ein polygonaler Choranbau»; the «offenen sechseckigen Dachreiter» with its bell of 1882.
//   - After the photos of 2009 (listed in `sources`): the Josephskapelle's hipped roof against the Marienkapelle's west
//     gable, its pointed door up four steps and an oval window to the north and to the south; the Marienkapelle's door
//     in a red sandstone frame with a round window over it, its pair of round-arched windows and a small round window
//     further east, all on the north side (its south side is plain, photo 5); the turret of
//     dark slate with an open belfry under a green copper spire and a gilt ball, east of the roof's middle; the grey
//     plinth, the white plaster, the brown tiles.
//
// ASSUMED: every height (no source gives one; read off the photos of 2009 by eye: the Josephskapelle's eaves 4.8 m,
// the Marienkapelle's 5.8 m and its ridge 9.5 m, the Annenkapelle's roof up to 5.7 m, the turret to 15.3 m with its
// cross); where along the roof the turret stands; the openings of the Annenkapelle, which no photo shows closely (none
// drawn); that the Marienkapelle's south side is plain all along (the photos show most of it); the shades. Not drawn:
// the covered wooden passage to the Schloss-Café, the memorial plaque, the cannon ball over the door.

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'lorettokapelle',
  name: 'Lorettokapelle',
  localName: 'Loreto Chapel',
  kind: 'church',
  built: { from: 1657, extended: 1660 }, // de: «die dann im Oktober 1657 vollendet war. 1660 wurde die … Anna-Kapelle angebaut»
  coordinates: [47.981275, 7.838612], // de.wikipedia «Lorettokapelle (Freiburg im Breisgau)», {{Coordinate}}
  osm: 'w126094789',
  checks: { height: 15.3 }, // (the cross on the turret, read off the photos: no written height found)
  sources: [
    'German Wikipedia, «Lorettokapelle (Freiburg im Breisgau)»: vowed by the citizens after the battle of Freiburg of 5 August 1644; endowed by Christoph Mang and his son and «im Oktober 1657 vollendet»; «1660 wurde die von Freiherr Heinrich von Garnier gestiftete Anna-Kapelle angebaut»; in 1744 a cannon ball struck the chapel, missing King Louis XV, and is still seen «über der seitlichen Kapellentür»; spared in 1788 and 1807 when chapels were to be closed; listed as a monument with the house beside it and the Way of the Cross in 2008; «drei aneinandergebaute kleine Kapellen mit jeweils abgestuftem Dach, die mittlere Kapelle mit Dachreiter auf dem Satteldach»; the Marienkapelle «mit Eingang an der Nordseite», walls of brick under a barrel vault; the Josephskapelle on a square plan, «etwas niedriger und schmaler als die Marienkapelle», entered «über Stufen»; the Annenkapelle «wirkt von außen wie ein polygonaler Choranbau»; in the «offenen sechseckigen Dachreiter» a bell of 63 kg cast in 1882; coordinates 47.981275 N, 7.838612 E',
    'Wikimedia Commons, «Lorettokapelle (Freiburg) 1» (Joergens.mi, 2009, CC BY-SA 3.0): the north side — the Marienkapelle’s door and windows, its turret, the Josephskapelle with its oval window and its pointed door up the steps, the lower roof of the Annenkapelle',
    'Wikimedia Commons, «Lorettokapelle (Freiburg) 5» (Joergens.mi, 2009, CC BY-SA 3.0): the chapels from the south-west — the Josephskapelle’s door up its steps, its hipped roof against the Marienkapelle’s gable and its oval window to the south, the Marienkapelle’s plain south wall, the turret, the wooden passage to the Schloss-Café',
    'Wikimedia Commons, «Lorettokapelle 1850» (steel engraving by J. Umbach after R. Höfle, about 1850, public domain): the chapels among trees, the turret with its spire, the Minster in the distance',
    'OpenStreetMap, way 126094789 (building=chapel, name=Lorettokapelle): the footprint of the three chapels',
  ],
  assumptions: [
    'every height: no source gives one, so they are read off the photos of 2009 by eye — the Josephskapelle’s eaves at 4.8 m, the Marienkapelle’s at 5.8 m and its ridge at 9.5 m, the Annenkapelle’s roof up to 5.7 m, the turret’s cross at 15.3 m',
    'where along the roof the turret stands, and its parts: the slate body, the open belfry, the copper spire',
    'the openings of the Annenkapelle (none drawn): no photo shows them closely; and that the Marienkapelle’s south side, plain where the photos show it, is plain all along',
    'the shapes of the roofs: a hipped roof over the Josephskapelle, a half cone over the Annenkapelle',
    'the shades of the plaster, the sandstone, the tiles, the slate and the copper; left out: the wooden passage to the Schloss-Café, the plaque and the cannon ball',
  ],
  card: {
    title: 'Lorettokapelle',
    years: '1657 · Annenkapelle 1660',
    text: [
      'In the battle of Freiburg of 5 August 1644, near the end of the Thirty Years’ War, the citizens vowed that if they won they would build here a copy of the Holy House of Loreto, the house of Mary that legend says angels carried from Nazareth to Italy. The chapel was finished in October 1657; in 1660 the Annenkapelle was added at its east end.',
      'It is three small chapels in a row, each with its own roof a step lower than the next: the Josephskapelle in the west, reached by a few steps, the Marienkapelle in the middle, the copy of the Holy House, with its door on the north side and an open six-sided turret on its roof, and the Annenkapelle, which looks from outside like a small polygonal choir.',
      'In 1744, during the War of the Austrian Succession, King Louis XV of France watched the bombardment of Freiburg from in front of the chapel. A cannon ball struck it, missing the king; it can still be seen over the side door.',
      'The dates come from the German Wikipedia. No source found gives a height: they are read off photos by eye, and the Annenkapelle, which no photo shows closely, is drawn without windows. The covered wooden passage to the Schloss-Café next door is not drawn.',
    ],
  },
};

const BELOW = 2.5; // (walls carried on under the ground of the slope)
const MAIN = { eaves: 5.8, ridge: 9.5 }, JOSEPH = { eaves: 4.8, ridge: 7.4 }, ANNA = { eaves: 4.3, top: 5.7 };
const TURRET = { body: 1.3, belfry: 2.6, spire: 4.9, ball: 5.25, cross: 5.8 }; // (above the Marienkapelle's ridge)
const OPENING = 'OPENING', WALL = '#e6e3da', PLINTH = '#8f8c85', FRAME = '#9a5a4a', ROOF = '#7d4c3a', SLATE = '#555c61', COPPER = '#6f9c8a', GOLD = '#c9a548';

export function build(kit, parts) {
  const ring = parts.find((b) => b.id === PLACE.osm)?.rings[0];
  if (!ring) throw new Error('Lorettokapelle: OSM outline missing from city.json');
  const n = ring.length, len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

  // 1. the three chapels: the two longest edges are the Marienkapelle's long walls
  const edges = ring.map((p, i) => ({ i, l: len(p, ring[(i + 1) % n]) })).sort((a, b) => b.l - a.l);
  const [e1, e2] = [edges[0].i, edges[1].i].sort((a, b) => a - b);
  const after = (i) => (i + 1) % n;
  // (the ring goes round: e1 → e1+1, then the points up to e2 are one end, e2 → e2+1, then the points up to e1 the other)
  const between = (from, to) => { const out = []; for (let i = after(from); i !== to; i = after(i)) out.push(i); return out; };
  const endA = between(after(e1), e2), endB = between(after(e2), e1);
  const quad = [e1, after(e1), e2, after(e2)].map((i) => ring[i]);
  // the frame: on the Marienkapelle's middle, x along its long walls towards the east
  const mid = quad.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]);
  let dir = [quad[1][0] - quad[0][0], quad[1][1] - quad[0][1]]; const dl = Math.hypot(...dir); dir = [dir[0] / dl, dir[1] / dl];
  if (dir[0] < 0) dir = [-dir[0], -dir[1]];
  const T = kit.frame({ x: mid[0], z: mid[1], angle: Math.atan2(-dir[1], dir[0]), kind: KIND.PLAIN });
  const loc = ([x, z]) => { const v = [x - mid[0], z - mid[1]]; return [v[0] * dir[0] + v[1] * dir[1], -v[0] * dir[1] + v[1] * dir[0]]; }; // (x along, z to its right: south)
  const Q = quad.map(loc), A = endA.map((i) => loc(ring[i])), B = endB.map((i) => loc(ring[i]));
  const meanX = (pts) => pts.reduce((s, p) => s + p[0], 0) / pts.length;
  const [west, east] = meanX(A) < meanX(B) ? [A, B] : [B, A];
  const xs = Q.map((p) => p[0]), zs = Q.map((p) => p[1]);
  const xW = (Math.min(...xs) + [...xs].sort((a, b) => a - b)[1]) / 2, xE = (Math.max(...xs) + [...xs].sort((a, b) => b - a)[1]) / 2;
  const zN = (Math.min(...zs) + [...zs].sort((a, b) => a - b)[1]) / 2, zS = (Math.max(...zs) + [...zs].sort((a, b) => b - a)[1]) / 2, zc = (zN + zS) / 2;

  // a wall from a to b (local), its outside away from the middle c of the chapel it belongs to
  const wall = (a, b, c = [meanX(Q), zc]) => {
    const L = len(a, b), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    let o = [-d[1], d[0]]; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const probe = [m[0] + o[0] * 0.5, m[1] + o[1] * 0.5];
    if (Math.hypot(probe[0] - c[0], probe[1] - c[1]) < Math.hypot(m[0] - c[0], m[1] - c[1])) o = [-o[0], -o[1]];
    const at = (t, off) => [a[0] + d[0] * t + o[0] * off, a[1] + d[1] * t + o[1] * off];
    const theta = Math.atan2(o[0], o[1]); // (a flat shape in (u, v) turned to face o: u along the wall)
    const shape = (pts, t, off, colour) => {
      const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([u, v]) => new THREE.Vector2(u, v)))).rotateY(theta), p = at(t, off);
      T.put(g.translate(p[0], 0, p[1]), colour);
    };
    return { L, at, shape, normal: Math.atan2(-o[1], o[0]) };
  };
  const rect = (w, y0, h) => [[-w / 2, y0], [w / 2, y0], [w / 2, y0 + h], [-w / 2, y0 + h]];
  const arch = (w, y0, spring, crown, N = 6) => { // (round when crown − spring = w / 2, pointed when more)
    const hw = w / 2, rise = crown - spring, pts = [[-hw, y0], [hw, y0], [hw, spring]];
    if (rise > hw + 1e-6) { const R = (hw * hw + rise * rise) / (2 * hw), c = hw - R, a1 = Math.acos(-c / R);
      for (let i = 1; i <= N; i++) pts.push([c + R * Math.cos((a1 * i) / N), spring + R * Math.sin((a1 * i) / N)]);
      for (let i = N - 1; i >= 1; i--) pts.push([-(c + R * Math.cos((a1 * i) / N)), spring + R * Math.sin((a1 * i) / N)]);
    } else for (let i = 1; i < 2 * N; i++) { const a = (Math.PI * i) / (2 * N); pts.push([hw * Math.cos(a), spring + rise * Math.sin(a)]); }
    pts.push([-hw, spring]); return pts;
  };
  const ellipse = (rx, ry, cy, N = 14) => Array.from({ length: N }, (_, i) => [rx * Math.cos((2 * Math.PI * i) / N), cy + ry * Math.sin((2 * Math.PI * i) / N)]);

  // 2. the walls: a grey plinth, the plastered walls of each chapel up to its eaves (each part of the outline in the
  //    ring's own order: the quad, the Josephskapelle's four points, the Annenkapelle's polygonal end)
  T.prism(ring.map(loc), -BELOW, 0.55, PLINTH);
  T.prism(Q, 0.55, MAIN.eaves, WALL);
  T.prism(west, 0.55, JOSEPH.eaves, WALL);
  T.prism(east, 0.55, ANNA.eaves, WALL);

  // 3. the Marienkapelle's roof: a shell of tiles over gable walls at both ends; the turret on the ridge
  const s = (MAIN.ridge - MAIN.eaves) / ((zS - zN) / 2), ov = 0.3, t = 0.22;
  const section = (pts, x0, x1, colour) => {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(-z, y))), { depth: x1 - x0, bevelEnabled: false });
    T.put(g.rotateY(Math.PI / 2).translate(x0, 0, 0), colour);
  };
  for (const [x0, x1] of [[xW, xW + 0.4], [xE - 0.4, xE]]) section([[zN, MAIN.eaves - 0.01], [zS, MAIN.eaves - 0.01], [zc, MAIN.ridge - 0.05]], x0, x1, WALL);
  const yAt = (dz) => MAIN.eaves - ov * s + dz * s; // (the roof's top at dz in from its overhanging edge)
  section([[zN - ov, yAt(0)], [zc, MAIN.ridge + 0.02], [zS + ov, yAt(0)], [zS + ov, yAt(0) - t], [zc, MAIN.ridge + 0.02 - t * Math.sqrt(1 + s * s)], [zN - ov, yAt(0) - t]], xW - 0.25, xE + 0.25, ROOF);
  const tx = xW + (xE - xW) * 0.62, R = MAIN.ridge; // (east of the middle, as the photos show it)
  T.cylinder(0.8, TURRET.body + 1.2, tx, R - 1.2, zc, SLATE, 6, 0.8, Math.PI / 6);
  T.cylinder(0.78, TURRET.belfry - TURRET.body, tx, R + TURRET.body, zc, SLATE, 6, 0.78, Math.PI / 6);
  for (let i = 0; i < 6; i++) { // (the open belfry: an arched opening in each of its six faces)
    const a = (Math.PI / 3) * i, r = 0.78 * Math.cos(Math.PI / 6) + 0.02, x = tx + r * Math.cos(a), z = zc - r * Math.sin(a);
    const g = new THREE.ShapeGeometry(new THREE.Shape(arch(0.42, 0, 0.75, 0.96).map(([u, v]) => new THREE.Vector2(u, v)))).rotateY(Math.atan2(Math.cos(a), -Math.sin(a)));
    T.put(g.translate(x, R + TURRET.body + 0.15, z), OPENING);
  }
  T.cylinder(0.92, 0.14, tx, R + TURRET.belfry, zc, SLATE, 6, 0.92, Math.PI / 6);
  T.cylinder(0.85, TURRET.spire - TURRET.belfry - 0.14, tx, R + TURRET.belfry + 0.14, zc, COPPER, 6, 0, Math.PI / 6);
  T.cylinder(0.17, TURRET.ball - TURRET.spire, tx, R + TURRET.spire, zc, GOLD, 8);
  T.box(0.07, TURRET.cross - TURRET.ball, 0.07, tx, R + TURRET.ball, zc, SLATE);
  T.box(0.36, 0.07, 0.07, tx, R + TURRET.cross - 0.2, zc, SLATE);

  // 4. the Josephskapelle's hipped roof (its hip to the west), the Annenkapelle's half cone (its apex on the wall)
  const tri = (pos, colour) => { // (triangles, each turned to face upwards)
    const flat = [];
    for (let i = 0; i < pos.length; i += 3) {
      const [a, b, c] = pos.slice(i, i + 3), u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      flat.push(...a, ...((u[2] * v[0] - u[0] * v[2]) >= 0 ? [...b, ...c] : [...c, ...b]));
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(flat, 3)); g.computeVertexNormals(); T.put(g, colour);
  };
  {
    const jx0 = Math.min(...west.map((p) => p[0])) - ov, jx1 = xW, jz0 = Math.min(...west.map((p) => p[1])) - ov, jz1 = Math.max(...west.map((p) => p[1])) + ov;
    const jc = (jz0 + jz1) / 2, hip = (jz1 - jz0) / 2, y0 = JOSEPH.eaves - ov * 0.9, y1 = JOSEPH.ridge;
    const a = [jx0, y0, jz0], b = [jx1, y0, jz0], c = [jx1, y0, jz1], d = [jx0, y0, jz1], r0 = [jx0 + hip, y1, jc], r1 = [jx1, y1, jc];
    tri([d, c, r1, d, r1, r0, b, a, r0, b, r0, r1, a, d, r0], ROOF); // (south slope, north slope, the hip)
  }
  {
    // (the polygonal end, from one end on the Marienkapelle's east wall round to the other, each point pushed out from
    // the apex for the overhang)
    const apex = [xE, ANNA.top, zc];
    const out = (p) => { const v = [p[0] - xE, p[1] - zc], l = Math.hypot(...v) || 1; return [p[0] + (v[0] / l) * ov, ANNA.eaves - ov * 0.5, p[1] + (v[1] / l) * ov]; };
    const pos = []; for (let i = 0; i + 1 < east.length; i++) pos.push(out(east[i]), out(east[i + 1]), apex);
    tri(pos, ROOF);
  }
  // 5. the openings: on the Marienkapelle's north side its door with a round window over it, a pair of round-arched
  //    windows and a small round window further east (its south side is plain); the Josephskapelle's door up its
  //    steps in the west, an oval window to the north and to the south
  const side = (north) => wall(...Q.filter((p) => (p[1] < zc) === north).sort((p, q) => p[0] - q[0])); // (from its west end)
  const N = side(true), doorT = N.L * 0.3, winT = N.L * 0.64;
  N.shape(rect(1.45, 0.4, 2.55), doorT, 0.02, FRAME); N.shape(rect(1.05, 0.45, 2.25), doorT, 0.04, OPENING);
  N.shape(ellipse(0.42, 0.42, 3.75), doorT, 0.02, FRAME); N.shape(ellipse(0.3, 0.3, 3.75), doorT, 0.04, OPENING);
  N.shape(ellipse(0.3, 0.3, 3.5), N.L * 0.9, 0.02, FRAME); N.shape(ellipse(0.2, 0.2, 3.5), N.L * 0.9, 0.04, OPENING);
  for (const k of [-0.36, 0.36]) { N.shape(arch(0.62, 1.85, 3.2, 3.51), winT + k, 0.02, FRAME); N.shape(arch(0.44, 1.95, 3.2, 3.42), winT + k, 0.04, OPENING); }
  const byZ = [...west].sort((p, q) => p[1] - q[1]), byX = [...west].sort((p, q) => p[0] - q[0]);
  const jc = [meanX(west), west.reduce((s, p) => s + p[1], 0) / west.length]; // (the Josephskapelle's middle)
  for (const f of [wall(byZ[0], byZ[1], jc), wall(byZ[2], byZ[3], jc)]) { f.shape(ellipse(0.55, 0.72, 2.6), f.L / 2, 0.02, FRAME); f.shape(ellipse(0.4, 0.57, 2.6), f.L / 2, 0.04, OPENING); }
  const W = wall(byX[0], byX[1], jc);
  W.shape(arch(1.4, 0.9, 2.5, 3.35), W.L / 2, 0.02, FRAME); W.shape(arch(1.0, 0.95, 2.5, 3.1), W.L / 2, 0.04, OPENING);
  for (let k = 0; k < 4; k++) { // (four steps up to it, each a little narrower and shorter than the one below)
    const depth = 0.32 * (4 - k), p = W.at(W.L / 2, depth / 2), top = 0.22 * (k + 1);
    T.box(1.9 + 0.3 * (3 - k), top + 0.6, depth, p[0], -0.6, p[1], PLINTH, W.normal + Math.PI / 2);
  }

  return { anchor: T.toWorld(0, zc), top: R + TURRET.cross };
}
