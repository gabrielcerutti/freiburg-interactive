// The Stadtgarten: the city's park between the Leopoldring, the Jacob-Burckhardt-, Ludwig- and Mozartstraße, opened
// in 1888, destroyed in the air raid of November 1944 and laid out again from 1948, and its music pavilion of 1969,
// a roof shell shaped as a hyperbolic paraboloid.
//
// What the viewer draws without this file: the park itself — OpenStreetMap's lawns, paths, the two ponds, the round
// fountains and the trees (public/data/city.json). This file adds what stands in it, and dates it.
// The park's outline is this place's AREA (PLACE_AREAS in osm-ids.js): lit with it, and a click on it picks it.
//
// Where it is: OpenStreetMap has the park (way 281021739, leisure=park, name=Stadtgarten), the rose garden in its
// northern part (way 538490279, leisure=garden, name=Rosengarten), the two round fountains (ways 357006123 and
// 357006124, amenity=fountain) and the music pavilion (way 208175332, building=roof, leisure=bandstand, «Musikpavillon
// im Stadtgarten»). The pavilion is this place's OSM outline. The German Wikipedia's coordinates for the park
// (47.997796 N, 7.857407 E) fall on its lawns, about 40 m west of the pavilion.
//
// How it is made:
//   - The music pavilion (since 1969: de.wikipedia «Der Musikpavillon wurde 1969 vom Hochbauamt gebaut»). OSM's
//     outline is a diamond about 14.5 m across (west to east) and 16 m long (north to south): the plan of the roof.
//     The photos on Wikimedia Commons show the shell: a saddle whose highest corner points forward over the seats,
//     whose back corner is lower, and whose two side corners come down to concrete abutments that run on, as long
//     beams, into the ground (de.wikipedia: «Die Widerlager aus Beton entwarf … Immo Kirsch»). Seen from the pond
//     (the photo of the Erpel, 2021) the pavilion shows its open front, so the high corner is the diamond's north
//     corner. The shell is drawn as what a hyperbolic paraboloid is, a surface of straight lines between the four
//     corners, with its ribs along them (the coffers of the photos); under it a stage, the walls behind the stage,
//     and in front three rows of concrete benches (the photo of 2023).
//   - The rose garden (since 1953, ASSUMED): rose bushes on OSM's garden, wherever it is not path or fountain. The
//     park was extended to the north in 1953, onto the ground of the Festhalle, «heute befindet sich an der Stelle der
//     Rosengarten» (de.wikipedia).
//   - The two round fountains (since 1953, ASSUMED): a stone rim round OSM's water.
// Every piece is dated by kit.during: the park as it is today was laid out after the war (1948–1953); what stood
// in it from 1888 to 1944 (an aquarium, a music pavilion, a fountain, a playground: de.wikipedia) has no place in
// OSM, and it is not drawn. The ground under the old garden is the city's old plans, which show it.
//
// ASSUMED: every height of the pavilion (read off the photos against the outline's width: the high corner about
// 10.5 m, the back corner about 4 m, the side corners about 1.5 m), the stage, its walls and the benches, the length of
// the abutments, the colours; the rose bushes (where, how many, their colours) and that the rose garden and the rims of
// the fountains date from 1953.

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'stadtgarten',
  name: 'Stadtgarten',
  localName: 'City park',
  kind: 'group',
  built: { from: 1887, opened: 1888 }, // de.wikipedia: «Noch 1887 wurde der Stadtgärtner Schmöger mit der Planung und dem Bau desselben beauftragt. Der Park war schon 1888 fertiggestellt und eröffnet»
  since: 1888,
  // The raid of 27 November 1944 destroyed the park (both sources below). The viewer's 'ruin' is a roofless shell of
  // the place's OSM outline — here the pavilion of 1969, which did not stand then — so the park is listed with the
  // weaker state; the card says what happened.
  war: { state: 'damaged', rebuilt: 1953, source: 'de.wikipedia «Stadtgarten (Freiburg im Breisgau)»: «Bis beim Luftangriff auf die Stadt (Operation Tigerfish) die Konzerthalle und der Park zerstört wurden, blieb der Park in dieser Form. … Dies begann 1948 mit der Verfüllung der Bombenkrater und der Räumung der Wege … Ab 1952 wurde der Park dann vollständig wiederhergestellt und 1953 sogar nach Norden … erweitert»; alemannische-seiten.de: «In der Bombennacht vom 27. November 1944 wurde der Stadtgarten dann samt der alten Festhalle zerstört»' },
  coordinates: [47.997796, 7.857407], // de.wikipedia «Stadtgarten (Freiburg im Breisgau)», the article's coordinates: on the park's lawns
  osm: 'w208175332',
  sources: [
    'German Wikipedia, «Stadtgarten (Freiburg im Breisgau)»: «eine 2,6 ha große Parkanlage im Stadtteil Neuburg» with «einen alten Baumbestand und einen großen Rosengarten», between the Leopoldring, the Jacob-Burckhardt-, Ludwig- and Mozartstraße; the Karlssteg; the Schlossbergbahn since 2008, which replaced the cable car of 1968; «zwei Teiche und Brunnenanlagen»; its beginning after the «Oberrheinische Gewerbeausstellung» of 1887, planned by the city gardener Schmöger, «schon 1888 fertiggestellt und eröffnet, bis 1911 kostete er sogar Eintritt»; at first «ein Aquarium, Musikpavillon, Springbrunnen und ein Kinderspielplatz» and an enclosure with a rhesus monkey called Änne; from 1889 a woodland park on the Schlossberg; laid out anew 1920–1924; «die Konzerthalle und der Park zerstört» in the raid; from 1948 the craters filled, from 1952 fully restored, 1953 extended north onto the ground of the Festhalle; 1967 made smaller in the south for the Leopoldring; the Festhalle, planned in 1845, begun on 10 August 1846, opened in 1854, «In der Bombennacht am 27. November 1944 wurde die Halle zerstört und später nicht wiederaufgebaut, heute befindet sich an der Stelle der Rosengarten»; the music pavilion, «1969 vom Hochbauamt gebaut», designed by Max Scherberger, its roof «ein hyperbolisches Paraboloid», «aus geraden Holzelementen zusammengesetzt», «die erste Dachschale dieser Art in der BRD», the abutments of concrete by Immo Kirsch, found unsafe in 2015 and in use again in September 2016; the Erpel on one of the ponds, commissioned in 1953 from Richard Bampi, the legend and Andreas Venzke’s criticism of it, the new copy of 2021; the coordinates (47.997796 N, 7.857407 E)',
    'alemannische-seiten.de, «Stadtgarten Freiburg»: «Im Jahr 1887 gab die "Oberrheinische Gewerbeausstellung" den Anstoß»; «1888 eröffnet und kostete bis 1911 sogar Eintritt»; the Fest- und Messehalle, «bereits 1847 begonnen», finished in 1854; «In der Bombennacht vom 27. November 1944 wurde der Stadtgarten dann samt der alten Festhalle zerstört und erst 1948 … wieder teilweise hergerichtet»; «Die vollständige Wiederherstellung der Gartenanlage begann erst 1952»; part of the park lost to the Leopoldring in 1967',
    'OpenStreetMap: way 208175332 (building=roof, leisure=bandstand, «Musikpavillon im Stadtgarten»), the outline of the pavilion’s roof; way 281021739 (leisure=park, «Stadtgarten»); way 538490279 (leisure=garden, «Rosengarten»); ways 357006123 and 357006124 (amenity=fountain), the round fountains; the footways. No heights',
    'Wikimedia Commons, «Stadtgarten Freiburg - DSC06709» (Daderot, 2011, CC0) and «Stadtgarten (Freiburg im Breisgau) 13786» (joergens.mi, 2014, CC BY-SA 3.0): the pavilion from the side and from the front — the saddle of the roof, its high front corner, the coffers under it, the walls behind the stage, the abutments running into the ground',
    'Wikimedia Commons, «Musikpavillon Freiburg 20230107» (FbrG, 2023, CC BY-SA 4.0): the stage, the walls behind it, the pale underside of the roof, and in front the sunken rows of concrete benches with wooden seats, posts and chains',
    'Wikimedia Commons, «Frühlingserwachen im Freiburger Stadtgarten, im Vordergrund der Konzertpavillon 2» (Andreas Schwarzkopf, 2021, CC BY-SA 4.0): the top of the shell, grey, and its edge',
    'Wikimedia Commons, «Entendenkmal im Freiburger Stadtgarten, nach der Ursprungskeramik von Richard Bampi erneuerte Kopie 9» (Andreas Schwarzkopf, 2021, CC BY-SA 4.0): the Erpel on its pond, the pavilion’s open front beyond the lawn',
    'Wikimedia Commons, «Stadtgarten (Freiburg im Breisgau) um 1900» (public domain): the old fountain with its jets, a domed music pavilion and the Kunst- und Festhalle behind',
  ],
  assumptions: [
    'every height of the music pavilion: read off the photos against the width of its outline — the high front corner about 10.5 metres, the back corner about 4 metres, the two side corners about 1.5 metres',
    'which corner of the pavilion is its front: the north one, from the photo taken at the pond',
    'the stage, the walls behind it, the three rows of benches in front, and how far the concrete abutments run on into the ground',
    'the colours: the pavilion as in the photos of 2021 and 2023 (the underside of its roof was blue in 2011 and 2014)',
    'the rose garden: rose bushes on OpenStreetMap’s garden wherever there is no path or fountain; where the beds are, how many bushes and their colours',
    'that the rose garden and the stone rims of the two round fountains date from 1953, when the park was laid out again and extended onto the ground of the Festhalle',
    'that nothing of the park of 1888–1944 is drawn: its aquarium, music pavilion and fountain have no place in OpenStreetMap; at those years the old plans under it show the garden',
    'the raid of November 1944 destroyed the park, but it is listed as «damaged»: the viewer draws a ruin as the roofless shell of a building, and the only building here, the pavilion, was built in 1969',
    'the ground lit when the place is picked is the park as OpenStreetMap maps it today, at every year: it was extended to the north in 1953 and lost a strip in the south in 1967',
  ],
  card: {
    title: 'Stadtgarten',
    years: 'Opened 1888 · laid out again 1948–1953 · music pavilion 1969',
    text: [
      'The city’s park, 2.6 hectares between the Leopoldring and the foot of the Schlossberg, with old trees, two ponds, fountains and a large rose garden. The Karlssteg, a footbridge, leads to it from the Karlsplatz, and since 2008 the Schlossbergbahn runs from it up the hill.',
      'It goes back to the trade fair of 1887, the «Oberrheinische Gewerbeausstellung». The city gardener Schmöger planned it that year, and it opened in 1888. Until 1911 it cost admission. It had an aquarium, a music pavilion, a fountain, a playground, and a rhesus monkey called Änne, who can still be seen, stuffed, in the Museum Natur und Mensch. From 1889 a woodland park on the slope of the Schlossberg was added; after the First World War the garden was neglected and laid out anew from 1920 to 1924.',
      'North of it stood the Festhalle, the city’s hall for festivals and fairs, opened in 1854. The German Wikipedia says its building was begun on 10 August 1846, a regional guide says in 1847. In the raid of 27 November 1944 the park and the hall were destroyed. The craters were filled from 1948; from 1952 the park was restored in full, and in 1953 it was extended north onto the ground of the hall, which was not rebuilt: the rose garden lies there now. In 1967 a strip in the south gave way to the Leopoldring.',
      'The music pavilion was built by the city’s building office in 1969 to a design by Max Scherberger, the engineer of the Schlossbergturm. Its roof is a hyperbolic paraboloid, a saddle made of straight wooden members, which the German Wikipedia calls the first shell of its kind in West Germany; the concrete abutments are by Immo Kirsch. Water got into the roof, and it was closed in 2015 and opened again in September 2016.',
      'On one of the ponds stands the Erpel, a drake, said to have warned people with its quacking before the raid. The ceramic was ordered from Richard Bampi in 1953; the writer Andreas Venzke has shown the legend to have been made up, to present the city as an innocent victim. A copy in limestone was set up in 2021.',
      'The lawns, paths, ponds and trees are OpenStreetMap’s, as everywhere in the viewer. The pavilion stands on its outline; its heights, read off photos, are guesses. The rose bushes are drawn where OpenStreetMap maps the rose garden, their beds and number guessed. Nothing of the garden of 1888–1944 is drawn: at those years the old plans show it.',
    ],
  },
};

