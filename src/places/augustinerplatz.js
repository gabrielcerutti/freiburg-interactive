// The Augustinerplatz: the square of the old town by the former Augustinian monastery (today the Augustinermuseum), on
// the line of the medieval town wall, with what stands on it today: the last stretch of that wall, the steps up to the
// terrace behind it, the granite stele by Ulrich Rückriem (1986) and the «Säule der Toleranz» (2009).
//
// What the viewer draws without this file: the square's paving and the houses round it (OpenStreetMap). The square's
// ground is this place's AREA (PLACE_AREAS in osm-ids.js: the square, OSM relation 1330564, highway=pedestrian,
// area=yes, and its steps, relation 11333751, area:highway=steps), lit with the place; a click on it picks the place.
// The place has no building of its own: it stands on that ground (src/main.js).
//
// How it is made, from OSM and the photographs:
//   - The town wall: OSM maps it as two ways that are also the square's edge — way 1052938724 (barrier=city_wall,
//     height=3, material=stone) and way 53799649 (barrier=retaining_wall, height=3, material=stone), which carries it on
//     to the top of the steps. build() takes it from the square's outline: from the corner it shares with the steps,
//     the longer of the two straight runs (about 42 m; the other is about 12 m). OSM's square is the lower ground
//     (south and east of the wall); the upper terrace lies outside it, behind the wall. 3 m high (OSM), its face
//     towards the square, with piers along its top and doors in its foot (the photographs of 2011, 2023 and of June
//     1996, where the doors are already there).
//   - The steps: the crescent of OSM's relation 11333751, wide at the wall and narrowing to a point, cut into fourteen
//     treads (the photographs show about that many).
//   - The stele (OSM node 507040846, artwork, granite, start_date 1986) and the column (OSM node 1268698071, «Säule der
//     Toleranz»), at OSM's points.
//
// ASSUMED: the viewer's ground has no step here (its terrain, a 4 m grid, is flat across the square to within 0.8 m),
// while the real square has one of 2.5–3 m: the wall is drawn 3 m high from the ground, and the steps are laid flat on
// it as bands of stone. When the square was rebuilt with its terrace, wall doors and steps is not known: the Feierling
// brewery beside it closed in 1981; a photograph of June 1996 shows the wall with its doors and the terrace above it;
// they are drawn from 1996 (on the timeline: today only, as they would be from any year after 1981). Whether the
// remnant of the wall stood above ground before that rebuilding is not known: it is not drawn before. The heights of
// the stele (4.5 m) and the column (3.6 m), the piers and doors (how many, where), the colours: from the photographs.

import * as THREE from 'three';
import { KIND } from '../kit.js';
import { toWorld } from '../geo.js';

