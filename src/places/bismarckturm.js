// The Bismarckturm on the Schlossberg: a Bismarck «fire column» of red sandstone, built in 1899–1900 for the students
// of the university, with no stair and no view — only an iron ladder inside.
//
// Where it stands: OpenStreetMap's outline (way 429699075, height=12.6) is only about 3.6 × 4.05 m, much smaller than
// the tower's foot as the sources measure it (5.8 m square, German Wikipedia; 5.87 m for the granite step, the
// register bismarcktuerme.net): it is most likely traced from above, through the trees, round the narrower top. So the
// model is put on that outline's middle and turned the way it is turned, and its sizes are the sources'. The register's
// map link (47.994167 N, 7.859280 E) falls 4 m from the outline's middle; the German Wikipedia's coordinates
// (47.993869 N, 7.859328 E) fall 32 m south of it.
//
// How it is made, from the bottom (sizes from the register, «Maße: Jörg Bielefeld, Leverkusen (Mai 2014, ohne
// Gewähr)», unless marked ASSUMED):
//   - the granite step, 5.87 m square and 0.88 m high, its top 0.58 m deep round the plinth;
//   - the plinth of red sandstone, 4.71 m square and 0.87 m high;
//   - the shaft, 4.35 m wide at its foot, narrowing upwards («schwellender Turmschaft»), with heavy corner piers of
//     rough-faced stone («kräftige Eckpfeiler und derbes Bossengemäuer») and recessed faces between them; a cornice
//     «in etwa 9 m Höhe»;
//   - above it the upper block, 3.60 m square, then a cornice and the crown, a stepped parapet («staffelartigen …
//     Brüstungsaufbau») round the top platform; the iron hatch on it («Die Ausstiegsöffnung ist mit einer eisernen
//     Klappe verschlossen»). The 12.6 m are to the top of the crown.
//   - the openings: the door on the back, 0.97 × 1.90 m, up three steps; on every other side «jeweils 2 x 2 parallele
//     Lichtschlitze» — the photo of the back shows such pairs there too, one in the shaft and one in the upper block,
//     and the front's shaft carries the eagle relief instead (1.60 × 2.30 m, «An der Westseite (zur Stadt hin)»); the
//     plaque with two coats of arms over the door.
//   - The eight iron fire baskets behind the parapet (the register) are NOT drawn: none of the photos, of 2010 and of
//     2023, shows anything standing above the parapet.
//
// ASSUMED (read off the photos by eye: «Panorama Bismarckturm Schlossberg Freiburg Breisgau» and its «Rückseite»,
// Dr. med. Mabuse, April 2010, stitched panoramas that bend the lines; «Landappbw 911797 1824 Bismarckturm Freiburg -
// Schloßberg», Klemens Maier, December 2023): the shaft's width at the top (4.0 m) and so its taper; the width of the
// corner piers and how deep the faces lie behind them; the height of the cornice (8.6–9.05 m, «about 9 m») and of the
// upper block (to 11.0 m); the top cornice and the steps of the crown; the size and height of the slits, the plaque
// and the eagle; that the slits are on the north and south sides as the register says, though no photo used shows
// those sides well; the size of the three steps; which of OSM's sides faces west; the colours. The rock it stands on
// is the viewer's coarse terrain: it is drawn as a rough block of rock under the step and the stairs (the register says the
// builders first trimmed «den örtlichen Gneisfelsen»), seen where the slope falls away; its shape is assumed.

import { KIND } from '../kit.js';

const HEIGHT = 12.6; // de.wikipedia: «Er hat eine Höhe von 12,6 Metern»; bismarcktuerme.net: «Höhe: 12,60 m»; OSM height=12.6
const STEP = { side: 5.87, top: 0.88 }; // bismarcktuerme.net: «Podeststufe aus Granit … Kantenlänge von 5,87 m und eine Höhe von 0,88 m»
const PLINTH = { side: 4.71, top: 0.88 + 0.87 }; // bismarcktuerme.net: «der 0,87 m hohe Sockel mit einer Kantenlänge von 4,71 m»
const SHAFT = { foot: 4.35, head: 4.0, top: 8.6 }; // foot: bismarcktuerme.net «(Kantenlänge unten: 4,35 m)»; head and top ASSUMED
const UPPER = { side: 3.6, from: 9.05, to: 11.0 }; // side: bismarcktuerme.net «Seitenmaß von 3,60 m»; heights ASSUMED
const DOOR = { w: 0.97, h: 1.9 }; // bismarcktuerme.net: «0,97 m x 1,90 m große Metalltür»
const EAGLE = { w: 1.6, h: 2.3 }; // bismarcktuerme.net: «eine 1,60 m x 2,30 m große, den Reichsadler … tragende Steinplatte»

