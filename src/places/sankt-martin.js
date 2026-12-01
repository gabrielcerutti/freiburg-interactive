// Sankt Martin, the church of the Franciscans on the Rathausplatz: the choir of 1286, the nave of 1318, the tower of
// 1892–93; burnt out in the raid of 27 November 1944 and rebuilt in 1949–51.
//
// How it is made:
//   - The nave with the choir, the buttresses round the choir, the stair turret in the north corner of the choir and
//     the two low buildings against the choir are OpenStreetMap's building:parts of the church (way 106951792), drawn
//     with the heights OSM gives (src/buildings.js).
//   - The two aisles are drawn by hand on OSM's outlines, with lean-to roofs against the nave: OSM gives them the
//     whole church's height of 34 m and a flat top, which they do not have (the photos; the book of 1898: «eine
//     dreischiffige … Basilika», the aisles lower than the nave). Their parts are given that height here too, so
//     that the ruin of 1944 is drawn at it.
//   - By hand, after the book of 1898 (Kempf, pp. 348–351) and the photos (listed in `sources`): the west front with
//     the two «plumpen Strebepfeiler» and the portal of 1719, the tall window over it and the two lancets in the
//     gable; the two-light windows of the aisles («Die Fenster sind zweitheilig»), the round windows of the
//     clerestory («die Rundfenster im Obergaden»), the tall windows of the choir between its buttresses.
//   - The tower, in its years (kit.during): none before 1893 («Ehedem besass die Kirche nur einen bescheidenen
//     Dachreiter mit zwei Glöckchen»: that small turret on the ridge, with a bulbous cap, as the lithograph of the
//     church before 1845 in the book of 1898 shows it); from 1893 the
//     shaft on OSM's outline of the tower, its belfry above the nave's ridge; until the raid, the top the book
//     describes — «vier geschweiften Giebeln», a three-light window in each, «der circa 26 m hohe Helm» of eight
//     sides, «durch eine Laterne unterbrochen», a gilt ball and a cross, 60 m in all; after the rebuilding a flat
//     pyramid roof, and from 1975 the steeper one of today (German Wikipedia; OSM: pyramidal, 6 m, to 34 m).
//
// ASSUMED: the aisles' heights (8.5 m at the outer wall, 12 m against the nave); the size and place of every
// opening; the tower's storeys and windows, the height its shaft stops at (28 m, where OSM's roof begins) and that
// the shaft of 1893 is the one standing today; the shape of the curved gables, the helm's and the lantern's
// proportions (after the plate of 1898); the roof turret's size and place; the flat pyramid of 1951–75 (2.5 m); the
// shades; the west gable drawn as today at every stop (in 1898 it had three lancets and a round window). Not drawn:
// the statues of the portal, the remains of the cloister.

import * as THREE from 'three';
import { KIND } from '../kit.js';
import { orientedBox } from '../buildings.js';

const NAVE = 'w550988481', TOWER = 'w251679089', AISLES = ['w1534650827', 'w1534650828'];
const AISLE = { out: 8.5, in: 12 }; // (ASSUMED: the aisles' eaves at the outer wall, and where their roof meets the nave)
const T_SHAFT = 28, T_TOP = 60, T_GABLE = 31, T_HELM = 34; // (the book: 60 m in all, «circa 26 m» of helm over the gables)
const OPENING = 'OPENING', WALL = '#efe9df', TRIM = '#c98a74', LEAD = '#7c8287', DARK = '#5d6066', COPPER = '#5fa79b', GOLD = '#c9a548', TILE = '#a0675a';