export const PLACE = {
  key: 'augustinerplatz',
  name: 'Augustinerplatz',
  localName: 'Augustinians’ Square',
  kind: 'group',
  built: { monastery: 1278, wallUntil: 1825, stele: 1986, rebuiltBy: 1996, column: 2009 }, // (see the sources: the monastery founded 1278; the wall «bis ca. 1825», the paving; the stele 1986; the terrace by 1996; the column 2009)
  coordinates: [47.99378, 7.85218], // the city's visitor site, visit.freiburg.de, «Augustinerplatz» (its map link: 47.99378, 7.85218)
  osm: 'r1330564',
  sources: [
    'German Wikipedia, «Freiburg im Breisgau» (as of 4 December 2026), section on the squares: «Der Augustinerplatz ist einer der zentralen Plätze der Freiburger Altstadt. Umgeben vom ehemaligen Augustinerkloster – dem heutigen Augustinermuseum – und den Resten der ehemaligen Stadtmauer, ist der Platz ein beliebter Treffpunkt der Freiburger Bevölkerung. An der unterschiedlichen Bodenpflasterung ist der Verlauf der alten Stadtmauer erkennbar. Nach dem Abbruch der ehemals benachbarten Feierling-Brauerei und der Neugestaltung des Platzes hat sich ein Phänomen entwickelt, das scherzhaft mit den Verhältnissen an der Spanischen Treppe in Rom verglichen wird. Auf der Treppenanlage des Augustinerplatzes und in deren Umgebung genießen in den Sommernächten viele Menschen das städtische Leben mit mediterranem Flair.»; «wurde 2009 mit dem Aufstellen der Säule der Toleranz, die um 23 Uhr von Regenbogenfarben auf Rotlicht schaltet, ein Versuch gemacht, den Lärmpegel zu senken. Der Erfolg blieb jedoch aus, und die 18.000 Euro teure Säule sorgte eher für Spott. Seit 2017 verlagerte sich der Betrieb etwas zum neu gestalteten Platz der Alten Synagoge.»',
    'German Wikipedia, «Kloster der Augustinereremiten (Freiburg im Breisgau)» (as of 4 December 2026): «Im Jahre 1278 genehmigte Graf Egino II. die Errichtung eines Augustinerklosters nebst einer Kirche auf dem Gelände zwischen der Salzstraße und Stadtmauer»; the monks there from 1278 to 1783; the Augustinermuseum in the buildings since 1923; finds in the museum’s cellar point to houses on the square before the monastery',
    'German Wikipedia, «Inselbrauerei Julius Feierling» (as of 4 December 2026): «1882 wurde die Brauerei in die Grünwälderstraße am Augustinerplatz verlegt»; «Die Brauerei wurde 1981 geschlossen»',
    'German Wikipedia, «Ulrich Rückriem» (as of 4 December 2026), the list of works: «o. T. (1986), Augustinerplatz (Freiburg im Breisgau)» (untitled); OpenStreetMap’s node 507040846 names it «Granit Bleu de Vire» (alt_name «Skulptur für Freiburg»), artwork, granite, start_date 1986',
    'German Wikipedia, «Alice Pasquini» (as of 4 December 2026): on 30 and 31 July 2015 she painted «die Mauer mit dem alten Torbogen am Kinderspielplatz beim Augustinermuseum» with a coloured mural',
    'alemannische-seiten.de, «Augustinerplatz Freiburg» (as of 4 December 2026): «Auf der Westseite des Augustinerplatzes stehen noch Reste der alten Stadtmauer, allerdings wurde der Eingang einer Tiefgarage integriert, so dass man nicht mehr so ganz erkennen kann, ob es sich um mittelalterliche Mauerreste oder um eine gelungene Eingangsattrappe handelt»; the square «besonders durch seinen Höhenunterschied geprägt»',
    'visit.freiburg.de (the city’s visitor site), «Augustinerplatz» (as of 4 December 2026): the coordinates of its map link (47.99378, 7.85218)',
    'OpenStreetMap: relation 1330564 («Augustinerplatz», highway=pedestrian, area=yes, surface=sett), the square; relation 11333751 («Augustinerplatztreppe», area:highway=steps), the steps; way 1052938724 (barrier=city_wall, height=3, material=stone) and way 53799649 (barrier=retaining_wall, height=3, material=stone), the wall; node 507040846 (the stele) and node 1268698071 («Säule der Toleranz», artwork)',
    'Wikimedia Commons, «Alte Stadtmauer» (Andreas Schwarzkopf, 16 September 2012, CC BY-SA 3.0): the letters set into the paving, «ALTE STADTMAUER BIS CA. 1825»',
    'Wikimedia Commons, photographs by Marlis Decker in the Staatsarchiv Freiburg (W 140), CC BY 4.0: «Blick von der Salzstraße auf den Augustinerplatz», 12 February 1987 (the stele on the paved square); «Augustinerplatz», 15 July 1991; «Abend-Szenerie auf dem Augustinerplatz», 18 June 1996 (the wall with its doors, the terrace with parasols above it); «Baustelle der Deutschordenskommende am Augustinerplatz», 27 January 1983 (a deep building pit by the square)',
    'Wikimedia Commons, «Augustinerplatz Freiburg 01» (Giftzwerg 88, 12 August 2023, CC BY-SA 3.0), «Blick vom Augustinermuseum auf den Augustinerplatz in Freiburg» (Andreas Schwarzkopf, 30 April 2015, CC BY-SA 3.0) and «Stadtmauer (Freiburg) 3592» (joergens.mi, 22 January 2011, CC BY-SA 3.0): the wall of rough stone with piers along its top and doors in its foot, the column before it, the wedge of steps up to the terrace, the stele',
  ],
  assumptions: [
    'the step in the ground: the viewer’s terrain is flat across the square, the real one has a step of 2.5 to 3 metres up to the terrace behind the wall; the wall is drawn 3 metres high (OpenStreetMap) from the ground, and the steps are laid flat on it as bands of stone',
    'when the square was rebuilt with its terrace, the doors in the wall and the steps: not known — after the brewery closed in 1981, and by June 1996, when a photograph shows them; drawn from 1996, so at today’s stop only',
    'whether the remnant of the town wall stood above ground before that rebuilding: not known; it is not drawn before',
    'the wall: where it ends (taken from the square’s outline), its thickness, its piers and doors — how many and where',
    'the heights of the stele (4.5 metres) and the column (3.6 metres), and the number of steps (fourteen), from the photographs',
    'the colours, from the photographs',
    'not drawn: the wall with the old arched gateway by the playground, the café terraces, the trees (the city draws OpenStreetMap’s)',
  ],
  card: {
    title: 'Augustinerplatz',
    years: 'Monastery 1278 · town wall until about 1825 · stele 1986 · column 2009',
    text: [
      'One of the central squares of the old town, named after the monastery of the Augustinian friars that Count Egino II allowed in 1278 on the ground between the Salzstraße and the town wall; its buildings have held the Augustinermuseum since 1923. The square has two levels: on its west side the last stretch of the medieval town wall, rough stone with doors in its foot, holds up a terrace, and beside the wall a broad flight of steps climbs to it. Letters in the paving mark the wall’s old line: «Alte Stadtmauer bis ca. 1825», the old town wall until about 1825.',
      'In 1882 the Feierling brewery moved to the Grünwälderstraße by the square; it closed in 1981. After it was pulled down and the square was rebuilt, the steps became a place to sit on summer nights, jokingly compared to the Spanish Steps in Rome. When the rebuilding was done is not recorded in the sources found; photographs show the wall with its doors and the terrace above it by June 1996. A local guide notes that the entrance of an underground car park was built into the wall, so that it is hard to tell the medieval stones from a well-made imitation.',
      'Before the wall stands a granite stele by Ulrich Rückriem, 1986, split and cut; the German Wikipedia lists it untitled, OpenStreetMap names it «Granit Bleu de Vire». Because the crowds on the steps kept the neighbours awake, the city put up the Säule der Toleranz in 2009, a column that turns from rainbow colours to red at eleven at night. It cost 18,000 euros, did little and was mocked; since 2017 the evenings have moved partly to the new Platz der Alten Synagoge.',
      'In the viewer the ground is flat here: the step of two and a half to three metres between the two levels is not in its terrain. The wall is drawn at its 3 metres from the ground and the steps as bands of stone laid on it.',
    ],
  },
};