export const PLACE = {
  key: 'bismarckturm',
  name: 'Bismarckturm',
  localName: 'Bismarck Tower',
  kind: 'building',
  built: { from: 1899, to: 1900 }, // foundation stone 22 July 1899, inaugurated 28 July 1900 (both sources)
  since: 1900, // inaugurated on 28 July 1900 (de.wikipedia; bismarcktuerme.net: «Einweihung: 28.07.1900»)
  coordinates: [47.994167, 7.85928], // bismarcktuerme.net, its map link; de.wikipedia's 47.993869, 7.859328 is 32 m south of OSM's outline
  osm: 'w429699075',
  checks: { height: HEIGHT },
  sources: [
    'German Wikipedia, «Bismarckturm (Freiburg im Breisgau)» (revision of 2 September 2025): on the Schlossberg, «vor dem sogenannten St.-Peter-Felsen»; «Er hat eine Höhe von 12,6 Metern und einen quadratischen Grundriss (5,8 m × 5,8 m)» (the infobox: «Grundfläche: 34,57 m²»); architect Oskar Geiges, after Wilhelm Kreis’s type design «Götterdämmerung», shaped together with Prorektor Steinmann and the city’s building office; the council supported the plan but paid nothing; 16,500 Mark from the student body’s donations, the Gesangsverein Zaringia and a loan; foundation stone on 22 July 1899, building from the end of May 1900, inaugurated on 28 July 1900, then the property of the university; «Nach nur fünf Jahren musste die Sandsteindecke bereits vollständig saniert werden»; only an iron ladder to an intermediate platform, the fire places and the top, so no lookout; the relief by Anton Viesel on the side towards the town; by the type design, fires were to be lit on all Bismarck towers on certain days, among them Bismarck’s birthday (1 April); the plaque with its inscription and two city arms over the entrance at the back; coordinates 47.993869 N, 7.859328 E. Nothing about the Second World War',
    'bismarcktuerme.net, «Freiburg im Breisgau» (the Bismarck tower register of Jörg Bielefeld, citing Seele 2005, Büchler 1990, the Zeitschrift des Bismarck-Bundes 1907 and the Freiburger Zeitung 1899–1900): «Höhe: 12,60 m», «Kosten: 16.500 Mark», «Grundsteinlegung: 22.07.1899», «Einweihung: 28.07.1900»; the sizes of the granite step (5.87 m, 0.88 m high), the plinth (4.71 m, 0.87 m), the shaft’s foot (4.35 m) and the upper block (3.60 m), measured in May 2014 «ohne Gewähr»; the swelling shaft with strong corner piers and rough-faced masonry, a cornice at about 9 m, the stepped parapet with eight iron fire baskets behind it, the iron ladder inside (inner width 2.60 m) to an intermediate floor at about 9 m and on to the platform, the iron hatch; the door (0.97 × 1.90 m) up three stone steps; two pairs of light slits on each other side; the eagle plate on the west side, towards the town, by the stonemason A. Viesel; red sandstone from Tennenbach, the backing stone from the Schönberg; the foundation laid «nachdem man den örtlichen Gneisfelsen abgespitzt hatte»; the trial firings of 1900 to 1902; the city gave the site; on the St.-Peter-Felsen; neglected since 2013, its door broken out by September 2023; the way in over a bridge, closed before 2013 and gone by September 2023 («im September 2023 war die Brücke nicht mehr vorhanden»); «Eine Sanierung wurde bis zum Jahr 2026 nicht durchgeführt»; its map link at 47.994167 N, 7.859280 E',
    'OpenStreetMap, way 429699075 (name=Bismarckturm, height=12.6): where the model stands and which way it is turned; its outline (about 3.6 × 4.05 m) is smaller than the sourced foot and is not used for the size',
    'Wikimedia Commons, «Panorama Bismarckturm Schlossberg Freiburg Breisgau» and «… Rückseite» (Dr. med. Mabuse, April 2010, CC BY 3.0): the front with the eagle, the corner piers, the cornices; the back with the steps, the door, the plaque and the slits',
    'Wikimedia Commons, «Landappbw 911797 1824 Bismarckturm Freiburg - Schloßberg» (Klemens Maier, December 2023, CC0): the proportions, the stepped crown, the open doorway',
  ],
  assumptions: [
    'the shaft’s width at the top (4.0 m), so how much it narrows; the width of the corner piers and how deep the faces lie between them',
    'the heights of the cornice (8.6 to 9.05 m; the register says about 9 m), of the upper block, of the top cornice and of the steps of the crown',
    'the size and height of the slits, of the plaque and of the eagle; the slits on the north and south sides, which the register gives and no photo used shows well',
    'the three steps up to the door, and the colours',
    'which side faces west: the turn of OpenStreetMap’s outline, which is smaller than the tower',
    'the rock under the tower (gneiss, says the register): drawn as a rough block under the step and the stairs, seen where the viewer’s coarse terrain falls away; its shape is a guess',
  ],
  card: {
    title: 'Bismarckturm',
    years: '1899 – 1900',
    text: [
      'A Bismarck tower, built for fires rather than for the view: on certain days, among them Bismarck’s birthday on 1 April, fires were to burn on all of them. This one stands on the Schlossberg, by the St.-Peter-Felsen. It was put up by the students of the university, who paid the 16,500 Mark with their donations, a singing club’s and a loan; the town gave the site but no money. The foundation stone was laid on 22 July 1899 and the tower was inaugurated on 28 July 1900, then handed over to the university.',
      'The Freiburg architect Oskar Geiges designed and built it, after Wilhelm Kreis’s type design «Götterdämmerung». It is 12.6 metres tall, of red sandstone on a granite step: a square shaft narrowing upwards between heavy corner piers, a cornice at about 9 metres, a narrower top and a stepped parapet. An eagle relief faces the town; over the door at the back a plaque reads «Errichtet von der Studentenschaft der Albert-Ludwigs-Universität Freiburg i. B. 1900». There is no stair: an iron ladder inside leads to a floor at about 9 metres and to the top, so it was never a lookout. The register of Bismarck towers says eight iron fire baskets stand behind the parapet; the photos of 2010 and 2023 show none, and none is drawn.',
      'The sources do not quite agree. The German Wikipedia gives a square of 5.8 × 5.8 metres and, in its infobox, 34.57 m²; the register measured 5.87 metres for the granite step, 4.71 for the plinth and 4.35 for the shaft’s foot. Wikipedia says the sandstone top had to be fully repaired after only five years; the register says no restoration had been done by 2026, and that the tower has been neglected since 2013: by 2023 its door was broken out and the bridge to its entrance gone. The model shows it without the bridge. Wikipedia’s coordinates fall about 30 metres south of the tower as OpenStreetMap maps it; the register’s fall on it.',
      'The height, the sizes of the foot and of the top, the door and the eagle come from the sources. The taper, the cornices, the crown, the slits and the plaque are read off photos by eye: their sizes are guesses.',
    ],
  },
};

