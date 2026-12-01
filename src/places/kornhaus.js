// The Kornhaus (corn hall) on the Münsterplatz: the hall of 1498, destroyed in the raid of 27 November 1944 and built
// again in 1970 with its gable fronts reconstructed.
//
// How it is made:
//   - The footprint is OpenStreetMap's outline (way 32657103): a rectangle, found here as the smallest one round the
//     outline (it has a fifth point on its east side). Its short side towards the square (the south, as the world
//     turns it) is the front; the other one faces Engelstraße.
//   - The shape is the book of 1898 (Kempf, «Kaufhaus und Kornhaus», pp. 439–440): «ein rechteckiges, regelmässiges
//     Gebäude … mit hochragendem Satteldach und Treppengiebeln an den Querseiten»; corners of ashlar, the walls
//     plastered; on the front «zwei Quergurtungen»: one under the windows of the second storey, the other «in der Höhe
//     des Dachgesimses», cranked upwards in the middle under the next pair of windows; the two arched windows in the
//     middle, one over the other, were the hoist openings for the grain; the steps and the pinnacle that crowns each
//     gable; «die Lichtöffnungen in der Mitte des Giebels [liegen] nicht in einer Achse».
//   - The front as it is today, after the photos (listed in `sources`): three pointed arches on the ground floor, three
//     cross-mullioned windows over them, six steps a side up to a top block with the pinnacle, the windows of the gable
//     where the photo of 2011 puts them; the sandstone-pink trim, the quoins at the corners. The long sides: plain
//     walls over a ground floor of piers (photo of 2023). The roof: five long bands of roof windows up each slope,
//     under green copper, and a metal strip along the ridge (the photo from the Minster's tower, 2015).
//
// ASSUMED: every height. No source found gives one: they are measured on the photo of 2011 (Kornhaus (Freiburg)
// 4079, taken square on), taking the front as the book's 15.6 m wide — the ground-floor course 5.9 m, the eaves
// 9.0 m, the cranked course 10.4 m, the steps 1.6 m apart up to the top block at 20.2 m, the pinnacle to 22.7 m. The
// widths across the front (steps, arches, windows) are scaled from the same photo to OSM's width (16.5 m: the book
// gives 15.6). Also assumed: the ridge (19.4 m) and so the pitch of the roof; the size of the roof windows; the back
// gable, drawn like the front without its arches (no photo of it found); the openings of the long sides' ground
// floor, and that the east side looks like the west; the shades.

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'kornhaus',
  name: 'Kornhaus',
  localName: 'Corn Hall',
  kind: 'building',
  built: { from: 1498, rebuilt: 1970 }, // board on the building: «Erbaut 1498»; «1970 Neubau mit rekonstruierten Giebelfronten»
  war: { state: 'ruin', rebuilt: 1970, source: 'German Wikipedia, «Kornhaus (Freiburg im Breisgau)»: «Bei den Bombenangriffen im November 1944 wurde es bis auf die Grundmauern zerstört. Der Wiederaufbau in der historischen Form erfolgte dann im Jahre 1970»; the board on the building: «1944 zerstört. 1970 Neubau mit rekonstruierten Giebelfronten»' },
  coordinates: [47.996025, 7.852585], // de.wikipedia «Kornhaus (Freiburg im Breisgau)», {{Coordinate}}; the same on Wikidata (Q1784546)
  osm: 'w32657103',
  checks: { height: 22.7 }, // (the top of the pinnacle, measured on the photo of 2011: no written height found)
  sources: [
    'German Wikipedia, «Kornhaus (Freiburg im Breisgau)»: at «der Nordwestecke des Freiburger Münsterplatzes»; built for the Reichstag of 1498 «als Tanz- und Festsaal neu erbaut», «als freistehendes Haus»; the corn market held there; from 1547 also the butchers’ hall («Metzig»); on 16 August 1757 the «Freiburger Weiberkrieg» set out from it; «In der Zeit von 1770 bis 1824 war hier das Theater und Komödienhaus»; corn stored there after 1823, hence its name; in 1884 the upper floors made a festival hall for 550; «Bei den Bombenangriffen im November 1944 wurde es bis auf die Grundmauern zerstört. Der Wiederaufbau in der historischen Form erfolgte dann im Jahre 1970»; coordinates 47.996025 N, 7.852585 E',
    'Badischer Architekten- und Ingenieur-Verband (ed.), «Freiburg im Breisgau. Die Stadt und ihre Bauten», Freiburg 1898, Friedrich Kempf, «Kaufhaus und Kornhaus», pp. 436–440 (the transcription on German Wikisource): the hall of 1884 «bei einer Länge von 29,4 m und einer Breite von 13,80 m», 7 m high, for 550 people; the pointed openings of the ground floor «wurden im Jahre 1823 gebrochen»; «ein rechteckiges, regelmässiges Gebäude von 34,4 m Länge und 15,6 m Breite mit hochragendem Satteldach und Treppengiebeln an den Querseiten»; the corners of ashlar, the walls of rubble, plastered; on the long fronts «fünf Fensterachsen mit dreitheiligen Lichtöffnungen»; the two courses of the front gable, the hoist windows, the steps and the pinnacles of brick, plastered; the openings in the middle of the gable «nicht in einer Achse»',
    'The board on the building, in a photo on Wikimedia Commons («Kornhaus in Freiburg, Infotafel», Andreas Schwarzkopf, 2016, CC BY-SA 3.0): «Erbaut 1498 als städtisches Tanzhaus und Kornspeicher. 1547–1785 auch Metzig (Schlachthaus). 1770–1823 Komödienhaus. 1944 zerstört. 1970 Neubau mit rekonstruierten Giebelfronten»',
    'Wikimedia Commons, «Kornhaus (Freiburg) 4079» (joergens.mi, 2011, CC BY-SA 3.0): the front square on — the three pointed arches, the three cross-mullioned windows, the two courses, the six steps a side, the windows of the gable and the pinnacle; the heights are measured on it',
    'Wikimedia Commons, «Freiburg Kornhaus 20230106» (FbrG, 2023, CC BY-SA 4.0): the front and the west side — plain walls over a ground floor of piers, the roof windows under green copper',
    'Wikimedia Commons, «Kornhaus Freiburg» (Ice Boy Tell, 2015, CC BY-SA 4.0), from the Minster’s tower: five long bands of roof windows up each slope, the metal strip along the ridge, the pinnacle of the back gable',
    'Wikimedia Commons, «Freiburg Bauten b 438» (the plate «Kornhaus» of the book of 1898, public domain): the building before 1944 — a plain tiled roof with chimneys, the long side with windows over narrow pointed openings',
    'OpenStreetMap, way 32657103 (building=yes, roof:shape=gabled, building:levels=2.5, roof:levels=4, name=Kornhaus): the footprint, 16.5 by 36 m',
  ],
  assumptions: [
    'every height: no source found gives one, so they are measured on the photo of 2011, taking the front as 15.6 m wide (the book’s figure) — the eaves at 9 m, the top step at 20.2 m, the pinnacle at 22.7 m',
    'the ridge (19.4 m) and so the pitch of the roof, hidden behind the steps',
    'the size and number of the roof windows (five bands a side, as the photo from the Minster shows them)',
    'the back gable, on Engelstraße: drawn like the front, without the arches (no photo of it was found)',
    'the openings of the ground floor along the long sides, and that the east side looks like the west',
    'the building is shown as it is today at every stop: before 1944 its roof had no windows but chimneys, the ground floor of the front a large door between two narrower arches, and the long sides windows',
    'the ruin shown from November 1944 until 1970 is the viewer’s usual shell, walls standing to a ragged height: the source says it was destroyed down to its foundation walls, so less stood than is drawn; and no source found says whether what was left stood until 1970 or was cleared sooner',
    'the shades of the plaster, the sandstone, the tiles and the copper',
  ],
  card: {
    title: 'Kornhaus',
    years: '1498 · destroyed 1944 · rebuilt 1970',
    text: [
      'The tall house with the stepped gable at the north-west corner of the Münsterplatz was built for the Reichstag that King Maximilian I called to Freiburg in 1498, as a hall for dances and feasts. It was not ready in time: the diet met in the court hall behind the Altes Rathaus.',
      'It served the town in turn as the corn market, from 1547 as the butchers’ hall, and from 1770 as its theatre; the Freiburg «women’s war» of 1757 set out from here. Corn was stored in it after the theatre moved out in 1823, which gave it its name, and in 1884 its upper floors became a festival hall for 550 people.',
      'The raid of 27 November 1944 destroyed it down to the foundations. It was built again in 1970. The German Wikipedia says «in its historic form»; the board on the building says more exactly: a new building, with its gable fronts reconstructed.',
      'The dates come from sources, which disagree slightly: the board gives the theatre 1770–1823, the Wikipedia 1770–1824. No source found gives a height: the heights are measured on a photo. The book of 1898 gives 34.4 by 15.6 metres; the outline on OpenStreetMap, which the model stands on, is about 36 by 16.5. The model shows the building as it is today, with its roof windows of 1970, at every stop. From 1944 to 1970 it stands as a ruin, drawn like the city’s others: the walls are higher than the foundations the source speaks of.',
    ],
  },
};

