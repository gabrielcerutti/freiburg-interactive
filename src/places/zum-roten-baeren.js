// Zum Roten Bären, Oberlinden 12: the inn that calls itself the oldest in Germany, its house of the 18th century with
// a painted front on the square Oberlinden, a steep roof with two rows of dormers, and the golden bear on its sign.
//
// What the viewer draws without this file: OSM's outline (relation 1548463, building=hotel, three storeys, a gabled
// roof of three roof storeys, a small courtyard), which the city draws flat-roofed (a house with a courtyard has
// its roof drawn flat there: src/buildings.js). It is this place's part now (PLACE_OSM).
//
// How it is made, from OSM and the photographs:
//   - The front: the side of OSM's outline on the street Oberlinden (the one nearest the line from the fountain to
//     Oberlinden 25 by the Schwabentor, both from the list of historic objects), about 15 m. Three storeys under the eaves, the front painted in red with grey
//     diamonds and the landlords' crests, five windows a storey, the gateway at its right end, «HOTEL BÄREN» over the
//     ground floor, and the golden bear on a wrought-iron bracket by the gateway (the photographs of 1963, 2008 and
//     2025).
//   - The front house: 13 m deep, its eaves along the street, a steep roof with two rows of dormers on the street side
//     (five below, four above) and three on the back.
//   - Behind it, the rest of the outline (the wings round the courtyard) as the city draws a house, but without the
//     courtyard, so that it has a pitched roof.
//
// ASSUMED: the heights (from the photographs: eaves 11.5 m, ridge 18 m; the back wings eaves 11.5 m and a roof of
// 5 m); the depth of the front house; the courtyard (OSM's inner ring, about 7 by 6 m) drawn under the back roof; the
// dormers at the back; the painting, drawn at every stop of the timeline although when it was put on is not known (a
// photograph of 1963 shows it); the colours. Not drawn: the town wall at the back (the list names it with the house),
// the cellars.

import * as THREE from 'three';
import { KIND } from '../kit.js';
import { toWorld } from '../geo.js';
import { open, sidesOf, lengthOf } from './bridge.js';