const STONE = '#bb7b62', PIER = '#aa6c55', DARKER = '#955a49', GRANITE = '#9a968e', ROCK = '#7f7869', OPENING = 'OPENING', IRON = 'IRON';
const BELOW = 2.5; // (how far the rock under the tower reaches down, for the slope; ASSUMED)

export function build(kit, parts) {
  const ring = parts.find((b) => b.id === PLACE.osm)?.rings[0];
  if (!ring) throw new Error('Bismarckturm: OSM outline missing from city.json');

  // the frame: on the outline's middle, x pointing out of the back (the door), so the front (the eagle, west) is −x
  const c = [ring.reduce((s, p) => s + p[0], 0) / ring.length, ring.reduce((s, p) => s + p[1], 0) / ring.length];
  const normals = ring.map((p, i) => {
    const q = ring[(i + 1) % ring.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const n = [(q[1] - p[1]) / L, -(q[0] - p[0]) / L], m = [(p[0] + q[0]) / 2 - c[0], (p[1] + q[1]) / 2 - c[1]];
    return n[0] * m[0] + n[1] * m[1] < 0 ? [-n[0], -n[1]] : n;
  });
  const west = normals.reduce((a, b) => (b[0] < a[0] ? b : a)); // (the side facing the town)
  const F = kit.frame({ x: c[0], z: c[1], angle: Math.atan2(west[1], -west[0]), kind: KIND.STONE });

  // the four sides: outward direction in the frame, and the angle a panel on it faces
  const SIDES = { back: [1, 0, 0], front: [-1, 0, Math.PI], south: [0, 1, -Math.PI / 2], north: [0, -1, Math.PI / 2] };
  // a flat panel w × h on a side, `along` the side from its middle, its foot at y, `out` metres from the middle
  const onSide = (side, w, h, along, y, out, colour) => {
    const [dx, dz, a] = SIDES[side];
    F.panel(w, h, dx * out - dz * along, y, dz * out + dx * along, a, colour);
  };
  const square = (side, h, y, colour, top = side) => F.cylinder(side / Math.SQRT2, h, 0, y, 0, colour, 4, top / Math.SQRT2, Math.PI / 4);

  // 1. the rock it stands on (the register: the builders first trimmed «den örtlichen Gneisfelsen»; its shape is ASSUMED:
  //    a rough block under the step and the stairs, seen where the slope falls away), the granite step and the plinth
  F.box(STEP.side + 0.5, BELOW, STEP.side + 0.5, 0, -BELOW, 0, ROCK);
  F.box(1.5, BELOW, 1.7, STEP.side / 2 + 0.6, -BELOW, 0, ROCK);
  F.box(STEP.side, STEP.top, STEP.side, 0, 0, 0, GRANITE);
  F.box(PLINTH.side, PLINTH.top - STEP.top, PLINTH.side, 0, STEP.top, 0, STONE);

  // 2. the shaft: the recessed faces, and the four corner piers leaning in with it
  const PIER_W = 1.0, RECESS = 0.12, hShaft = SHAFT.top - PLINTH.top;
  const half = (y) => (SHAFT.foot + ((SHAFT.head - SHAFT.foot) * (y - PLINTH.top)) / hShaft) / 2; // (the piers' outer face)
  const face = (y) => half(y) - RECESS; // (the recessed face between the piers)
  square(SHAFT.foot - 2 * RECESS, hShaft, PLINTH.top, STONE, SHAFT.head - 2 * RECESS);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const k = (y) => half(y) - PIER_W / 2;
    F.beam([sx * k(PLINTH.top), PLINTH.top, sz * k(PLINTH.top)], [sx * k(SHAFT.top), SHAFT.top, sz * k(SHAFT.top)], PIER_W, PIER);
  }

  // 3. the cornice at about 9 m, the upper block with its corner piers, the top cornice and the stepped crown
  F.box(SHAFT.head + 0.15, 0.2, SHAFT.head + 0.15, 0, SHAFT.top - 0.2, 0, DARKER); // (the toothed band under it)
  F.box(SHAFT.head + 0.45, UPPER.from - SHAFT.top, SHAFT.head + 0.45, 0, SHAFT.top, 0, STONE);
  const hUpper = UPPER.to - UPPER.from, u = UPPER.side / 2;
  F.box(UPPER.side - 0.16, hUpper, UPPER.side - 0.16, 0, UPPER.from, 0, STONE);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) F.box(0.75, hUpper, 0.75, sx * (u - 0.375), UPPER.from, sz * (u - 0.375), PIER);
  F.box(UPPER.side + 0.35, 0.3, UPPER.side + 0.35, 0, UPPER.to, 0, STONE);
  const FLOOR = UPPER.to + 0.8, WALL = 3.0, T = 0.3;
  F.box(3.4, FLOOR - UPPER.to - 0.3, 3.4, 0, UPPER.to + 0.3, 0, STONE); // (the lower step of the crown, with the platform on top)
  for (const s of [-1, 1]) {
    F.box(WALL, HEIGHT - FLOOR, T, 0, FLOOR, s * (WALL - T) / 2, STONE);
    F.box(T, HEIGHT - FLOOR, WALL - 2 * T, s * (WALL - T) / 2, FLOOR, 0, STONE);
  }
  F.box(0.7, 0.04, 0.7, 0.4, FLOOR, 0, IRON); // (the iron hatch over the ladder)

  // 4. the door at the back, up three steps (the step's top is the third), the plaque over it
  for (const [i, h] of [[0, 0.59], [1, 0.29]]) F.box(0.3, h, 1.3, STEP.side / 2 + 0.15 + 0.3 * i, 0, 0, GRANITE);
  onSide('back', DOOR.w, PLINTH.top - STEP.top, 0, STEP.top, PLINTH.side / 2 + 0.01, OPENING);
  onSide('back', DOOR.w, STEP.top + DOOR.h - PLINTH.top, 0, PLINTH.top, face(PLINTH.top) + 0.01, OPENING);
  onSide('back', 1.3, 0.96, 0, 4.5, face(5) + 0.02, DARKER);

  // 5. the slits: a pair in the shaft and a pair in the upper block on every side but the front
  for (const side of ['back', 'north', 'south']) for (const s of [-1, 1]) {
    onSide(side, 0.17, 0.8, s * 0.39, 6.6, face(7) + 0.02, OPENING);
    onSide(side, 0.17, 0.7, s * 0.39, 9.6, u - 0.08 + 0.02, OPENING);
  }

  // 6. the eagle on the front, under the cornice
  F.box(0.08, EAGLE.h, EAGLE.w, -(face(7) + 0.03), SHAFT.top - 0.35 - EAGLE.h, 0, DARKER);

  return { anchor: c, top: HEIGHT };
}
