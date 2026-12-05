// What the bridges over the Dreisam share (the Kronenbrücke, the Schwabentorbrücke): reading an OSM bridge outline
// (man_made=bridge, PLACE_AREAS) into its straight sides, measuring the river bed across, and drawing railings and
// parapets along a line on the ground.
//
// The viewer's river is painted on its ground, not cut into it (src/ground.js): there is no bed below the streets, so
// a bridge is drawn as what stands on its deck — the kerbs, the railings or parapets, the lamps, the towers — at the
// height of the street. Arches, piers and girders under the deck have nowhere to be seen and are not drawn.

/** an outline without its closing point */
export const open = (r) => (r.length > 1 && Math.hypot(r[0][0] - r.at(-1)[0], r[0][1] - r.at(-1)[1]) < 0.01 ? r.slice(0, -1) : r);

/** the straight sides of an outline: runs of points between the corners where it turns by more than `turn` radians */
export function sidesOf(ring, turn = Math.PI / 5) {
  const r = open(ring), n = r.length;
  const heading = (i) => Math.atan2(r[(i + 1) % n][1] - r[i][1], r[(i + 1) % n][0] - r[i][0]);
  const corner = (i) => { const d = heading(i) - heading((i - 1 + n) % n); return Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) > turn; };
  const corners = [...Array(n).keys()].filter(corner);
  if (corners.length < 2) return [[...r, r[0]]];
  return corners.map((c, k) => { const end = corners[(k + 1) % corners.length], run = [r[c]]; for (let i = c; i !== end;) { i = (i + 1) % n; run.push(r[i]); } return run; });
}

export const lengthOf = (pts) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

const insideRing = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > z) !== (r[j][1] > z) && x < ((r[j][0] - r[i][0]) * (z - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
const insidePolygon = ([outer, ...holes], x, z) => insideRing(outer, x, z) && !holes.some((h) => insideRing(h, x, z));

/**
 * The river bed across a line: from `centre` along the unit vector `u`, the run of the viewer's water and green (its
 * grassy banks) that holds the water nearest the centre. Returns { from, to } in metres along u (0 at the centre), or
 * null. Read off city.json (waterAreas; green), so it is the bed the viewer draws.
 */
export function bedAcross(city, centre, u, reach = 45, step = 0.5) {
  const at = (t) => [centre[0] + u[0] * t, centre[1] + u[1] * t];
  const wet = (t) => (city.waterAreas ?? []).some((p) => insidePolygon(p, ...at(t)));
  const green = (t) => (city.green ?? []).some((g) => insidePolygon(g.rings, ...at(t)));
  let w = null; for (let d = 0; d <= reach && w === null; d += step) { if (wet(d)) w = d; else if (wet(-d)) w = -d; }
  if (w === null) return null;
  const inBed = (t) => wet(t) || green(t);
  let from = w, to = w; while (from - step > -reach && inBed(from - step)) from -= step; while (to + step < reach && inBed(to + step)) to += step;
  return { from, to };
}

/**
 * A railing along `pts` (world [x, z]), standing on the ground: posts every `every` metres, a top rail, and either
 * bars (`bars`: their spacing) or a closed infill (`infill`: a colour, for lattice or cast panels seen from afar).
 * F: a frame in world metres (kit.frame({ x: 0, z: 0, angle: 0 })); ground(x, z): the height of the street.
 */
export function railing(F, ground, pts, { h = 1.1, colour, every = 2.5, post = 0.12, rail = 0.08, bars = 0, infill = null, bar = 0.035, lift = 0.15 }) {
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.05) continue;
    const ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l, rot = Math.atan2(-uz, ux);
    const ya = ground(...a) + lift, yb = ground(...b) + lift;
    F.beam([a[0], ya + h, a[1]], [b[0], yb + h, b[1]], rail, colour);
    F.beam([a[0], ya + 0.12, a[1]], [b[0], yb + 0.12, b[1]], rail * 0.8, colour);
    const nPosts = Math.max(1, Math.round(l / every));
    for (let k = 0; k <= nPosts; k++) { if (i > 1 && k === 0) continue; const s = (k / nPosts) * l, y = ya + ((yb - ya) * s) / l; F.box(post, h, post, a[0] + ux * s, y, a[1] + uz * s, colour, rot); }
    if (infill) F.box(l, h - 0.2, 0.03, (a[0] + b[0]) / 2, (ya + yb) / 2 + 0.12, (a[1] + b[1]) / 2, infill, rot);
    else if (bars) { const m = Math.floor(l / bars); for (let k = 1; k < m; k++) { const s = (k / m) * l, y = ya + ((yb - ya) * s) / l; F.box(bar, h - 0.12, bar, a[0] + ux * s, y + 0.12, a[1] + uz * s, colour, rot); } }
  }
}

/** a parapet (a low wall) along `pts`: `t` thick, `h` high from the street */
export function parapet(F, ground, pts, { h = 1.0, t = 0.45, colour, cap = null, lift = 0.15 }) {
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.05) continue;
    const rot = Math.atan2(-(b[1] - a[1]) / l, (b[0] - a[0]) / l), y = Math.min(ground(...a), ground(...b)) + lift - 0.3;
    F.box(l + t * 0.5, h + 0.3, t, (a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, colour, rot);
    if (cap) F.box(l + t * 0.5 + 0.06, 0.1, t + 0.1, (a[0] + b[0]) / 2, y + h + 0.3, (a[1] + b[1]) / 2, cap, rot);
  }
}

/** a kerb (the deck's edge, a little above the street) along `pts`, `w` wide */
export function kerb(F, ground, pts, { w = 0.5, colour, h = 0.15 }) {
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 0.05) continue;
    const rot = Math.atan2(-(b[1] - a[1]) / l, (b[0] - a[0]) / l), y = Math.min(ground(...a), ground(...b)) - 0.3;
    F.box(l + w * 0.5, h + 0.3, w, (a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, colour, rot);
  }
}

/** a lamp post: a mast `h` high and a lantern on top */
export function lamp(F, ground, [x, z], { h = 4, mast, light, r = 0.06, lantern = 0.22 }) {
  const y = ground(x, z) + 0.15;
  F.cylinder(r, h, x, y, z, mast, 6);
  F.cylinder(lantern, lantern * 1.6, x, y + h, z, light, 6, lantern * 0.6);
}

/** points along a straight line from a to b, every `step` metres (both ends included) */
export function along(a, b, step) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / step));
  return Array.from({ length: n + 1 }, (_, k) => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
}