export const PLACE = {
  key: 'zum-roten-baeren',
  name: 'Zum Roten Bären',
  localName: 'The Red Bear',
  kind: 'building',
  built: { landlord: 1387, rebuilt: 1718 },
  coordinates: [47.993374, 7.853765], // German Wikipedia, «Liste von historischen Objekten in der Freiburger Altstadt», Oberlinden 12
  osm: 'r1548463',
  war: { state: 'damaged', rebuilt: null, source: 'City of Freiburg, damage map after the air raid of 27 November 1944 (the viewer’s «Nov 1944» plan): the block of Oberlinden with the inn is marked blue, which its legend gives as light to medium damage, habitable. No written account of the inn in the raid was found' },
  sources: [
    'German Wikipedia, «Liste von historischen Objekten in der Freiburger Altstadt» (as of 5 December 2026), Oberlinden 12: «Gasthaus, Haus zum roten Bären mit Stadtmauer», a listed monument (Kulturdenkmal gem. § 12 DSchG); its coordinates (47.993374, 7.853765); Oberlinden 1 (before it): the fountain, «bereits auf dem Brunnenplan von 1535 verzeichnet» (47.993698, 7.853778)',
    'English Wikipedia, «Zum Roten Bären» (as of 5 December 2026): it «has a claim to be the oldest hotel in Germany and Europe»; «The foundations of the hotel predate the founding of the town of Freiburg by the dukes of the House of Zähringen in 1120»; an inn on the site in the 12th century; the first landlord in writing, Hanmann Bienger, in a land register of the Adelhausen monastery of March 1387; once the guild hall of the shoemakers, shown in a window of the Münster; an older building damaged by French soldiers in the campaign of 1713; the house of today built by the landlord Andreas Pflug in the Baroque style, finished in 1718; parts of the outer walls and the cellars from the 12th-century building; since 2017 Christoph Glück and Christian Böhler, «the 51st landlords»; its coordinates 47.993267 N, 7.853997 E',
    'The inn’s own site, roter-baeren.de, «Historie» (as of 5 December 2026): «Ältester Gasthof Deutschlands»; «Die Fundamente des „Bären“ stammen aus der Zeit vor der Stadtgründung 1120», remains of a manor of the Zähringen counts; the Bienger family from 1311 (Johann der Bienger a witness in 1311), Hanmann Bienger named on 13 March 1387 as «Würtze dem roten Bern», the family’s until about 1406, «über 50 Bärenwirte»; «In unserem dreistöckigen Keller mit seinen gewachsenen Böden, den Pfeilern und den Arkadenbögen»; in 1744 the French blew up the fortifications on leaving, the Bären was damaged and «Das bis dahin romanisch-gotische Arkadenhaus wurde zum größten Teil abgerissen und das heutige barocke Gebäude errichtet»; «Auf der Fassade des heutigen Hauses, einer pastellfarbenen Malerei der Renaissance nachempfunden, sind die Siegel der Bärenwirte zu sehen»; «Signalrot war die Farbe der Bärenfassade im Mittelalter»; long the guild house of the shoemakers',
    'OpenStreetMap: relation 1548463 («Zum Roten Bären», building=hotel, building:levels=3, roof:shape=gabled, roof:levels=3, start_date=1120), the outline with its courtyard',
    'Wikimedia Commons: «Hotel Bären Freiburg» (joergens.mi, 22 November 2008, CC BY-SA 3.0), the front: five windows a storey on three storeys, the red and grey painting with crests dated 1358, 1444, 1641, 1651 and 1685, «HOTEL BÄREN WEIN- UND BIERSTUBEN», the gateway on the right, the golden bear on its bracket, two rows of dormers; «Hotel Bären, Oberlinden 12 in Freiburg im Br. (2025)» (JoachimKohler-HB, 2 June 2025, CC BY-SA 4.0), the front and the steep roof; «Freiburg - Hotel Bären (2498639292)» (Roger W, 27 June 1963, CC BY-SA 2.0), the sign «Ältester Gasthof Deutschlands» and the painted front; «Keller, Zum roten Bären Freiburg - 2» (James Steakley, 21 September 2003, CC BY-SA 3.0), the medieval cellar',
  ],
  assumptions: [
    'the heights, from the photographs: the front house’s eaves 11.5 metres and its ridge 18 metres; the back wings’ eaves 11.5 metres under a roof of 5 metres',
    'the front house 13 metres deep; behind it the wings round the courtyard drawn as the city draws a house, the courtyard (about 7 by 6 metres) under their roof',
    'the dormers at the back of the front house (three)',
    'the painted front at every stop of the timeline: when the painting was put on is not known; a photograph of 1963 shows it',
    'the colours, from the photographs',
    'not drawn: the stretch of the town wall at the back that the list names with the house, and the cellars',
  ],
  card: {
    title: 'Zum Roten Bären',
    years: 'First landlord on record 1387 · house of the 18th century',
    text: [
      'The inn on the little square Oberlinden, near the Schwabentor, says it is the oldest in Germany; the English Wikipedia calls it a claim to be the oldest hotel in Germany and in Europe. An inn stood here in the 12th century, and its foundations are said to be older than the town founded by the Zähringen dukes in 1120. The first landlord in writing is Hanmann Bienger, in a land register of the Adelhausen monastery of March 1387; the inn’s own history traces his family back to 1311, and counts more than fifty landlords since.',
      'The house of today is Baroque, and the sources disagree on when it came: the English Wikipedia has French soldiers damaging the older house in 1713 and the landlord Andreas Pflug finishing the new one in 1718; the inn’s own history has the French blowing up the fortifications in 1744 and the Romanesque-Gothic house with its arcades mostly pulled down after that. Both keep the old cellars, three storeys deep with pillars and arches, and parts of the walls.',
      'Its front is painted in the manner of the Renaissance, red with grey diamonds, and carries the seals of the landlords; the golden bear hangs on a wrought-iron bracket by the gateway. The inn was long the guild house of the shoemakers, whose window in the Münster shows it. After the raid of 27 November 1944 the city’s damage map marks its block as damaged but habitable. The house, with the stretch of the town wall behind it, is a listed monument.',
    ],
  },
};

const FRONT_DEPTH = 13, EAVES = 11.5, RIDGE = 18, BACK_ROOF = 5;
const RED = '#c8786c', DIAMOND = '#a8a39b', FRAME = '#d6d1c6', PLINTH = '#8d867c', TILES = '#6d5c52', DORMER = '#c3b48c', GOLD = '#c9a13b', IRON = 'IRON', OPENING = 'OPENING', LETTERS = '#e8e2d2';
// (the list of historic objects: the fountain before Oberlinden 1, and Oberlinden 25 by the Schwabentor — the street
// Oberlinden runs between them, and the inn's front is on it)
const FOUNTAIN = [47.993698, 7.853778], SCHWABENTOR_END = [47.99293, 7.8541];