const BELOW = 1; // (walls carried a little under the ground)
const H = { course: 5.9, eaves: 9.0, crank: 10.4, ridge: 19.4, top: 20.2, shaft: 21.7, spire: 22.5, finial: 22.7 };
const PHOTO_WIDTH = 15.6; // (the front as the book gives it: what the photo's measurements across the front are scaled from)
const STEP_TOPS = [10.8, 12.4, 14.0, 15.6, 17.3, 18.8]; // (the six steps a side, from the eaves up; then the top block)
const OPENING = 'OPENING', WALL = '#efe8dd', TRIM = '#cc8378', ROOF = '#9c4f3a', COPPER = '#7fae9c', METAL = '#9ea6a5';

// a flat outline in (u across, v up): a rectangle with a pointed or segmental arch on top (crown − spring < width / 2:
// segmental), standing on v = y0
function archShape(w, y0, spring, crown) {
  const hw = w / 2, rise = crown - spring, N = 6, pts = [[-hw, y0], [hw, y0], [hw, spring]];
  if (rise > hw) { // (pointed: two arcs, each with its centre on the springing line, on the far side of the middle)
    const R = (hw * hw + rise * rise) / (2 * hw), c = hw - R, a1 = Math.acos(-c / R); // (the right arc: centre c, from angle 0 to the apex)
    for (let i = 1; i <= N; i++) { const a = (a1 * i) / N; pts.push([c + R * Math.cos(a), spring + R * Math.sin(a)]); }
    for (let i = N - 1; i >= 1; i--) { const a = (a1 * i) / N; pts.push([-(c + R * Math.cos(a)), spring + R * Math.sin(a)]); }
  } else { // (segmental: one arc, its centre on the middle, below)
    const R = (hw * hw + rise * rise) / (2 * rise), a1 = Math.asin(hw / R);
    for (let i = 1; i < 2 * N; i++) { const a = a1 - (2 * a1 * i) / (2 * N); pts.push([R * Math.sin(a), crown - R + R * Math.cos(a)]); }
  }
  pts.push([-hw, spring]);
  return pts;
}

