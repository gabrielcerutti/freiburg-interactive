// The Hildaturm: the lookout tower on the spur of the Lorettoberg (Wiehre), built in 1886 in the shape of a medieval
// keep to remember the day Princess Hilda of Nassau, newly married to the hereditary grand duke Friedrich of Baden,
// made her entry into Freiburg. Against its north side stands a curved one-storey building with battlements, already
// in the photograph of 1898, its flat roof a terrace (today under a glazed veranda).
//
// Where it stands: OpenStreetMap's outline of the tower (way 194516198, man_made=tower, tower:type=observation,
// height=22.6, start_date=1886, architect=Franz Gerteis) is a block about 6.2 × 5.3 m with a half-round bulge on its
// west side, the stair turret. The curved building is its own outline (way 126094819, building=yes, no name, no
// height), rounded at both ends, about 14 × 8.5 m, running along the tower's north face. The German Wikipedia's
// coordinates (47.979472 N, 7.837889 E, on the redirect «Hildaturm») fall inside the tower's outline.
//
// The heights: 22.6 m in all and the viewing platform at 19.86 m (German Wikipedia, «Lorettoberg (Freiburg im
// Breisgau)»; Wikidata gives the same 22.6). The 22.6 m are taken to the top of the stair turret's lantern, the
// highest point in the photos, and the platform to the floor behind the battlements.
//
// How it is made, read off photos on Wikimedia Commons (Joergens.mi, June 2009, from the north; Klemens Maier, April
// 2021; the plate of 1898 in «Freiburg im Breisgau. Die Stadt und ihre Bauten»; a postcard of about 1906): a sandstone
// shaft; above a string course an upper storey with a triple window on each face, a frieze of small arches under the
// battlements, a pinnacle at each corner. The stair turret stands out from the west face on a corbel at about two
// thirds of the height (the photos; OSM's outline carries it down to the ground) and ends in an eight-sided glazed
// lantern under a flat cap. A wooden balcony with a lean-to roof hangs on the east face. The curved building: walls of
// rusticated sandstone, a door in the middle of its rounded north front, windows with brown shutters either side, a
// cornice and battlements.
//
// ASSUMED (no source gives them): every height but the two above — the string course at 16.5 m, the battlements, the
// turret's corbel and lantern; the windows on the faces not photographed (each face is given the north face's); the
// size and height of the balcony; the curved building's height (wall 3.8 m, battlements to 5 m) and its openings
// round the back; the veranda's height; the colours. That the curved building was built with the tower in 1886: the
// 1898 plate shows it, no source dates it. Left out: the gargoyles, the chimney, the fence, and the low building west
// of the tower (way 194516222), which stays an ordinary house.
//
// The model is the tower as it is today at every stop from 1886. The plate of 1898 and the postcard of about 1906 show
// the stair turret with a tall pointed spire and the curved building's roof as an open terrace; when the spire gave way
// to today's flat-capped lantern and the veranda was built was not found. The card says so.

import * as THREE from 'three';
import { KIND } from '../kit.js';

const HEIGHT = 22.6; // de.wikipedia «Lorettoberg (Freiburg im Breisgau)»: «der etwa 22,6 Meter hohe Hildaturm»; Wikidata Q67772790: 22.6 m; OSM height=22.6
const PLATFORM = 19.86; // de.wikipedia, the same section: «die 19,86 Meter hohe Aussichtsplattform»