export function build(kit, parts) {
  const b = parts.find((p) => p.id === PLACE.osm);
  if (!b) throw new Error('Zum Roten Bären: OSM outline missing from city.json');
  const ring = open(b.rings[0]), courtyard = b.rings[1] ? open(b.rings[1]) : null;
  const P0 = toWorld(...FOUNTAIN), P1 = toWorld(...SCHWABENTOR_END), sl = Math.hypot(P1[0] - P0[0], P1[1] - P0[1]);
  const offStreet = (p) => Math.abs(((p[0] - P0[0]) * (P1[1] - P0[1]) - (p[1] - P0[1]) * (P1[0] - P0[0])) / sl);

  // the front: of the outline's straight sides of 10 m or more, the one whose middle is nearest the street's line
  const mid = (s) => [(s[0][0] + s.at(-1)[0]) / 2, (s[0][1] + s.at(-1)[1]) / 2];
  const front = sidesOf(ring).filter((s) => lengthOf([s[0], s.at(-1)]) > 10).sort((a, c) => offStreet(mid(a)) - offStreet(mid(c)))[0];
  if (!front) throw new Error('Zum Roten Bären: no front found');
  let A = front[0], B = front.at(-1);
  const L = lengthOf([A, B]); if (!(L > 12 && L < 19)) throw new Error(`Zum Roten Bären: the front is off (${L})`);
  const centre = ring.reduce((m, p) => [m[0] + p[0] / ring.length, m[1] + p[1] / ring.length], [0, 0]);
  // (x along the front from A to B, z into the house; A on the left as one faces the front from the square)
  let u = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], d = [-u[1], u[0]];
  if ((centre[0] - A[0]) * d[0] + (centre[1] - A[1]) * d[1] < 0) d = [-d[0], -d[1]];
  if (-d[1] * u[0] + d[0] * u[1] < 0) { [A, B] = [B, A]; u = [-u[0], -u[1]]; } // (the viewer's right, -d.z, d.x, points along u)
  const angle = Math.atan2(-u[1], u[0]);
  const T = kit.frame({ x: A[0], z: A[1], angle, kind: KIND.PLAIN });
  const loc = (p) => [(p[0] - A[0]) * u[0] + (p[1] - A[1]) * u[1], (p[0] - A[0]) * d[0] + (p[1] - A[1]) * d[1]];
  const world = (x, z) => [A[0] + u[0] * x + d[0] * z, A[1] + u[1] * x + d[1] * z];
  // (the frame turns its z axis to (−u.z, u.x): the house's depth is along −z when d points the other way)
  const flipZ = d[0] * -u[1] + d[1] * u[0] < 0, Z = (z) => (flipZ ? -z : z);

  // ------------------------------------------------------------------------------------- the front house: walls
  // (the outline cut at FRONT_DEPTH: what lies before the cut is the front house, what lies behind, the wings)
  const cut = (pts, keepFront) => {
    const out = [], inside = (p) => (loc(p)[1] <= FRONT_DEPTH) === keepFront;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q = pts[(i + 1) % pts.length], ip = inside(p), iq = inside(q);
      if (ip) out.push(p);
      if (ip !== iq) { const zp = loc(p)[1], zq = loc(q)[1], t = (FRONT_DEPTH - zp) / (zq - zp); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
    }
    return out;
  };
  const frontPart = cut(ring, true).map(loc).map(([x, z]) => [x, Z(z)]), backPart = cut(ring, false);
  T.prism(frontPart, -0.5, 0.6, PLINTH);
  T.prism(frontPart, 0.6, EAVES, RED);

  // the roof: two slopes from the front (with 0.5 m of eaves) and from the cut up to the ridge, along the front
  const W = Math.max(...frontPart.map((p) => p[0])) - Math.min(...frontPart.map((p) => p[0]));
  const x0 = Math.min(...frontPart.map((p) => p[0])) - 0.1, x1 = x0 + W + 0.2, half = FRONT_DEPTH / 2, ov = 0.5, k = (RIDGE - EAVES) / half;
  const slab = (quad, colour) => {
    const pos = [], t = 0.25;
    const tri = (a, bb, c, up) => { const v1 = [bb[0] - a[0], bb[1] - a[1], bb[2] - a[2]], v2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; const ny = v1[2] * v2[0] - v1[0] * v2[2]; pos.push(...a, ...((ny >= 0) === up ? [...bb, ...c] : [...c, ...bb])); };
    const low = quad.map(([x, y, z]) => [x, y - t, z]);
    tri(quad[0], quad[1], quad[2], true); tri(quad[0], quad[2], quad[3], true); tri(low[0], low[1], low[2], false); tri(low[0], low[2], low[3], false);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); T.put(g, colour);
  };
  const yE = EAVES - ov * k;
  slab([[x0, yE, Z(-ov)], [x1, yE, Z(-ov)], [x1, RIDGE, Z(half)], [x0, RIDGE, Z(half)]], TILES);
  slab([[x0, yE, Z(FRONT_DEPTH + ov)], [x1, yE, Z(FRONT_DEPTH + ov)], [x1, RIDGE, Z(half)], [x0, RIDGE, Z(half)]], TILES);
  // the gables at both ends, against the neighbours
  for (const x of [x0 + 0.1, x1 - 0.1]) {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape([[0, EAVES], [FRONT_DEPTH, EAVES], [half, RIDGE - 0.05]].map(([zz, y]) => new THREE.Vector2(zz, y))), { depth: 0.4, bevelEnabled: false });
    T.put(g.translate(0, 0, -0.2).rotateY(flipZ ? Math.PI / 2 : -Math.PI / 2).translate(x, 0, 0), RED);
  }
  // the dormers: five below and four above on the street side, three on the back
  const dormer = (x, depth, w, h, back) => {
    const yRoof = EAVES + depth * k, deep = (h + 0.3) / k + 0.6, zc = back ? FRONT_DEPTH - depth - deep / 2 : depth + deep / 2;
    T.box(w, h + 0.3, deep, x, yRoof - 0.3, Z(zc), DORMER);
    T.pyramid(w * 0.75, 0.8, x, yRoof + h, Z(zc), TILES, 4, Math.PI / 4);
    T.panel(w * 0.6, h * 0.65, x, yRoof + h * 0.15, Z(back ? FRONT_DEPTH - depth + 0.02 : depth - 0.02), flipZ !== back ? -Math.PI / 2 : Math.PI / 2, OPENING);
  };
  const axes = [0.1, 0.3, 0.5, 0.7, 0.9].map((f) => x0 + 0.1 + f * W);
  for (const x of axes) dormer(x, 1.0, 1.4, 1.5, false);
  for (const f of [0.2, 0.4, 0.6, 0.8]) dormer(x0 + 0.1 + f * W, 3.9, 1.2, 1.3, false);
  for (const f of [0.25, 0.5, 0.75]) dormer(x0 + 0.1 + f * W, 1.0, 1.4, 1.5, true);

  // ------------------------------------------------------------------------------------- the painted front
  const face = flipZ ? -Math.PI / 2 : Math.PI / 2, zf = Z(-0.03), zf2 = Z(-0.05);
  const shape = (pts, x, y, z, colour) => { const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([a, bb]) => new THREE.Vector2(a, bb)))).rotateY(face + Math.PI / 2); T.put(g.translate(x, y, z), colour); };
  const diamond = (x, y, w, h) => shape([[0, -h / 2], [w / 2, 0], [0, h / 2], [-w / 2, 0]], x, y, zf, DIAMOND);
  const rows = [[4.6, 1.7], [7.9, 1.7]]; // (the first and second floors: sill height, window height)
  for (const [y, h] of rows) for (const x of axes) {
    T.panel(1.6, h + 0.3, x, y - 0.15, zf, face, FRAME);
    T.panel(1.3, h, x, y, zf2, face, OPENING);
  }
  for (let i = 0; i < axes.length - 1; i++) { const x = (axes[i] + axes[i + 1]) / 2; for (const [y, h] of rows) diamond(x, y + h / 2, 1.1, h + 0.5); diamond(x, 7.0, 1.4, 0.9); }
  for (const x of [axes[0] - 1.3, axes.at(-1) + 1.3]) for (const [y, h] of rows) diamond(x, y + h / 2, 0.8, h + 0.5);
  // the ground floor: four windows and the gateway at the right end; the name painted over them
  for (const x of axes.slice(0, 4)) { T.panel(1.5, 1.9, x, 1.2, zf, face, FRAME); T.panel(1.2, 1.6, x, 1.35, zf2, face, OPENING); }
  T.panel(2.4, 3.0, axes[4], 0.3, zf2, face, OPENING);
  T.panel(4.6, 0.9, (axes[1] + axes[2]) / 2 + 0.6, 3.35, zf, face, LETTERS);
  // the sign: a wrought-iron bracket with the golden bear, out from the front by the gateway at the first floor
  const sx = axes[3] + 1.2;
  T.box(0.08, 0.08, 1.6, sx, 4.3, Z(-0.8), IRON);
  T.beam([sx, 3.6, Z(0)], [sx, 4.3, Z(-1.4)], 0.06, IRON);
  T.box(0.9, 0.55, 0.35, sx, 4.4, Z(-1.1), GOLD, Math.PI / 2);
  T.cylinder(0.14, 0.35, sx, 3.85, Z(-1.55), '#efe3b0', 6);

  // ------------------------------------------------------------------------------------- the wings behind
  if (backPart.length >= 3) kit.osm([{ id: `${b.id}-back`, rings: [backPart], type: 'yes', height: EAVES + BACK_ROOF, roofHeight: BACK_ROOF, roofShape: 'gabled', levels: 3, colour: '#d9c9b4', roofColour: TILES }], { walls: KIND.WINDOWS });

  return { anchor: world(L / 2, FRONT_DEPTH / 2), top: RIDGE };
}