export const PLACE = {
  key: 'sankt-martin',
  name: 'Sankt Martin',
  localName: 'St. Martin’s Church',
  kind: 'church',
  built: { from: 1286, to: 1318, rebuilt: [1949, 1951] }, // de: «Im Jahre 1286 wurde der Chorbau vollendet. Das Langhaus wurde erst 1318 fertiggestellt»; «in den Jahren 1949–1951 wieder aufgebaut»
  war: { state: 'ruin', rebuilt: 1951, source: 'German Wikipedia, «St. Martin (Freiburg-Altstadt)»: «Die neugotische Ausstattung ging beim Fliegerangriff auf Freiburg am 27. November 1944 verloren: Durch Phosphorbomben geriet die Kirche in Brand und der Turmhelm stürzte in das Kirchenschiff. Das ausgebrannte Gebäude wurde in den Jahren 1949–1951 wieder aufgebaut und am Martinstag 1951 neu geweiht»' },
  coordinates: [47.996243, 7.850026], // Wikidata, Q130173 (coordinate location)
  osm: NAVE,
  checks: { height: T_TOP }, // (the tower of 1893 with its helm: the book of 1898)
  sources: [
    'German Wikipedia, «St. Martin (Freiburg-Altstadt)»: built for the Franciscans, who were given the chapel of St. Martin in 1246; «Im Jahre 1286 wurde der Chorbau vollendet. Das Langhaus wurde erst 1318 fertiggestellt»; the baroque portal of 1719 on the west side «auf dessen Giebel eine Immaculata-Statue zwischen den beiden Ordensheiligen Franz von Assisi und Antonius von Padua steht»; in 1845 friary buildings in the south and part of the cloister pulled down to make the Rathausplatz; «die Errichtung des Kirchturms in den Jahren 1890–1893 durch den Freiburger Architekten Max Meckel. Bis dahin hatte die Kirche als Bettelordenskirche nur einen Dachreiter»; burnt on 27 November 1944, «der Turmhelm stürzte in das Kirchenschiff»; rebuilt 1949–1951; in 1974/75 «das flache Pyramidendach des Wiederaufbaus wurde durch eine steilere Pyramidenform ersetzt»; inside «eine Länge von 65 m … 17,50 m breit … beim Langschiff eine Höhe von knapp 12 m»; lancet windows «mit einfachem Maßwerk in den Seitenschiffen sowie einem hohen Fenster in der Westfront»',
    'Badischer Architekten- und Ingenieur-Verband (ed.), «Freiburg im Breisgau. Die Stadt und ihre Bauten», Freiburg 1898, pp. 347–351 (the transcription on German Wikisource): «Das kleine Glockenthürmchen, das ehemals auf dem Dache sich befand, wurde zweimal herabgeschossen»; the portal «und die beiden Pfeiler des Westgiebels» of 1717–19; «eine dreischiffige, siebenjochige gothische Basilika mit langgestrecktem, in drei Seiten des Achtecks geschlossenem Chor»; the spiral stair in the north corner of the choir, the sacristy of 1708 against its south side, the Marienkapelle on the north, «Hinter dem südlichen Seitenschiff steht das Thurmgebäude»; inside the nave 9.30 m wide, 41.30 m long and 17.50 m high, the aisles 11.60 m high, the choir 21.20 m long, 9.20 m wide, 15.15 m high; «Die Fenster sind zweitheilig»; the light of the nave from the aisles’ windows «und durch die Rundfenster im Obergaden»; the tower of 1892–93 by Baer and Meckel «erhebt sich 60 m hoch bei der südlichen Chorecke hinter dem Seitenschiff», on a square of 6.30 m, four storeys outside, the bells 26.60 m above the ground in the storey over the nave’s ridge; «Er schliesst mit vier geschweiften Giebeln ab, über denen der circa 26 m hohe Helm beginnt. Unter den Giebelkanten zieht sich ein reich gegliederter Bogenfries her und in jedem Giebeldreieck öffnet sich ein dreitheiliges Fenster. Der Helm hat einen achteckigen Querschnitt, ist mit Bleitafeln gedeckt und wird durch eine Laterne unterbrochen»; a gilt copper ball with an iron cross and a weathercock',
    'Wikidata, Q130173: coordinates 47.996243 N, 7.850026 E',
    'Wikimedia Commons, «St. Martin am Rathausplatz Freiburg 04» (Giftzwerg 88, 2023, CC BY-SA 4.0): the west front — the two sandstone buttresses, the portal with its statues, the tall window, the lancets in the gable, the aisles’ fronts and the south aisle’s windows',
    'Wikimedia Commons, «Freiburg: Martinskirche und Rathaus, von der Kreuzblume» (Willy Pragher, 10 August 1963, Landesarchiv Baden-Württemberg, Staatsarchiv Freiburg W 134 Nr. 049961, CC BY 4.0): the rebuilt church from the Minster’s spire — the long roof, the choir, the tower with its twin belfry openings under the flat pyramid of the rebuilding',
    'Wikimedia Commons, «Freiburg Bauten b 345» (the plate «St. Martins-Kirche» in the book of 1898, public domain): the church from the south-west with the tower of 1893 — its twin belfry openings, the curved gables with pinnacles at the corners, the eight-sided spire broken by a lantern; the west front with three lancets and a round window in its gable, the round windows of the clerestory, the aisles’ windows and lean-to roofs',
    'Wikimedia Commons, «Freiburg Bauten b 343» (the lithograph «Kirche und Kloster St. Martin bis zum Jahre 1845» in the book of 1898, public domain): the church before its tower, a small turret with a bulbous cap on the nave’s ridge',
    'OpenStreetMap, way 106951792 (building=church, height=34, building:colour=white, roof:colour=rosybrown) and its building:parts: the nave with the choir (way 550988481: height 20, gabled, roof 6 m), the tower (way 251679089: height 34, pyramidal, roof 6 m, roof:colour lightseagreen), the stair turret (way 551122512), nine buttresses (14 m), two low buildings against the choir, the two aisles (ways 1534650827 and 1534650828, mapped 34 m high and flat)',
  ],
  assumptions: [
    'the aisles’ heights: 8.5 m at their outer walls, 12 m where their roofs meet the nave (OpenStreetMap maps them 34 m high and flat, which they are not)',
    'the size and place of every window and door, beyond what the photos show of the west front and the south side',
    'the tower’s storeys and openings; that its shaft stops at 28 m, where OpenStreetMap’s roof begins, and that the shaft built in 1893 is the one standing today',
    'the shape of the curved gables and the proportions of the helm and its lantern, after the book’s description and its plate of 1898',
    'the flat pyramid roof of 1951–75: its height (2.5 m) and colour',
    'the roof turret of before 1893: its size and where along the ridge it stood, after a lithograph of the church before 1845',
    'the west gable is drawn as it is today at every stop: in 1898 it had three lancets and a round window',
    'the shades of the plaster, the sandstone, the tiles, the lead and the copper; left out: the statues of the portal, the remains of the cloister',
  ],
  card: {
    title: 'Sankt Martin',
    years: 'choir 1286 · nave 1318 · tower 1893 · rebuilt 1949–51',
    text: [
      'The church of the Franciscan friars, who were given the old chapel of St. Martin here in 1246. The long choir was finished in 1286, the nave in 1318: a plain preaching church, as the mendicant orders built them, a basilica of three aisles and seven bays. Its north aisle widens towards the east because the town would not let the friars buy more land.',
      'In 1719 it was given a baroque portal on its west front, with Our Lady between Francis of Assisi and Anthony of Padua, and two heavy buttresses. In 1845 part of the friary and its cloister was pulled down to make the Rathausplatz.',
      'For six hundred years it had only a small roof turret with two bells. The tower came in 1892–93, designed by Max Meckel: 60 metres high, with four curved gables and an eight-sided spire of lead with a lantern. In the raid of 27 November 1944 the church burned and the spire fell into the nave. It was rebuilt in 1949–51, the tower with a flat pyramid roof, made steeper in 1974–75. The model shows each in its years.',
      'The sources disagree on the nave: the book of 1898 gives it 17.5 metres high inside, the German Wikipedia today almost 12, and OpenStreetMap puts its roof ridge at 20. The aisles’ heights, the openings, the tower’s storeys, the shape of its old top and the little roof turret of before 1893 are read off photos, old plates and the book’s description.',
    ],
  },
};