export const PLACE = {
  key: 'hildaturm',
  name: 'Hildaturm',
  localName: 'Hilda Tower',
  kind: 'building',
  built: { from: 1886 }, // de.wikipedia: «der … Hildaturm aus dem Jahr 1886»; Wikidata: inception 1886; OSM start_date=1886
  since: 1886,
  coordinates: [47.979472, 7.837889], // de.wikipedia, the redirect «Hildaturm» (47°58′46.1″ N, 7°50′16.4″ E); inside OSM's outline of the tower
  osm: 'w194516198',
  checks: { height: HEIGHT },
  sources: [
    'German Wikipedia, «Lorettoberg (Freiburg im Breisgau)» (revision of 14 October 2026), section «Bauwerke»: «Auf dem Bergsporn nördlich des Gipfels steht der etwa 22,6 Meter hohe Hildaturm aus dem Jahr 1886. Er ist im Stil eines mittelalterlichen Bergfrieds errichtet und soll an den Tag erinnern, an dem Hilda von Nassau, die letzte Großherzogin von Baden, nach ihrer Heirat mit dem badischen Erbgroßherzog Friedrich II. in Freiburg einzog. In den Sommermonaten kann die 19,86 Meter hohe Aussichtsplattform an ausgewählten Wochentagen bestiegen werden.» The redirect «Hildaturm» carries the coordinates 47°58′46.1″ N, 7°50′16.4″ E',
    'Badischer Architekten- und Ingenieur-Verein (ed.), «Freiburg im Breisgau. Die Stadt und ihre Bauten», Freiburg 1898, pp. 496–497 (the text on archive.org, «freiburgimbreisg00badi»; the plate «Hildathurm auf dem Lorettoberg» on Wikimedia Commons, «Freiburg Bauten b 496 2», public domain): «der Hildathurm …, der zur Erinnerung an den Tag errichtet wurde, an welchem die Prinzessin Hilda von Nassau als Neuvermählte des Erbgrossherzogs Friedrich von Baden ihren feierlichen Einzug in die Stadt Freiburg hielt»; the plate: the tower with its spired stair turret, and the curved building with battlements in front of it',
    'Wikidata, Q67772790 «Hildaturm»: «Aussichtsturm in Form eines mittelalterlichen Bergfrieds»; height 22.6 m; inception 1886; named after Hilda of Nassau; architect Franz Gerteis (Q117037442); address Kapellenweg 8c',
    'hildaturm.de: open from April to September on Tuesday, Thursday and Sunday afternoons; a sketch map placing the tower on the Kapellenweg south of the Schloss-Café',
    'OpenStreetMap, way 194516198 (man_made=tower, tower:type=observation, tower:construction=stone, height=22.6, start_date=1886, architect=Franz Gerteis, name=Hildaturm) and way 126094819 (building=yes, the curved building against its north face): where the model stands',
    'Wikimedia Commons, «Hildaturm (Freiburg)» (Joergens.mi, 6 June 2009, CC BY-SA 3.0): the tower and the curved building from the north — the battlements, corner pinnacles, the triple window, the stair turret and its lantern, the wooden balcony, the curved front with its door and shuttered windows, the glazed veranda on its roof',
    'Wikimedia Commons, «Landappbw 404878 1817 Hildaturm Freiburg» (Klemens Maier, April 2021, CC0): the stair turret corbelled out from the wall at about two thirds of the height, its eight-sided lantern',
    'Wikimedia Commons, «PK1 1667» (postcard, about 1906, photographer unknown, public domain): the tower above the vineyards of the Lorettoberg, its stair turret with a pointed spire',
  ],
  assumptions: [
    'that the 22.6 metres reach the top of the stair turret’s lantern, and that the 19.86 metres are the floor behind the battlements',
    'every other height: the string course, the arcade frieze, the battlements and pinnacles, the turret’s corbel and lantern, the balcony',
    'the windows on the faces not seen in the photos: each is given those of the north face',
    'the curved building: its height, its battlements, its openings round the back, the veranda on its roof; that it was built with the tower in 1886 (the plate of 1898 shows it)',
    'where the stair turret begins: the photos show it corbelled out at about two thirds of the height, where OpenStreetMap’s outline carries it to the ground',
    'the tower is shown as it is today at every stop: before 1906 or so its stair turret had a pointed spire, and the terrace had no veranda',
    'the colours of the sandstone, the wood and the glass; left out: the gargoyles, the chimney, the fence and the low building to the west',
  ],
  card: {
    title: 'Hildaturm',
    years: '1886',
    text: [
      'A lookout tower of red sandstone on the spur of the Lorettoberg, built in 1886 in the shape of a medieval keep. It remembers the day Princess Hilda of Nassau, newly married to the hereditary grand duke Friedrich of Baden, made her entry into Freiburg; she became the last grand duchess of Baden. Wikidata and OpenStreetMap name Franz Gerteis as its architect.',
      'It is 22.6 metres tall, and its viewing platform, behind the battlements, is 19.86 metres up; in summer it is open on a few afternoons a week. A stair turret stands out from its west side and ends in a small glazed lantern; a wooden balcony hangs on its east side. Against its north side stands a curved building of one storey with battlements of its own, its roof a terrace looking over the city.',
      'The book on Freiburg’s buildings of 1898 counted it among the city’s monuments: «one of those points in the landscape of the town that stay most firmly in the memory».',
      'Only the year, the height of the tower and of its platform come from sources. The other heights, the windows on the sides not photographed and the curved building are read off photos by eye. The model shows the tower as it is today: around 1900 its stair turret carried a tall pointed spire and the terrace was open, and when that changed was not found.',
    ],
  },
};