export function build(kit, parts) {
  const outline = parts.find((b) => b.id === PLACE.osm)?.rings[0];
  if (!outline) throw new Error('Kornhaus: OSM outline missing from city.json');

  // 1. the smallest rectangle round the outline, along one of its edges; its long axis, from the front to the back
  let best = null;
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i], b = outline[(i + 1) % outline.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (l < 1) continue;
    const d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [-d[1], d[0]];
    const us = outline.map((p) => p[0] * d[0] + p[1] * d[1]), vs = outline.map((p) => p[0] * n[0] + p[1] * n[1]);
    const [u0, u1, v0, v1] = [Math.min(...us), Math.max(...us), Math.min(...vs), Math.max(...vs)], area = (u1 - u0) * (v1 - v0);
    if (!best || area < best.area) best = { area, d, n, u: [u0, u1], v: [v0, v1] };
  }
  let { d, n } = best, [lu, wv] = [best.u[1] - best.u[0], best.v[1] - best.v[0]];
  const mu = (best.u[0] + best.u[1]) / 2, mv = (best.v[0] + best.v[1]) / 2;
  const centre = [d[0] * mu + n[0] * mv, d[1] * mu + n[1] * mv];
  if (wv > lu) { [d, n] = [n, [-n[0], -n[1]]]; [lu, wv] = [wv, lu]; } // (d along the long side)
  if (d[1] > 0) d = [-d[0], -d[1]]; // (from the front, on the square to the south, towards the back on Engelstraße: northwards)
  const L = lu, W = wv, k = W / PHOTO_WIDTH; // (k: the photo's widths, scaled to OSM's)
  const T = kit.frame({ x: centre[0], z: centre[1], angle: Math.atan2(-d[1], d[0]), kind: KIND.PLAIN });
  const FRONT = -L / 2, BACK = L / 2;

  // 2. the body: the walls up to the eaves, the roof, the bands of roof windows and the strip along the ridge
  const G = 0.7; // (the gable walls' thickness)
  T.prism([[FRONT + G - 0.05, -W / 2], [BACK - G + 0.05, -W / 2], [BACK - G + 0.05, W / 2], [FRONT + G - 0.05, W / 2]], -BELOW, H.eaves, WALL);
  const slope = (H.ridge - H.eaves) / (W / 2), roofAt = (inFromEaves) => H.eaves + inFromEaves * slope;
  const ridgeSection = (shape, x0, x1, colour) => { // (a cross-section in (z, y), drawn from x0 to x1 along the building)
    const s = new THREE.Shape(shape.map(([z, y]) => new THREE.Vector2(-z, y)));
    T.put(new THREE.ExtrudeGeometry(s, { depth: x1 - x0, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x0, 0, 0), colour);
  };
  const eave = 0.35; // (the roof's overhang over the long walls)
  ridgeSection([[-W / 2 - eave, H.eaves - eave * slope], [W / 2 + eave, H.eaves - eave * slope], [0, H.ridge]], FRONT + 0.3, BACK - 0.3, ROOF);
  T.box(L - 1.2, 1.03, 1.5, 0, H.ridge - 0.95, 0, METAL); // (a flat metal cap along the ridge)
  const tread = (W - 3.0 * k) / 12;
  for (let j = 1; j <= 5; j++) {
    const inward = j * tread * 0.95, y = roofAt(inward), Lb = L - 2 * (G + 0.6);
    for (const side of [-1, 1]) {
      const z = side * (W / 2 - inward - 0.4);
      T.box(Lb, 0.85, 0.8, 0, y - 0.1, z, COPPER); // (one long copper-clad band; its windows side by side in it)
      const lights = Math.floor(Lb / 1.9), pitch = Lb / lights;
      for (let w = 0; w < lights; w++) T.panel(pitch - 0.45, 0.5, -Lb / 2 + pitch * (w + 0.5), y + 0.02, side * (W / 2 - inward + 0.01), side > 0 ? -Math.PI / 2 : Math.PI / 2, OPENING);
    }
  }

  // 3. the two gables: the wall with its steps, the pink coping and quoins, the pinnacle; the openings
  const shape = (pts) => new THREE.Shape(pts.map(([u, v]) => new THREE.Vector2(u, v)));
  // (a flat outline in (u, v) set on a gable's face: u across the front, v up; `out` −1 the front, +1 the back)
  const onFace = (pts, out, x, colour) => {
    T.put(new THREE.ShapeGeometry(shape(pts)).rotateY(out < 0 ? -Math.PI / 2 : Math.PI / 2).translate(x, 0, 0), colour);
  };
  for (const out of [-1, 1]) {
    const x0 = out < 0 ? FRONT : BACK - G, face = out < 0 ? FRONT : BACK, lift = (m) => face + out * m; // (lift: m out of the face)
    // the wall: the lower part, then one block a step narrower for each step, then the top block (blocks, not one
    // concave outline, whose triangles the edge lines would trace across the face)
    T.box(G, H.eaves + BELOW, W, x0 + G / 2, -BELOW, 0, WALL);
    for (let s = 0; s < 6; s++) T.box(G, STEP_TOPS[s] - (s ? STEP_TOPS[s - 1] : H.eaves), W - 2 * s * tread, x0 + G / 2, s ? STEP_TOPS[s - 1] : H.eaves, 0, WALL);
    T.box(G, H.top - STEP_TOPS[5], 3.0 * k, x0 + G / 2, STEP_TOPS[5], 0, WALL);
    // the coping on each step and on the top block, and the pink edges up the risers
    for (let s = 0; s < 6; s++) for (const side of [-1, 1]) {
      const zc = side * (W / 2 - s * tread - tread / 2);
      T.box(G + 0.2, 0.22, tread + 0.12, face - out * (G / 2), STEP_TOPS[s], zc, TRIM);
      T.box(0.06, STEP_TOPS[s] - (s ? STEP_TOPS[s - 1] : H.eaves), 0.25, lift(0.03), s ? STEP_TOPS[s - 1] : H.eaves, side * (W / 2 - s * tread - 0.12), TRIM);
    }
    T.box(G + 0.2, 0.22, 3.0 * k + 0.12, face - out * (G / 2), H.top, 0, TRIM);
    for (const side of [-1, 1]) T.box(0.06, H.top - STEP_TOPS[5], 0.25, lift(0.03), STEP_TOPS[5], side * (1.5 * k - 0.12), TRIM);
    // the pinnacle on the top block
    T.box(0.8, H.shaft - H.top - 0.22, 0.8, face - out * (G / 2), H.top + 0.22, 0, TRIM);
    T.pyramid(0.6, H.spire - H.shaft, face - out * (G / 2), H.shaft, 0, TRIM, 4, Math.PI / 4);
    T.box(0.14, H.finial - H.spire, 0.14, face - out * (G / 2), H.spire, 0, TRIM);
    // the quoins at both corners, long and short in turn, up to the eaves; the two courses
    for (const side of [-1, 1]) for (let q = 0; q < 15; q++) {
      const w = (q % 2 ? 1.0 : 1.55) * k, y = q * 0.6;
      T.box(0.06, 0.58, w, lift(0.03), y, side * (W / 2 - w / 2), TRIM);
    }
    T.box(0.12, 0.2, W, lift(0.06), H.course, 0, TRIM);
    const crank = 5.2 * k; // (where the upper course steps up: off the middle, each way)
    for (const side of [-1, 1]) T.box(0.12, 0.2, W / 2 - crank, lift(0.06), H.eaves - 0.1, side * (crank + (W / 2 - crank) / 2), TRIM);
    T.box(0.12, 0.2, 2 * crank + 0.2, lift(0.06), H.crank - 0.1, 0, TRIM);
    for (const side of [-1, 1]) T.box(0.12, H.crank - H.eaves + 0.1, 0.2, lift(0.06), H.eaves - 0.1, side * crank, TRIM);

    // the openings, set just out of the face: a pink frame, the dark light on it, and the bars of the windows
    const pane = (z, y0, w, h, colour, off) => onFace([[z * -out - w / 2, y0], [z * -out + w / 2, y0], [z * -out + w / 2, y0 + h], [z * -out - w / 2, y0 + h]], out, lift(off), colour);
    const arched = (z, w, y0, spring, crown, colour, off) => onFace(archShape(w, y0, spring, crown).map(([u, v]) => [u + z * -out, v]), out, lift(off), colour);
    const cross = (z, y0, w, h) => { // (a window of three lights by two: two mullions and a transom)
      pane(z, y0 - 0.12, w + 0.24, h + 0.24, TRIM, 0.015); pane(z, y0, w, h, OPENING, 0.03);
      for (const t of [-1, 1]) pane(z + (t * w) / 6, y0, 0.12, h, TRIM, 0.04);
      pane(z, y0 + h * 0.62, w, 0.12, TRIM, 0.04);
    };
    const pair = (z, y0, w, h) => { pane(z, y0 - 0.12, w + 0.24, h + 0.24, TRIM, 0.015); pane(z, y0, w, h, OPENING, 0.03); pane(z, y0, 0.14, h, TRIM, 0.04); };
    if (out < 0) for (const z of [-3.95, 0.05, 4.0]) { // (the three pointed arches of the front, as rebuilt)
      arched(z * k, 3.4 * k + 0.5, 0, 3.2, 4.85, TRIM, 0.015);
      arched(z * k, 3.4 * k, 0, 3.2, 4.6, OPENING, 0.03);
    }
    for (const z of [-3.9, 0.05, 4.0]) cross(z * k, 6.1, 2.4 * k, 2.0);
    // the gable: the rows of windows, from the eaves up, as the photo of 2011 has them (not on one axis)
    for (const z of [-3.1, 3.4]) pair(z * k, 10.45, 1.6 * k, 1.5);
    for (const z of [-2.0, 2.3]) pair(z * k, 13.35, 1.5 * k, 1.55);
    for (const z of [-0.9, 1.0]) pair(z * k, 15.65, 1.55 * k, 1.6);
    pair(0, 17.65, 0.85 * k, 1.45);
    for (const [y0, h] of [[9.7, 2.5], [12.9, 2.0]]) { // (the two hoist windows of the middle, with segmental heads)
      arched(0.2 * k, 1.75 * k, y0 - 0.12, y0 + h - 0.15, y0 + h + 0.15, TRIM, 0.015);
      arched(0.2 * k, 1.35 * k, y0, y0 + h - 0.3, y0 + h - 0.05, OPENING, 0.03);
    }
  }

  // 4. the long sides: plain walls over a ground floor of piers, the dark openings between them
  const span = L - 2 * (G + 1.2), bays = Math.round(span / 2.5), bay = span / bays;
  for (const side of [-1, 1]) for (let b = 0; b < bays; b++) {
    const x = -span / 2 + bay * (b + 0.5);
    T.panel(bay - 1.0, 3.6, x, 0, side * (W / 2 + 0.02), side > 0 ? -Math.PI / 2 : Math.PI / 2, OPENING);
  }

  return { anchor: centre, top: H.finial };
}