export function build(kit, parts) {
  const nave = parts.find((b) => b.id === NAVE), tower = parts.find((b) => b.id === TOWER), aisles = parts.filter((b) => AISLES.includes(b.id));
  if (!nave || !tower || aisles.length !== 2) throw new Error('Sankt Martin: OSM parts missing from city.json');
  for (const a of aisles) a.height = AISLE.in; // (see the top: OSM's 34 m are the whole church's; the ruin is drawn from this)

  // 1. what OSM draws well: the nave with the choir, the buttresses, the stair turret, the low buildings
  kit.osm(parts.filter((b) => b !== tower && !aisles.includes(b)).map((b) => ({ ...b, roofColour: b.id === NAVE ? TILE : b.roofColour })), { walls: KIND.PLAIN });

  // the frame: on the nave's middle, x along it towards the choir (east), z to the south
  const box = orientedBox(nave.rings[0]);
  let u = box.u; if (u[0] < 0) u = [-u[0], -u[1]];
  const v = [-u[1], u[0]], c = box.c, hl = box.hl, hw = box.hw;
  const T = kit.frame({ x: c[0], z: c[1], angle: Math.atan2(-u[1], u[0]), kind: KIND.PLAIN });
  const loc = ([x, z]) => { const d = [x - c[0], z - c[1]]; return [d[0] * u[0] + d[1] * u[1], d[0] * v[0] + d[1] * v[1]]; };
  const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  const shapeOf = (pts) => new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
  const arch = (w, y0, spring, crown, N = 5) => { // (an opening's outline: pointed when crown − spring > w / 2)
    const hw2 = w / 2, rise = crown - spring, pts = [[-hw2, y0], [hw2, y0], [hw2, spring]];
    const R = (hw2 * hw2 + rise * rise) / (2 * hw2), k = hw2 - R, a1 = Math.acos(Math.min(1, -k / R));
    for (let i = 1; i <= N; i++) pts.push([k + R * Math.cos((a1 * i) / N), spring + R * Math.sin((a1 * i) / N)]);
    for (let i = N - 1; i >= 1; i--) pts.push([-(k + R * Math.cos((a1 * i) / N)), spring + R * Math.sin((a1 * i) / N)]);
    pts.push([-hw2, spring]); return pts;
  };
  const circle = (r, cy, N = 12) => Array.from({ length: N }, (_, i) => [r * Math.cos((2 * Math.PI * i) / N), cy + r * Math.sin((2 * Math.PI * i) / N)]);
  // a flat outline on a wall: centred `t` along the edge a → b (local), `off` out of it, facing away from `mid`
  const onWall = (F, a, b, mid, t, off, pts, colour) => {
    const L = len(a, b), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; let o = [-d[1], d[0]];
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if ((m[0] - mid[0]) * o[0] + (m[1] - mid[1]) * o[1] < 0) o = [-o[0], -o[1]];
    const p = [a[0] + d[0] * t + o[0] * off, a[1] + d[1] * t + o[1] * off];
    F.put(new THREE.ShapeGeometry(shapeOf(pts)).rotateY(Math.atan2(o[0], o[1])).translate(p[0], 0, p[1]), colour);
  };
  const framed = (F, a, b, mid, t, outer, inner) => { onWall(F, a, b, mid, t, 0.03, outer, TRIM); onWall(F, a, b, mid, t, 0.06, inner, OPENING); };

  // 2. the aisles: walls up to a lean-to roof that rises from the outer wall to the nave
  const roofAt = ([, z]) => { const out = Math.min(1, Math.max(0, (Math.abs(z) - hw) / 5.2)); return AISLE.in + (AISLE.out - AISLE.in) * out; };
  for (const a of aisles) {
    const ring = a.rings[0].map(loc), pos = [];
    for (let i = 0; i < ring.length; i++) { // (each wall a quad from the ground to the roof's slope)
      const p = ring[i], q = ring[(i + 1) % ring.length], yp = roofAt(p), yq = roofAt(q);
      pos.push([p[0], -1, p[1]], [q[0], -1, q[1]], [q[0], yq, q[1]], [p[0], -1, p[1]], [q[0], yq, q[1]], [p[0], yp, p[1]]);
    }
    for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(ring.map(([x, z]) => new THREE.Vector2(x, z)), [])) {
      const P = [ring[i], ring[j], ring[k]].map((p) => [p[0], roofAt(p) + 0.05, p[1]]); pos.push(...P);
    }
    const flat = [];
    for (let i = 0; i < pos.length; i += 3) { // (each triangle turned to face out of the aisle, or up)
      const [p, q, r] = pos.slice(i, i + 3), e1 = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], e2 = [r[0] - p[0], r[1] - p[1], r[2] - p[2]];
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      const mx = (p[0] + q[0] + r[0]) / 3, mz = (p[2] + q[2] + r[2]) / 3, cx = ring.reduce((s, w) => s + w[0], 0) / ring.length, cz = ring.reduce((s, w) => s + w[1], 0) / ring.length;
      const outward = Math.abs(n[1]) > 0.5 * Math.hypot(...n) ? n[1] > 0 : n[0] * (mx - cx) + n[2] * (mz - cz) > 0;
      flat.push(...p, ...(outward ? [...q, ...r] : [...r, ...q]));
    }
    const wallsAndRoof = flat.length / 9 - THREE.ShapeUtils.triangulateShape(ring.map(([x, z]) => new THREE.Vector2(x, z)), []).length;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(flat.slice(0, wallsAndRoof * 9), 3)); g.computeVertexNormals(); T.put(g, WALL);
    const r = new THREE.BufferGeometry(); r.setAttribute('position', new THREE.Float32BufferAttribute(flat.slice(wallsAndRoof * 9), 3)); r.computeVertexNormals(); T.put(r, TILE);
    // the outer wall: the longest edge farthest from the nave; a two-light window in each of seven bays
    const mid = [ring.reduce((s, w) => s + w[0], 0) / ring.length, ring.reduce((s, w) => s + w[1], 0) / ring.length];
    const edges = ring.map((p, i) => [p, ring[(i + 1) % ring.length]]).filter(([p, q]) => len(p, q) > 10);
    const [p, q] = edges.sort((e, f) => Math.abs(f[0][1] + f[1][1]) - Math.abs(e[0][1] + e[1][1]))[0], L = len(p, q);
    for (let k = 0; k < 7; k++) {
      const t = (L * (k + 0.5)) / 7, top = Math.min(roofAt(p), roofAt(q)) - 0.6;
      framed(T, p, q, mid, t, arch(1.9, 2.6, top - 1.6, top), arch(1.5, 2.8, top - 1.7, top - 0.2));
      onWall(T, p, q, mid, t, 0.08, [[-0.06, 2.8], [0.06, 2.8], [0.06, top - 0.5], [-0.06, top - 0.5]], TRIM); // (the mullion)
    }
    // its west front: a tall pointed window, and a round window under it
    const west = ring.map((w, i) => [w, ring[(i + 1) % ring.length]]).sort((e, f) => (e[0][0] + e[1][0]) - (f[0][0] + f[1][0]))[0];
    const Lw = len(...west), top = (roofAt(west[0]) + roofAt(west[1])) / 2 - 1.2;
    framed(T, west[0], west[1], mid, Lw / 2, arch(2.1, 4.6, top - 1.8, top), arch(1.7, 4.8, top - 1.9, top - 0.2));
    framed(T, west[0], west[1], mid, Lw / 2, circle(0.65, 2.9), circle(0.45, 2.9));
  }

  // 3. the nave: round windows in the clerestory over the aisles' roofs; the choir's tall windows between its
  //    buttresses; the west front with its buttresses, its portal, its tall window and the lancets in the gable
  const ring = nave.rings[0].map(loc), mid = [0, 0];
  const aisleEnd = Math.max(...aisles.flatMap((a) => a.rings[0].map((p) => loc(p)[0])));
  for (const side of [-1, 1]) for (let k = 0; k < 7; k++) {
    const x = -hl + ((aisleEnd + hl) * (k + 0.5)) / 7, a = [x - 1, side * hw], b = [x + 1, side * hw];
    framed(T, a, b, [x, 0], 1, circle(0.62, 13.05), circle(0.45, 13.05));
  }
  for (let i = 0; i < ring.length; i++) { // (the choir: every stretch of its wall long enough for a window)
    const a = ring[i], b = ring[(i + 1) % ring.length], L = len(a, b);
    if (L < 2.4 || (a[0] + b[0]) / 2 < aisleEnd + 1) continue;
    framed(T, a, b, [aisleEnd + 8, 0], L / 2, arch(1.7, 4.9, 10.6, 12.2), arch(1.3, 5.0, 10.6, 12.0));
    onWall(T, a, b, [aisleEnd + 8, 0], L / 2, 0.08, [[-0.06, 5.0], [0.06, 5.0], [0.06, 11.4], [-0.06, 11.4]], TRIM);
  }
  const fr = ring.filter((p) => p[0] < -hl + 1).sort((p, q) => p[1] - q[1]), front = [fr[0], fr[fr.length - 1]]; // (the west front: its two corners)
  const fx = (front[0][0] + front[1][0]) / 2, F = (z, y, w, h, d, colour) => T.box(d, h, w, fx - d / 2, y, z, colour);
  for (const side of [-1, 1]) { // (the two heavy buttresses of 1717–19, stepped back once, with sloping caps)
    const z = side * (hw - 0.6);
    F(z, -1, 1.7, 8.0, 2.6, TRIM); F(z, 7, 1.5, 5.6, 1.7, TRIM);
    T.put(new THREE.ConeGeometry(1.05, 1.4, 4, 1).rotateY(Math.PI / 4).scale(1.1, 1, 0.95).translate(fx - 0.85, 12.6 + 0.7, z), TRIM);
  }
  const fw = len(...front), fmid = [fx + 5, 0];
  framed(T, front[0], front[1], fmid, fw / 2, [[-2.1, 0], [2.1, 0], [2.1, 6.2], [0, 7.2], [-2.1, 6.2]], [[-1.0, 0.5], [1.0, 0.5], [1.0, 3.6], [-1.0, 3.6]]); // (the portal)
  framed(T, front[0], front[1], fmid, fw / 2, arch(2.9, 7.6, 14.2, 16.7), arch(2.3, 7.8, 14.2, 16.4)); // (the tall window)
  onWall(T, front[0], front[1], fmid, fw / 2, 0.09, [[-0.07, 7.8], [0.07, 7.8], [0.07, 15.6], [-0.07, 15.6]], TRIM);
  for (const [z, y] of [[-0.9, 17.2], [0.9, 17.6]]) framed(T, front[0], front[1], fmid, fw / 2 + z, arch(0.6, y, y + 0.8, y + 1.15), arch(0.4, y + 0.08, y + 0.8, y + 1.05));

  // 4. the tower, in its years: the shaft from 1893; its top of 1893 until the raid; the roofs after the rebuilding
  const tb = orientedBox(tower.rings[0]), s = tb.hl + tb.hw; // (its side: OSM's square, about 6.8 m; the book gives 6.30)
  const tframe = (k) => k.frame({ x: tb.c[0], z: tb.c[1], angle: Math.atan2(-tb.u[1], tb.u[0]), kind: KIND.PLAIN });
  const h = s / 2, faces = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const onFace = (F, [nx, nz], pts, off, colour, y = 0) => F.put(new THREE.ShapeGeometry(shapeOf(pts)).rotateY(Math.atan2(nx, nz)).translate(nx * (h + off), y, nz * (h + off)), colour);
  {
    const S = tframe(kit.during({ since: 1893 }));
    S.box(s, T_SHAFT + 1, s, 0, -1, 0, WALL);
    for (const y of [9, 16, 22.4]) S.box(s + 0.24, 0.3, s + 0.24, 0, y, 0, TRIM); // (the string courses between its storeys)
    for (const n of faces) {
      onFace(S, n, arch(0.5, 5.6, 7.0, 7.6), 0.03, OPENING);
      onFace(S, n, arch(1.3, 15.6, 18.2, 19.1), 0.03, TRIM); onFace(S, n, arch(0.9, 15.8, 18.2, 18.9), 0.06, OPENING);
      for (const t of [-0.85, 0.85]) { // (the belfry, over the nave's ridge: two tall openings each side)
        onFace(S, n, arch(1.25, 22.9, 26.0, 27.0).map(([a, b]) => [a + t, b]), 0.03, TRIM);
        onFace(S, n, arch(0.9, 23.0, 26.0, 26.8).map(([a, b]) => [a + t, b]), 0.06, OPENING);
      }
    }
  }
  {
    const O = tframe(kit.during({ since: 1893, until: 1945 })); // (the top of 1893, until the raid)
    O.box(s, T_GABLE - T_SHAFT, s, 0, T_SHAFT, 0, WALL);
    O.box(s + 0.3, 0.45, s + 0.3, 0, T_GABLE - 0.5, 0, TRIM); // (the arched frieze under the gables, as a band)
    const curve = []; for (let i = 0; i <= 10; i++) { const t = i / 10, x = h * (1 - t), y = T_GABLE + (T_HELM + 0.8 - T_GABLE) * (t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t)); curve.push([x, y]); }
    const gable = [...curve.map(([x, y]) => [x, y]), ...curve.slice(0, -1).reverse().map(([x, y]) => [-x, y])];
    for (const [nx, nz] of faces) { // (the four curved gables, a three-light window in each)
      O.put(new THREE.ExtrudeGeometry(shapeOf(gable.map(([x, y]) => [x, y - T_GABLE])), { depth: 0.45, bevelEnabled: false }).translate(0, T_GABLE, h - 0.45).rotateY(Math.atan2(nx, nz)), WALL);
      for (const t of [-0.75, 0, 0.75]) onFace(O, [nx, nz], arch(0.5, T_GABLE + 0.5, T_GABLE + 1.9 + (t ? 0 : 0.5), T_GABLE + 2.3 + (t ? 0 : 0.5)).map(([a, b]) => [a + t, b]), 0.03, OPENING);
    }
    const r0 = h * 0.92, lantern = [44, 46.8], ball = T_TOP - 0.9;
    O.cylinder(r0, T_GABLE + 1.6 - T_SHAFT, 0, T_GABLE, 0, LEAD, 8, r0 * 0.98, Math.PI / 8); // (the helm's foot, inside the gables)
    O.cylinder(r0, lantern[0] - (T_GABLE + 1.6), 0, T_GABLE + 1.6, 0, LEAD, 8, 1.2, Math.PI / 8);
    O.cylinder(1.15, lantern[1] - lantern[0], 0, lantern[0], 0, DARK, 8, 1.15, Math.PI / 8);
    for (let i = 0; i < 8; i++) { // (the lantern: an opening in each of its eight sides)
      const a = (Math.PI / 4) * i, r = 1.15 * Math.cos(Math.PI / 8) + 0.02;
      O.put(new THREE.ShapeGeometry(shapeOf(arch(0.55, 0, 1.7, 2.1))).rotateY(Math.atan2(Math.cos(a), -Math.sin(a))).translate(r * Math.cos(a), lantern[0] + 0.3, -r * Math.sin(a)), OPENING);
    }
    O.cylinder(1.35, 0.2, 0, lantern[1], 0, LEAD, 8, 1.35, Math.PI / 8);
    O.cylinder(1.1, ball - lantern[1] - 0.2, 0, lantern[1] + 0.2, 0, LEAD, 8, 0.05, Math.PI / 8);
    O.cylinder(0.22, 0.4, 0, ball, 0, GOLD, 8);
    O.box(0.09, T_TOP - ball - 0.4, 0.09, 0, ball + 0.4, 0, DARK); O.box(0.5, 0.09, 0.09, 0, T_TOP - 0.25, 0, DARK);
  }
  {
    // (the corner pinnacles of the top of 1893, as the plate of 1898 shows them)
    const O = tframe(kit.during({ since: 1893, until: 1945 }));
    for (const [x, z] of [[h, h], [h, -h], [-h, h], [-h, -h]]) { O.box(0.55, T_HELM - T_GABLE + 0.6, 0.55, x * 0.93, T_GABLE - 0.2, z * 0.93, WALL); O.pyramid(0.42, 1.4, x * 0.93, T_HELM + 0.4, z * 0.93, WALL, 4, Math.PI / 4); }
  }
  {
    // the small roof turret the church had before the tower: on the nave's ridge, towards the east, with a bulbous
    // cap and a spike (the lithograph «Kirche und Kloster St. Martin bis zum Jahre 1845» in the book of 1898)
    const D = kit.during({ until: 1893 }).frame({ x: c[0], z: c[1], angle: Math.atan2(-u[1], u[0]), kind: KIND.PLAIN }), x = aisleEnd - 7, y = 19.2;
    D.cylinder(0.75, 2.6, x, y, 0, WALL, 6, 0.75, Math.PI / 6);
    for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i, r = 0.75 * Math.cos(Math.PI / 6) + 0.02; D.put(new THREE.ShapeGeometry(shapeOf(arch(0.4, 0, 0.6, 0.85))).rotateY(Math.atan2(Math.cos(a), -Math.sin(a))).translate(x + r * Math.cos(a), y + 1.3, -r * Math.sin(a)), OPENING); }
    D.lathe([[0.8, 0], [0.95, 0.35], [0.8, 0.8], [0.35, 1.2], [0.12, 1.5], [0.05, 2.4], [0, 2.5]], y + 2.6, DARK, 6, x, 0);
  }
  tframe(kit.during({ since: 1951, until: 1975 })).pyramid(h * Math.SQRT2 + 0.3, 2.5, 0, T_SHAFT, 0, DARK, 4, Math.PI / 4); // (the flat pyramid of the rebuilding)
  tframe(kit.during({ since: 1975 })).pyramid(h * Math.SQRT2 + 0.3, 6, 0, T_SHAFT, 0, COPPER, 4, Math.PI / 4); // (today's, steeper: OSM's 6 m)

  return { anchor: T.toWorld(0, 0), top: T_SHAFT + 6 }; // (the label over today's tower)
}