const PAVILION = 'w208175332';
// heights in metres above the ground at the pavilion — ALL ASSUMED (see the top of the file)
const CORNER = { front: 10.5, back: 4.0, side: 1.5 }, SHELL = 0.3, RIB = 0.35;
const STAGE = 0.8, STAGE_WALL = 2.6, ABUTMENT = 6.0; // the stage, the walls behind it, how far the abutments run on
const ROOF = '#8a938e', UNDERSIDE = '#efe8d6', RIBS = '#ddd3bb', CONCRETE = '#a29d93', WALLS = '#56604f', BENCH = '#9a9286';
const RIM = '#cdc6b6', ROSES = ['#b83248', '#cf5f78', '#e4a6b4', '#c44c3c', '#4f7a3a', '#5d8743'];
const ROSE_STEP = 1.0, PATH_CLEAR = 1.8; // a bush every metre, none within 1.8 m of a path's middle

const inside = (ring, x, z) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [xi, zi] = ring[i], [xj, zj] = ring[j]; if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c; } return c; };
const toSegment = ([x, z], [ax, az], [bx, bz]) => { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz, t = l ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l)) : 0; return Math.hypot(x - ax - t * dx, z - az - t * dz); };
const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);

export function build(kit, parts, city, ground) {
  const pavilion = parts.find((b) => b.id === PAVILION);
  if (!pavilion) throw new Error('Stadtgarten: the pavilion’s OSM outline is missing from city.json');
  const SINCE_1953 = kit.during({ since: 1953 }), SINCE_1969 = kit.during({ since: 1969 });
  const P = SINCE_1969.frame({ x: 0, z: 0, kind: KIND.PLAIN }), G = SINCE_1953.frame({ x: 0, z: 0, kind: KIND.PLAIN }); // (world metres)

  // ------------------------------------------------------------------------------------- 1. the music pavilion
  // The diamond's corners, read off OSM's outline: the front (north, smallest z), the back (south), the two sides.
  const ring = pavilion.rings[0];
  const pick = (f) => ring.reduce((a, b) => (f(b) < f(a) ? b : a));
  const N = pick(([, z]) => z), S = pick(([, z]) => -z), Wc = pick(([x]) => x), E = pick(([x]) => -x);
  const y0 = ground((N[0] + S[0]) / 2, (N[1] + S[1]) / 2); // the ground at the pavilion
  const c3 = (p, h) => [p[0], y0 + h, p[1]];
  const corner = { W: c3(Wc, CORNER.side), N: c3(N, CORNER.front), E: c3(E, CORNER.side), S: c3(S, CORNER.back) };
  // the shell: P(u, v) between W (0, 0), N (1, 0), E (1, 1) and S (0, 1) — straight lines along u and along v
  const at = (u, v) => lerp(lerp(corner.W, corner.N, u), lerp(corner.S, corner.E, u), v);
  const n = 12, pos = [];
  const tri = (a, b, c, up) => { // (a triangle, turned to face up or down)
    const v1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v2 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const ny = v1[2] * v2[0] - v1[0] * v2[2]; pos.push(...a, ...((ny >= 0) === up ? [...b, ...c] : [...c, ...b]));
  };
  const under = (p) => [p[0], p[1] - SHELL, p[2]];
  const top = [], bottom = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const a = at(i / n, j / n), b = at((i + 1) / n, j / n), c = at((i + 1) / n, (j + 1) / n), d = at(i / n, (j + 1) / n);
    top.push([a, b, c], [a, c, d]); bottom.push([under(a), under(b), under(c)], [under(a), under(c), under(d)]);
  }
  const surface = (pts, colour) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); g.computeVertexNormals(); P.put(g, colour); };
  for (const [a, b, c] of top) tri(a, b, c, true);
  surface(pos.splice(0), ROOF);
  for (const [a, b, c] of bottom) tri(a, b, c, false);
  surface(pos.splice(0), UNDERSIDE);
  // its edge: a band all round, from the top down to the underside (both faces, as it is seen from either side)
  const edge = [];
  for (let k = 0; k < n; k++) for (const [p, q] of [[at(k / n, 0), at((k + 1) / n, 0)], [at(1, k / n), at(1, (k + 1) / n)], [at(k / n, 1), at((k + 1) / n, 1)], [at(0, k / n), at(0, (k + 1) / n)]]) {
    for (const [a, b, c] of [[p, q, under(q)], [p, under(q), under(p)]]) edge.push(...a, ...b, ...c, ...a, ...c, ...b);
  }
  surface(edge, ROOF);
  // the ribs under it, along the shell's straight lines: the coffers
  for (let k = 1; k < 8; k++) {
    const t = k / 8, drop = (p) => [p[0], p[1] - SHELL - RIB / 2, p[2]];
    P.beam(drop(at(t, 0)), drop(at(t, 1)), 0.2, RIBS); P.beam(drop(at(0, t)), drop(at(1, t)), 0.2, RIBS);
  }
  // the abutments: from each side corner on, the way the front edge runs, down into the ground
  for (const side of [Wc, E]) {
    const d = [side[0] - N[0], side[1] - N[1]], l = Math.hypot(...d), end = [side[0] + (d[0] / l) * ABUTMENT, side[1] + (d[1] / l) * ABUTMENT];
    P.beam(c3(side, CORNER.side - 0.2), [end[0], ground(...end) - 0.3, end[1]], 0.7, CONCRETE);
  }
  // the stage under the back half (between the side corners and the back corner, a little inside them), and the
  // walls behind it, along the two back edges: as high as STAGE_WALL, but always under the shell, which comes down
  // low towards the side corners (the shell over a wall is read off the edge it runs under)
  const k = 0.18, inward = (p) => [p[0] + ((S[0] + N[0]) / 2 - p[0]) * k, p[1] + ((S[1] + N[1]) / 2 - p[1]) * k];
  const sW = inward(Wc), sE = inward(E), sS = inward(S);
  P.prism([sW, sS, sE], y0 - 0.3, y0 + STAGE, CONCRETE);
  for (const [a, b, over] of [[sW, sS, (t) => at(0, t)], [sS, sE, (t) => at(t, 1)]]) {
    // (the wall's face: along it u, up it y; its top the lower of STAGE_WALL and the shell over it)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), steps = 10, face = [[0, 0], [L, 0]];
    for (let i = steps; i >= 0; i--) face.push([(L * i) / steps, Math.max(0.05, Math.min(STAGE_WALL, over(i / steps)[1] - SHELL - RIB - 0.15 - (y0 + STAGE)))]);
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(face.map(([u, y]) => new THREE.Vector2(u, y))), { depth: 0.3, bevelEnabled: false }).translate(0, 0, -0.15);
    P.put(g, WALLS, new THREE.Matrix4().makeTranslation(a[0], y0 + STAGE, a[1]).multiply(new THREE.Matrix4().makeRotationY(Math.atan2(-(b[1] - a[1]), b[0] - a[0]))));
  }
  // in front: three rows of benches, parallel to the stage's front edge, under the high corner and beyond it
  const front = [(sW[0] + sE[0]) / 2, (sW[1] + sE[1]) / 2], ahead = [N[0] - front[0], N[1] - front[1]], reach = Math.hypot(...ahead);
  const fwd = [ahead[0] / reach, ahead[1] / reach], along = Math.atan2(-(sE[1] - sW[1]), sE[0] - sW[0]), span = Math.hypot(sE[0] - sW[0], sE[1] - sW[1]);
  for (const [k, d] of [[0, 3.0], [1, 5.0], [2, 7.0]]) {
    const c = [front[0] + fwd[0] * d, front[1] + fwd[1] * d];
    P.box(span * (0.55 - 0.08 * k), 0.75, 0.55, c[0], y0 - 0.3, c[1], BENCH, along);
  }

  // ----------------------------------------------------------------------------------------- 2. the rose garden
  const garden = (city.green ?? []).find((g) => g.kind === 'garden' && inside(g.rings[0], 300, -320))?.rings[0];
  const water = (city.waterAreas ?? []).map((r) => r[0]).filter((r) => r.length >= 6);
  const centre = (r) => [r.reduce((s, p) => s + p[0], 0) / r.length, r.reduce((s, p) => s + p[1], 0) / r.length];
  const radius = (r) => { const c = centre(r); return Math.max(...r.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1]))); };
  const park = (city.green ?? []).find((g) => g.kind === 'park' && inside(g.rings[0], ...centre(pavilion.rings[0])))?.rings[0];
  const fountains = park ? water.filter((r) => radius(r) < 5 && inside(park, ...centre(r))) : [];
  if (garden) {
    const xs = garden.map((p) => p[0]), zs = garden.map((p) => p[1]);
    const box = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
    const paths = city.streets.filter((s) => ['footway', 'path', 'steps', 'cycleway', 'pedestrian'].includes(s.kind) && s.pts.some(([x, z]) => x > box[0] - 10 && x < box[1] + 10 && z > box[2] - 10 && z < box[3] + 10));
    const clear = (p) => paths.every((s) => s.pts.every((a, i) => !i || toSegment(p, s.pts[i - 1], a) > PATH_CLEAR)) && fountains.every((r) => Math.hypot(p[0] - centre(r)[0], p[1] - centre(r)[1]) > radius(r) + 1.2);
    let k = 0;
    for (let x = box[0]; x <= box[1]; x += ROSE_STEP) for (let z = box[2]; z <= box[3]; z += ROSE_STEP) {
      const p = [x + ((k * 0.37) % 0.6), z + ((k * 0.61) % 0.6)]; k++;
      if (!inside(garden, ...p) || !clear(p)) continue;
      const h = 0.55 + ((k * 0.29) % 0.3);
      G.put(new THREE.CylinderGeometry(0.2, 0.45, h + 0.3, 5, 1).translate(0, (h + 0.3) / 2, 0), ROSES[(k * 7) % ROSES.length], new THREE.Matrix4().makeTranslation(p[0], ground(...p) - 0.3, p[1]));
    }
  }

  // ------------------------------------------------------------------------------- 3. the rims of the fountains
  for (const r of fountains) {
    const [cx, cz] = centre(r), R = radius(r);
    G.put(new THREE.RingGeometry(R - 0.1, R + 0.45, 24).rotateX(-Math.PI / 2).translate(0, 0.5, 0), RIM, new THREE.Matrix4().makeTranslation(cx, ground(cx, cz) - 0.1, cz));
    G.put(new THREE.CylinderGeometry(R + 0.45, R + 0.45, 0.6, 24, 1, true), RIM, new THREE.Matrix4().makeTranslation(cx, ground(cx, cz) + 0.1, cz));
  }

  const [ax, az] = park ? centre(park) : centre(pavilion.rings[0]);
  return { anchor: [ax, az], top: 4 };
}