const BELOW = 3; // (walls carried on under the ground of the slope)
const H = { course: 16.5, frieze: 19.2, parapet: 20.45, merlon: 21.1, pinnacle: 21.9, corbel: 13.2, turret: 14.2, lantern: 21.35, cap: 22.35 };
const BASE = { wall: 3.8, terrace: 4.2, parapet: 4.55, merlon: 5.0, veranda: 6.6 };
const OPENING = 'OPENING', STONE = '#9e5f4b', DARK = '#8b5242', TRIM = '#b06e59', WOOD = '#86684a', ROOF = '#6d7674', GLASS = '#8fa3a8', POST = '#c8b38c', SHUTTER = '#5a4333';

export function build(kit, parts) {
  const tower = parts.find((b) => b.id === PLACE.osm)?.rings[0];
  if (!tower) throw new Error('Hildaturm: OSM outline missing from city.json');
  const base = parts.find((b) => b.id === 'w126094819')?.rings[0];
  const c = [tower.reduce((s, p) => s + p[0], 0) / tower.length, tower.reduce((s, p) => s + p[1], 0) / tower.length];
  const T = kit.frame({ x: c[0], z: c[1], angle: 0, kind: KIND.STONE }); // (x east, z south, as the world; origin on the tower)
  const loc = (p) => [p[0] - c[0], p[1] - c[1]];
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

  // 1. the tower's square: the two long faces of OSM's outline (north and south) give its four corners; the points
  //    standing out west of them are the stair turret, a circle through them
  const ring = tower.map(loc), n = ring.length, edges = ring.map((p, i) => [p, ring[(i + 1) % n]]);
  const long = edges.filter(([a, b]) => len(a, b) > 5.5);
  if (long.length !== 2) throw new Error('Hildaturm: the tower’s outline is not the block it was');
  const sq = [long[0][0], long[0][1], long[1][0], long[1][1]]; // (round the block, in the outline's order)
  const mid4 = sq.reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4], [0, 0]); // (the block's middle)
  const faces = sq.map((a, i) => [a, sq[(i + 1) % 4]]);
  const outward = ([a, b]) => { const d = [(b[0] - a[0]) / len(a, b), (b[1] - a[1]) / len(a, b)], o = [d[1], -d[0]]; const m = [(a[0] + b[0]) / 2 - mid4[0], (a[1] + b[1]) / 2 - mid4[1]]; return o[0] * m[0] + o[1] * m[1] > 0 ? o : [-o[0], -o[1]]; };
  // (the face the turret stands on, and where along it and how far out the bulge reaches)
  const west = faces.reduce((f, g) => (outward(g)[0] < outward(f)[0] ? g : f));
  const wd = [(west[1][0] - west[0][0]) / len(...west), (west[1][1] - west[0][1]) / len(...west)], wo = outward(west);
  const outOf = (p) => (p[0] - west[0][0]) * wo[0] + (p[1] - west[0][1]) * wo[1];
  const bulge = ring.filter((p) => outOf(p) > 0.25);
  if (bulge.length < 3) throw new Error('Hildaturm: the stair turret is missing from the outline');
  const along = bulge.map((p) => (p[0] - west[0][0]) * wd[0] + (p[1] - west[0][1]) * wd[1]), out = bulge.map(outOf);
  const half = (Math.max(...along) - Math.min(...along)) / 2, sag = Math.max(...out), mid = (Math.max(...along) + Math.min(...along)) / 2;
  const tr = Math.min(1.3, (half * half + sag * sag) / (2 * sag)), tOff = sag - tr; // (its radius, and its middle's distance out from the face)
  const turret = [west[0][0] + wd[0] * mid + wo[0] * tOff, west[0][1] + wd[1] * mid + wo[1] * tOff];

  // 2. the shaft, the string course, the upper storey, the frieze and the battlements
  const grown = (pts, d) => pts.map(([x, z]) => { const v = [x - mid4[0], z - mid4[1]], l = Math.hypot(...v) || 1; return [x + (v[0] / l) * d * Math.SQRT2, z + (v[1] / l) * d * Math.SQRT2]; }); // (the corners pushed out along the diagonals: the faces move out by about d)
  T.prism(sq, -BELOW, H.course, STONE);
  T.prism(grown(sq, 0.1), H.course, H.course + 0.22, TRIM);
  T.prism(grown(sq, 0.06), H.course + 0.22, H.frieze, STONE);
  T.prism(grown(sq, 0.22), H.frieze, H.parapet, TRIM); // (the arcade frieze stands out, and the battlements on it)
  T.prism(grown(sq, 0.2), H.parapet, PLATFORM + 0.02, DARK); // (the platform's floor, inside the parapet)
  for (const f of faces) {
    const [a, b] = f, L = len(a, b), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o = outward(f), rot = Math.atan2(-d[1], d[0]);
    const at = (t, off) => [a[0] + d[0] * t + o[0] * off, a[1] + d[1] * t + o[1] * off];
    // the parapet: a low wall round the platform, with merlons on it
    const p = at(L / 2, 0.02);
    T.box(L + 0.44, PLATFORM + 0.9 - H.parapet, 0.4, p[0], H.parapet, p[1], TRIM, rot);
    const k = Math.floor((L - 0.4) / 0.9);
    for (let i = 0; i <= k; i++) { const q = at(0.2 + ((L - 0.4) * i) / k, 0.02); T.box(0.5, H.merlon - PLATFORM - 0.9, 0.4, q[0], PLATFORM + 0.9, q[1], TRIM, rot); }
    // the openings: a triple window in the upper storey, two narrow windows in the shaft below
    const pane = (t, y, w, h, off = 0.08) => { const q = at(t, off); T.panel(w, h, q[0], y, q[1], Math.atan2(-o[1], o[0]), OPENING); };
    if (f === west) continue; // (the stair turret stands in front of the west face's middle)
    for (const s of [-0.6, 0, 0.6]) pane(L / 2 + s, H.course + 0.75, 0.42, 1.6);
    pane(L / 2, 11.6, 0.42, 1.15); pane(L / 2, 6.8, 0.42, 1.0);
  }
  // the pinnacles at the corners
  for (const q of grown(sq, 0.15)) { T.box(0.7, H.pinnacle - H.parapet, 0.7, q[0], H.parapet, q[1], TRIM); T.pyramid(0.5, 0.6, q[0], H.pinnacle, q[1], TRIM, 4, Math.PI / 4); }

  // 3. the stair turret: corbelled out from the west face, up past the battlements, with its glazed lantern
  T.cylinder(tr, H.turret - H.corbel, turret[0], H.corbel, turret[1], TRIM, 8, tr * 1.0);
  T.cylinder(0.25, H.turret - H.corbel - 0.01, turret[0], H.corbel - 0.9, turret[1], TRIM, 8, tr * 0.95);
  T.cylinder(tr, H.lantern - H.turret, turret[0], H.turret, turret[1], STONE, 8);
  T.cylinder(tr + 0.12, 0.2, turret[0], H.lantern - 0.2, turret[1], TRIM, 8);
  T.cylinder(tr * 0.92, H.cap - H.lantern, turret[0], H.lantern, turret[1], TRIM, 8);
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI * 2 * (i + 0.5)) / 8, r = tr * 0.92 * Math.cos(Math.PI / 8) + 0.03;
    T.panel(tr * 0.55, H.cap - H.lantern - 0.35, turret[0] + r * Math.cos(a), H.lantern + 0.15, turret[1] - r * Math.sin(a), a, OPENING);
  }
  T.cylinder(tr * 1.12, HEIGHT - H.cap, turret[0], H.cap, turret[1], ROOF, 8);

  // 4. the wooden balcony on the east face, under a lean-to roof
  const east = faces.reduce((f, g) => (outward(g)[0] > outward(f)[0] ? g : f));
  {
    const [a, b] = east, L = len(a, b), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o = outward(east), rot = Math.atan2(-d[1], d[0]);
    const north = d[1] < 0 ? L * 0.68 : L * 0.32; // (towards the north end of the face, as in the photo)
    const q = [a[0] + d[0] * north + o[0] * 0.65, a[1] + d[1] * north + o[1] * 0.65];
    T.box(2.0, 1.1, 1.3, q[0], 10.8, q[1], WOOD, rot);
    T.panel(1.8, 1.3, q[0] + o[0] * 0.66, 11.9, q[1] + o[1] * 0.66, Math.atan2(-o[1], o[0]), OPENING);
    for (const s of [-0.95, 0.95]) T.beam([q[0] + d[0] * s + o[0] * 0.6, 11.9, q[1] + d[1] * s + o[1] * 0.6], [q[0] + d[0] * s + o[0] * 0.6, 13.3, q[1] + d[1] * s + o[1] * 0.6], 0.12, WOOD);
    // (the roof: a slab along the wall, tilted down outwards; local z is the outward side when (−d_z, d_x) is)
    const s = Math.sign(o[0] * -d[1] + o[1] * d[0]) || 1;
    const g = new THREE.BoxGeometry(2.4, 0.1, 1.75).rotateX(s * 0.45).rotateY(rot).translate(q[0] + o[0] * 0.15, 13.6, q[1] + o[1] * 0.15);
    T.put(g, ROOF);
  }

  // 5. the curved building against the north face: walls, cornice, battlements, door and shuttered windows, and the
  //    glazed veranda on its terrace
  if (base) {
    const b = base.map(loc), m = b.length;
    const towerDist = (p) => Math.min(...faces.map(([a, e]) => { const L2 = len(a, e) ** 2, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * (e[0] - a[0]) + (p[1] - a[1]) * (e[1] - a[1])) / L2)); return Math.hypot(p[0] - a[0] - t * (e[0] - a[0]), p[1] - a[1] - t * (e[1] - a[1])); }));
    const mc = b.reduce((s, p) => [s[0] + p[0] / m, s[1] + p[1] / m], [0, 0]);
    const shrink = (d) => b.map(([x, z]) => { const l = Math.hypot(x - mc[0], z - mc[1]) || 1; return [x - ((x - mc[0]) / l) * d, z - ((z - mc[1]) / l) * d]; });
    T.prism(b, -BELOW, BASE.wall, STONE);
    T.prism(shrink(-0.1), BASE.wall, BASE.wall + 0.18, TRIM);
    T.prism(b, BASE.wall + 0.18, BASE.terrace, STONE);
    // (walking round the outline: a point and the way out at every `s` metres; the outline's turning sense says which side is out)
    const area = b.reduce((s, p, i) => { const q = b[(i + 1) % m]; return s + p[0] * q[1] - q[0] * p[1]; }, 0);
    const cum = [0]; for (let i = 0; i < m; i++) cum.push(cum[i] + len(b[i], b[(i + 1) % m]));
    const total = cum[m];
    const walk = (s) => {
      s = ((s % total) + total) % total; let i = 0; while (cum[i + 1] < s) i++;
      const a = b[i], e = b[(i + 1) % m], L = len(a, e), t = (s - cum[i]) / L, d = [(e[0] - a[0]) / L, (e[1] - a[1]) / L];
      const o = area > 0 ? [d[1], -d[0]] : [-d[1], d[0]];
      return { p: [a[0] + (e[0] - a[0]) * t, a[1] + (e[1] - a[1]) * t], d, o };
    };
    for (let s = 0; s < total; s += 1.0) {
      const { p, d } = walk(s + 0.5); if (towerDist(p) < 0.6) continue;
      const rot = Math.atan2(-d[1], d[0]);
      T.box(1.05, BASE.parapet - BASE.terrace, 0.38, p[0], BASE.terrace, p[1], TRIM, rot);
      T.box(0.5, BASE.merlon - BASE.parapet, 0.38, p[0], BASE.parapet, p[1], TRIM, rot);
    }
    // the door at the northmost point of the front, windows with shutters either side of it, every 3.4 m round
    let sDoor = 0, zMin = Infinity;
    for (let s = 0; s < total; s += 0.1) { const { p } = walk(s); if (p[1] < zMin) { zMin = p[1]; sDoor = s; } }
    for (let k = -4; k <= 4; k++) {
      const { p, o } = walk(sDoor + k * 3.4); if (towerDist(p) < 2.0) continue;
      const face = Math.atan2(-o[1], o[0]), at = (off) => [p[0] + o[0] * off, p[1] + o[1] * off];
      const q = at(0.06);
      if (k === 0) { T.panel(1.5, 2.7, q[0], 0, q[1], face, OPENING); continue; }
      T.panel(1.2, 2.1, q[0], 0.8, q[1], face, OPENING);
      const d = [-o[1], o[0]];
      for (const side of [-1, 1]) { const r = [q[0] + d[0] * side * 0.95 + o[0] * 0.02, q[1] + d[1] * side * 0.95 + o[1] * 0.02]; T.panel(0.62, 2.1, r[0], 0.8, r[1], face, SHUTTER); }
    }
    // the veranda: glass on a light frame, set back from the battlements, under a flat roof
    const glass = shrink(1.0);
    T.prism(glass, BASE.terrace, BASE.veranda, GLASS);
    T.prism(shrink(0.75), BASE.veranda, BASE.veranda + 0.16, ROOF);
    // (its wooden posts, about every 1.6 m round, where the glass is not against the tower)
    let run = 0;
    glass.forEach((p, i) => {
      const q = glass[(i + 1) % glass.length], L = len(p, q);
      for (let t = (1.6 - run) % 1.6; t < L; t += 1.6) {
        const x = p[0] + ((q[0] - p[0]) * t) / L, z = p[1] + ((q[1] - p[1]) * t) / L;
        if (towerDist([x, z]) > 0.8) T.box(0.14, BASE.veranda - BASE.terrace, 0.14, x, BASE.terrace, z, POST);
      }
      run = (run + L) % 1.6;
    });
  }

  return { anchor: c, top: HEIGHT };
}