const STONE = '#8a7c66', STONE_TOP = '#9a8d78', TREAD = '#a7a49c', TREAD_DARK = '#8f8c85', GRANITE = '#85878a', COLUMN = '#7d848a', LIGHT = '#d9c27a', OPENING = 'OPENING';
const WALL = { height: 3, thick: 0.9, pier: 0.85, pierEvery: 3.4 };
const STEPS = 14, STELE = { w: 1.1, d: 0.8, h: 4.5 }, COL = { w: 0.5, d: 0.35, h: 3.6 };
// (OSM's points: node 507040846, the stele; node 1268698071, the column)
const POINTS = { stele: [47.9938946, 7.8522059], column: [47.9936655, 7.8519544] };

export function build(kit, parts, city, ground) {
  const area = (id) => { const a = (city.areas ?? []).find((x) => x.id === id); if (!a) throw new Error(`Augustinerplatz: the area ${id} is missing from city.json (node tools/osm.mjs, npm run city)`); return a.rings[0]; };
  const square = area('r1330564'), steps = area('r11333751');
  const F = kit.frame({ x: 0, z: 0, angle: 0, kind: KIND.PLAIN }); // (world metres)
  const d2 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const inside = (ring, [x, z]) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j]; if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; } return c; };
  const open = (r) => (d2(r[0], r[r.length - 1]) < 0.01 ? r.slice(0, -1) : r);
  const sq = open(square), st = open(steps);

  // ------------------------------------------------------------------------------------------------------ the steps
  // the crescent: its tip (the sharpest corner) and the two arcs from it to the wide end (the side farthest from it)
  const n = st.length, angle = (i) => { const p = st[(i - 1 + n) % n], c = st[i], q = st[(i + 1) % n]; const a = Math.atan2(p[1] - c[1], p[0] - c[0]) - Math.atan2(q[1] - c[1], q[0] - c[0]); return Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); };
  let tip = 0; for (let i = 1; i < n; i++) if (angle(i) < angle(tip)) tip = i;
  let far = 0, farD = -1; for (let i = 0; i < n; i++) { const m = [(st[i][0] + st[(i + 1) % n][0]) / 2, (st[i][1] + st[(i + 1) % n][1]) / 2], dd = d2(m, st[tip]); if (dd > farD) { farD = dd; far = i; } }
  const chain = (from, to, dir) => { const out = [st[from]]; for (let i = from; i !== to;) { i = (i + dir + n) % n; out.push(st[i]); } return out; };
  const arcA = chain(tip, far, -1), arcB = chain(tip, (far + 1) % n, 1);
  const width = d2(arcA.at(-1), arcB.at(-1));
  if (!(width > 3 && width < 12 && farD > 8 && farD < 30)) throw new Error(`Augustinerplatz: the steps' measurements are off (${width}, ${farD})`);
  // each arc resampled by its length, 0 at the tip and 1 at the wide end
  const resample = (pts, m) => {
    const acc = [0]; for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + d2(pts[i - 1], pts[i]));
    return Array.from({ length: m + 1 }, (_, k) => { const s = (k / m) * acc.at(-1); let i = 1; while (i < pts.length - 1 && acc[i] < s) i++; const t = (s - acc[i - 1]) / (acc[i] - acc[i - 1] || 1); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t]; });
  };
  const M = 16, A = resample(arcA, M), B = resample(arcB, M);
  const line = (k) => A.map((a, j) => [a[0] + ((B[j][0] - a[0]) * k) / STEPS, a[1] + ((B[j][1] - a[1]) * k) / STEPS]);
  const later = kit.during({ since: 1996 });
  const L = later.frame({ x: 0, z: 0, angle: 0, kind: KIND.PLAIN });
  for (let k = 0; k < STEPS; k++) {
    const ring = [...line(k), ...line(k + 1).reverse()].filter((p, i, all) => i === 0 || d2(p, all[i - 1]) > 0.02);
    const gs = ring.map((p) => ground(...p)), y = gs.reduce((s, g) => s + g, 0) / gs.length;
    L.prism(ring, Math.min(...gs) - 0.3, y + 0.06 + (k % 2) * 0.02, k % 2 ? TREAD_DARK : TREAD);
  }

  // ------------------------------------------------------------------------------------------------------- the wall
  // from the corner the square shares with the steps' wide end, the longer straight run of the square's outline
  const corners = [arcA.at(-1), arcB.at(-1)].map((p) => sq.reduce((best, q, i) => (d2(q, p) < d2(sq[best], p) ? i : best), 0)).filter((i) => d2(sq[i], arcA.at(-1)) < 0.5 || d2(sq[i], arcB.at(-1)) < 0.5);
  const onSteps = (p) => st.some((q) => d2(p, q) < 0.05);
  let wall = null;
  for (const c of corners) for (const dir of [1, -1]) {
    const run = [sq[c]]; let i = c, heading = null;
    for (;;) {
      const j = (i + dir + sq.length) % sq.length, p = sq[j]; if (onSteps(p) && run.length === 1) break;
      const h = Math.atan2(p[1] - sq[i][1], p[0] - sq[i][0]);
      if (heading !== null && Math.abs(Math.atan2(Math.sin(h - heading), Math.cos(h - heading))) > Math.PI / 4) break;
      heading = heading === null ? h : heading; run.push(p); i = j; if (run.length > sq.length) break;
    }
    const len = run.slice(1).reduce((s, p, k) => s + d2(run[k], p), 0);
    if (run.length > 1 && (!wall || len > wall.len)) wall = { run, len };
  }
  if (!wall || !(wall.len > 30 && wall.len < 55)) throw new Error(`Augustinerplatz: the town wall's run along the square is off (${wall?.len})`);
  let along = 0; const doors = [];
  for (let k = 1; k < wall.run.length; k++) {
    const a = wall.run[k - 1], b = wall.run[k], l = d2(a, b); if (l < 0.3) continue;
    const ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l;
    // (OSM's square is the lower ground, and the upper terrace lies outside it: the wall stands on the terrace's side
    // of the edge, and its face, with the doors, looks into the square)
    let nx = -uz, nz = ux; const mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (!inside(sq, [mid[0] + nx * 2, mid[1] + nz * 2])) { nx = -nx; nz = -nz; } // (n: into the square)
    const cx = mid[0] - nx * WALL.thick / 2, cz = mid[1] - nz * WALL.thick / 2, rot = Math.atan2(-uz, ux);
    const foot = Math.min(ground(...a), ground(...b), ground(mid[0] + nx * 2, mid[1] + nz * 2)) - 0.2;
    L.box(l + 0.05, WALL.height + 0.2, WALL.thick, cx, foot, cz, STONE, rot);
    L.box(l + 0.1, 0.18, WALL.thick + 0.1, cx, foot + WALL.height + 0.2, cz, STONE_TOP, rot);
    // piers along the top, every few metres
    for (let s = (along % WALL.pierEvery === 0 ? 0.4 : WALL.pierEvery - (along % WALL.pierEvery)); s < l; s += WALL.pierEvery) {
      L.box(0.7, WALL.pier, WALL.thick, a[0] + ux * s - nx * WALL.thick / 2, foot + WALL.height + 0.38, a[1] + uz * s - nz * WALL.thick / 2, STONE, rot);
    }
    // doors in its foot, in the stretch from 4 to 20 m from the steps (the photographs: four)
    for (const at of [5, 9, 13, 17]) if (at >= along && at < along + l) doors.push({ x: a[0] + ux * (at - along) + nx * 0.03, z: a[1] + uz * (at - along) + nz * 0.03, normal: Math.atan2(-nz, nx), foot });
    along += l;
  }
  for (const { x, z, normal, foot } of doors) L.panel(1.5, 2.3, x, foot + 0.2, z, normal, OPENING);

  // ---------------------------------------------------------------------------------- the stele (1986), the column (2009)
  const [sx, sz] = toWorld(...POINTS.stele), [px, pz] = toWorld(...POINTS.column);
  const s = kit.during({ since: 1986 }).frame({ x: 0, z: 0, angle: 0, kind: KIND.PLAIN });
  s.box(STELE.w, STELE.h, STELE.d, sx, ground(sx, sz) - 0.2, sz, GRANITE, 0.4);
  const c = kit.during({ since: 2009 }).frame({ x: 0, z: 0, angle: 0, kind: KIND.PLAIN });
  const cy = ground(px, pz) - 0.2;
  c.box(COL.w, COL.h, COL.d, px, cy, pz, COLUMN, 0.4);
  c.box(COL.w + 0.04, 0.9, COL.d + 0.04, px, cy + COL.h - 1.4, pz, LIGHT, 0.4);

  const mid = sq.reduce((m, p) => [m[0] + p[0] / sq.length, m[1] + p[1] / sq.length], [0, 0]);
  return { anchor: mid, top: 6 };
}
