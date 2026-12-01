// The Universitätskirche, once the church of the Jesuits, on Bertoldstraße: begun 1683, in use from 1689; its belfry
// added in 1725–27; burnt in the raid of 27 November 1944, its front spared; rebuilt in 1956–57.
//
// How it is made:
//   - The nave and the choir are OpenStreetMap's building:parts of the church (way 106950622): the nave (way 550739050,
//     24 m, gabled), the choir and its rounded end (ways 550739049 and 550739048, 21 m), drawn as OSM gives them
//     (src/buildings.js), plain-walled.
//   - The front on Bertoldstraße, by hand, after the photos (listed in `sources`): it stands across the nave's south
//     end and above its roof. Below, four great pilasters of red and buff sandstone «toskanischer Ordnung» (Bieri) in
//     three fields; in the middle the door with an oval window over it under a curved hood, the tall arched window and
//     a small pediment over it; in each side field a small window and a niche with a statue (Aloysius Gonzaga and
//     Stanislaus Kostka, de.wikipedia). Above the main cornice the gable storey: curved sides from two pedestals with
//     urns up to a middle part with an arched opening, a cornice and a pediment.
//   - The tower against the north end of the choir, on OSM's outline (way 550742107): a square stone shaft, the
//     «neun Meter hohe Glockengeschoss … in Zimmermannskonstruktion» of 1725–27 «mit einem Zwiebelhelm» (Bieri), drawn
//     after the photo of 2014: eight-sided, clad in green copper, with tall louvred openings, an onion cap, a spike and
//     a cross. OSM's own two tower parts (a 20 m stone part and a 31 m onion part on the same outline) are drawn by hand
//     instead, as they overlap.
//   - The long sides: a row of tall arched windows, as the photo of 2014 shows on the west side.
//
// ASSUMED: the heights of the front, read off the photo of 2009 (square on), scaled so that the top of its pediment
// stands at the church's 28 m in OSM and its width is the nave's (20.55 m in OSM; Bieri gives 20.4); every width and
// height of its parts from that photo; the tower's shaft as high as OSM's stone part (20 m), the belfry Bieri's 9 m
// above it and the onion OSM's 4 m above that, which puts the onion's top at 33 m where OSM says 31; the windows of
// the long sides and their number; the shades. The front is drawn as it is today at every stop: Bieri dates its gable
// storey nowhere, but the photograph of 1860 already shows it.

import * as THREE from 'three';
import { KIND } from '../kit.js';
import { orientedBox } from '../buildings.js';

const NAVE = 'w550739050', CHOIR = ['w550739049', 'w550739048'], TOWER = ['w550742107', 'w550742108'];
const T = { shaft: 20, belfry: 29, onion: 33 }; // (OSM's stone part; Bieri's 9 m belfry; OSM's 4 m onion)
const SAND = '#a8766a', SAND_LIGHT = '#c7a08f', PLASTER = '#e8dcae', OPENING = 'OPENING', COPPER = '#6fa596', DARK = '#3f4446', ROOF = '#9c5a44', WHITE = '#e9e3d6', GOLD = '#c9a548';

export const PLACE = {
  key: 'universitaetskirche',
  name: 'Universitätskirche',
  localName: 'University Church',
  kind: 'church',
  built: { from: 1683, to: 1689, rebuilt: [1956, 1957] }, // Bieri: «Baubeginn der Barockkirche ist 1683. Sie wird 1689 in Gebrauch genommen»; de: «In den Jahren 1956/57 … wieder aufgebaut»
  war: { state: 'ruin', rebuilt: 1957, source: 'German Wikipedia, «Universitätskirche (Freiburg im Breisgau)»: «Beim Luftangriff auf Freiburg am 27. November 1944 … brachen die Gewölbe ein und die gesamte Innenausstattung … ging durch Brand verloren. In den Jahren 1956/57 wurde die Kirche … wieder aufgebaut»; Pius Bieri: «Erst die Direkttreffer der modernen Bombardierung von 1944 setzen den Backsteingewölben ein Ende. Sie werden 1956/57 in Stahlbeton neu erstellt», and «Die Fassade hat den Weltkrieg überlebt»' },
  coordinates: [47.995278, 7.847778], // de.wikipedia «Universitätskirche (Freiburg im Breisgau)», {{Coordinate}} 47°59′43″ N, 7°50′52″ E
  osm: NAVE,
  sources: [
    'German Wikipedia, «Universitätskirche (Freiburg im Breisgau)»: the former Jesuit church, dedicated to the Immaculate Conception, «an die Solothurner Jesuitenkirche angelehnt»; «Von 1683 bis 1701 erbaute der Jesuiten-Ordensbruder Heinrich Mayer für das Jesuitenkolleg eine Kirche»; to the university after the order was dissolved; the first archbishop of Freiburg, Bernhard Boll, consecrated here on 21 October 1827; on 27 November 1944 «brachen die Gewölbe ein» and the whole interior burned; rebuilt 1956/57 under Horst Linde and Hans Rolli, the vaults in reinforced concrete; «Die von Süden nach Norden ausgerichtete Kirche ist eine barocke Wandpfeilerkirche. Die südliche Eingangsfassade an der Freiburger Bertoldstraße ist durch Elemente aus rotem Sandstein im Wechsel mit Putzflächen gegliedert. Im Norden ist an das Chorhaupt ein relativ niederer Glockenturm mit Zwiebelhaube angebaut»; in the front «in Konchen die Figuren von Aloisius von Gonzaga und Stanislaus Kostka»; coordinates 47°59′43″ N, 7°50′52″ E',
    'Pius Bieri, «Universitätskirche und Jesuitenkolleg Freiburg im Breisgau», sueddeutscher-barock.ch (edition of 21 October 2025; linked from the German Wikipedia): «Baubeginn der Barockkirche ist 1683. Sie wird 1689 in Gebrauch genommen», built while Freiburg was French; the roof 1686, the vaults, galleries and show front 1687; planned, it must be, by the Jesuit brother Heinrich Mayer, the church of Solothurn its model; «Der Chorturm kann bis 1689 nur bis zum Kranzgesims hochgeführt werden … 1725–1727 wird das neun Meter hohe Glockengeschoss deshalb in Zimmermannskonstruktion erstellt und mit einem Zwiebelhelm bekrönt»; the church to the university in 1777; repaired 1826; «Gesamtlänge 41,7 m, Gewölbeweite 11,4 m, Gesamtbreite 20,4 m, Höhe Langhaus 19,2 m»; «Die Fassade hat den Weltkrieg überlebt. Das untere Geschoss ist mit massigen Pilastern toskanischer Ordnung in drei Felder gegliedert»; «Das heutige nüchterne Giebelgeschoss ist ein undatiertes Werk des Klassizismus» (a footnote: perhaps of 1826); the dates in the book of 1898 («wahrscheinlich zwischen 1620 und 1630 erbaut») are wrong',
    'Wikimedia Commons, «Jesuitenkirche (Freiburg)» (Joergens.mi, 2009, CC BY-SA 3.0): the front square on — the pilasters, the cornice, the door, the oval and the tall windows, the niches with their statues, the gable storey with its urns and pediment',
    'Wikimedia Commons, «Universitätskirche (Freiburg) 26674» (joergens.mi, 2014, CC BY-SA 3.0): the tower from the north-west — the stone shaft, the eight-sided belfry clad in copper with its louvres, the onion, the cross; the tall arched windows of the side',
    'Wikimedia Commons, «Bertoldstraße mit Universitätskirche von Westen» (Gottlieb Theodor Hase, about 1860, Augustinermuseum, CC0): the front and its gable storey as they are today',
    'Wikimedia Commons, «Freiburg: Universitätskirche, Außenansicht» (Willy Pragher, 2 May 1957, Landesarchiv Baden-Württemberg, Staatsarchiv Freiburg W 134 Nr. 047334, CC BY 4.0): the front just after the rebuilding',
    'OpenStreetMap, way 106950622 (building=church, height=28, roof:shape=gabled) and its building:parts: the nave (way 550739050: height 24, gabled, roof 9 m, building:colour lightgoldenrodyellow, roof:colour darkred), the choir (ways 550739049 and 550739048: height 21), the tower (way 550742107: height 20; way 550742108: onion, height 31, roof 4 m)',
  ],
  assumptions: [
    'the heights of the front and the size of its parts, read off a photo taken square on and scaled to OpenStreetMap: the top of the pediment at the church’s 28 m, the width the nave’s 20.55 m (Bieri gives 20.4)',
    'the tower: its shaft as high as OpenStreetMap’s stone part (20 m), the belfry Bieri’s 9 m above it, the onion OpenStreetMap’s 4 m above that — which puts the onion’s top at 33 m where OpenStreetMap says 31',
    'the windows of the long sides and their number (the photo shows the west side in part; the east side is behind the Alte Universität)',
    'the ruin of 1944–57 is drawn, like every ruin in the viewer, as a burnt shell of the whole church, although its front survived',
    'the front is drawn as today at every stop of the timeline (the photograph of 1860 already shows it so)',
    'the shades of the sandstone, the plaster, the copper and the tiles; left out: the statues’ detail, the clock, the street lamps',
  ],
  card: {
    title: 'Universitätskirche',
    years: '1683 – 1689 · belfry 1725–27 · rebuilt 1956–57',
    text: [
      'The church of the Jesuit college, begun in 1683 and in use from March 1689 — built while Freiburg belonged to France, after the plans, it must be, of the Jesuit brother Heinrich Mayer, who had designed the almost identical church at Solothurn. When the order was dissolved in 1773 it passed to the university, and has been the University Church since.',
      'Its front on Bertoldstraße is of red and buff sandstone and plaster: four heavy pilasters below, the door and a tall window in the middle, and in niches the Jesuit saints Aloysius Gonzaga and Stanislaus Kostka. The low tower behind the choir could only be built up to its cornice by 1689; its timber belfry and onion dome were added in 1725–27.',
      'In the raid of 27 November 1944 its vaults fell in and the whole baroque interior burned; the front survived. It was rebuilt in 1956–57, the vaults in reinforced concrete. The model shows the burnt church as a shell from 1944 to 1957, as it does every ruin.',
      'The sources disagree on the dates: Pius Bieri gives 1683–1689, the German Wikipedia 1683–1701, the book of 1898 «probably between 1620 and 1630» (wrong, says Bieri). The heights of the front are read off a photo and scaled to OpenStreetMap; the tower’s add up to 33 metres to the top of its onion, where OpenStreetMap says 31.',
    ],
  },
};

export function build(kit, parts) {
  const nave = parts.find((b) => b.id === NAVE), towerPart = parts.find((b) => b.id === TOWER[0]);
  if (!nave || !towerPart) throw new Error('Universitätskirche: OSM parts missing from city.json');
  kit.osm(parts.filter((b) => !TOWER.includes(b.id)).map((b) => ({ ...b, colour: PLASTER, roofColour: ROOF })), { walls: KIND.PLAIN });

  // the frame: on the nave's middle, x along it towards the front (south), z across
  const box = orientedBox(nave.rings[0]);
  let u = box.u; if (u[1] < 0) u = [-u[0], -u[1]]; // (towards the street, south: +z in the world)
  const F = kit.frame({ x: box.c[0], z: box.c[1], angle: Math.atan2(-u[1], u[0]), kind: KIND.PLAIN });
  const hl = box.hl, W = box.hw * 2, X = hl; // (the front's plane)
  // the photo of 2009 (display pixels, 1328 wide): the front from 85 to 1235 and its middle at 660; the ground at 1870,
  // the top of the pediment at 160 (see the top)
  const sx = W / 1150, sy = 28 / 1710, U = (px) => (px - 660) * sx, V = (py) => (1870 - py) * sy;
  const shape = (pts) => new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b)));
  // a flat outline (u across, v up) set out of the front by `off`, or a slab of it `depth` deep
  const face = (pts, off, colour) => F.put(new THREE.ShapeGeometry(shape(pts)).rotateY(Math.PI / 2).translate(X + off, 0, 0), colour);
  const slab = (pts, from, depth, colour) => F.put(new THREE.ExtrudeGeometry(shape(pts), { depth, bevelEnabled: false }).rotateY(Math.PI / 2).translate(X + from, 0, 0), colour);
  const rect = (u0, u1, v0, v1) => [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  const R = (px0, px1, py1, py0) => rect(U(px0), U(px1), V(py0), V(py1)); // (from the photo: left, right, top, bottom)
  const arch = (u0, u1, v0, spring, N = 8) => { const c = (u0 + u1) / 2, r = (u1 - u0) / 2, pts = [[u0, v0], [u1, v0]]; for (let i = 0; i <= N; i++) { const a = (Math.PI * i) / N; pts.push([c + r * Math.cos(a), spring + r * Math.sin(a)]); } return pts; };
  const oval = (cu, cv, ru, rv, N = 14) => Array.from({ length: N }, (_, i) => [cu + ru * Math.cos((2 * Math.PI * i) / N), cv + rv * Math.sin((2 * Math.PI * i) / N)]);

  // 1. the lower storey: a wall across the nave's end, the cornice, the plinth, the four great pilasters
  const top1 = V(780);
  slab(rect(-W / 2, W / 2, -1, top1), -0.6, 0.8, PLASTER);
  slab(rect(-W / 2 - 0.35, W / 2 + 0.35, V(850), top1), 0.2, 0.55, SAND);            // (the main cornice)
  slab(rect(-W / 2, W / 2, -1, V(1810)), 0.2, 0.35, SAND);                            // (the plinth)
  for (const [a, b] of [[95, 255], [375, 545], [790, 950], [1065, 1230]]) {
    slab(R(a, b, 850, 1810), 0.2, 0.45, SAND);
    slab(R(a - 15, b + 15, 1010, 1060), 0.65, 0.12, SAND_LIGHT);                      // (the capitals)
  }
  // the middle field: the door, the oval window and its hood, the tall window and its little pediment
  face(R(585, 760, 1580, 1870), 0.22, SAND); face(R(600, 745, 1600, 1860), 0.24, OPENING);
  face(oval(U(672), V(1500), 0.75, 0.42), 0.22, SAND); face(oval(U(672), V(1500), 0.55, 0.3), 0.24, OPENING);
  face(arch(U(520), U(825), V(1450), V(1450) + 0.3), 0.22, SAND);
  face(arch(U(565), U(755), V(1370), V(1100)), 0.22, SAND); face(arch(U(590), U(730), V(1350), V(1100)), 0.24, OPENING);
  face([[U(560), V(990)], [U(760), V(990)], [U(660), V(920)]], 0.22, SAND);
  // the side fields: a small window, a niche with its statue, a plain panel below
  for (const m of [-1, 1]) {
    const c = 660 + m * (660 - 325), at = (px) => c + (px - 325);
    face(R(at(280), at(370), 1140, 1250), 0.22, SAND); face(R(at(290), at(360), 1150, 1240), 0.24, OPENING);
    face(arch(U(at(260)), U(at(390)), V(1590), V(1340)), 0.22, SAND); face(arch(U(at(275)), U(at(375)), V(1590), V(1350)), 0.24, '#8f8576');
    F.box(0.6, V(1430) - V(1520), 0.6, X + 0.5, V(1520), U(at(325)), WHITE); F.cylinder(0.32, V(1380) - V(1430), X + 0.5, V(1430), U(at(325)), WHITE, 8, 0.2); // (the statue, simply)
    face(R(at(265), at(385), 1600, 1740), 0.22, PLASTER);
  }

  // 2. the gable storey: curved sides from two pedestals with urns, the middle part with its opening, cornice and
  //    pediment
  const curve = []; for (let i = 0; i <= 10; i++) { const t = i / 10; curve.push([U(230 + 170 * t), V(630) + (V(380) - V(630)) * Math.sin((t * Math.PI) / 2) ** 2]); }
  const gable = [[U(230), top1], [U(1090), top1], ...curve.map(([a, b]) => [-a, b]), [U(395), V(380)], ...curve.slice().reverse()];
  slab(gable, -0.4, 0.75, PLASTER);
  slab(R(395, 925, 380, 780), 0.35, 0.25, PLASTER);
  for (const [a, b] of [[420, 505], [820, 905]]) slab(R(a, b, 400, 780), 0.6, 0.25, SAND);   // (its pilasters)
  slab(R(380, 940, 330, 400), 0.35, 0.55, SAND);                                             // (its cornice)
  slab([[U(380), V(330)], [U(940), V(330)], [U(660), V(160)]], 0.35, 0.55, SAND);            // (the pediment)
  face([[U(420), V(345)], [U(900), V(345)], [U(660), V(200)]], 0.92, PLASTER);
  face(arch(U(595), U(725), V(700), V(470)), 0.62, OPENING);
  F.box(0.08, 1.6, 0.08, X + 0.6, V(160), 0, DARK); F.box(0.08, 0.08, 0.9, X + 0.6, V(160) + 1.15, 0, GOLD);   // (the cross on top)
  for (const m of [-1, 1]) { // (the pedestals and urns)
    const z = m * U(200);
    F.box(1.2, V(560) - top1, 1.1, X + 0.2, top1, z, SAND);
    F.lathe([[0, 0], [0.45, 0.05], [0.55, 0.4], [0.35, 0.8], [0.2, 1.0], [0.05, 1.2], [0, 1.25]], V(560), SAND, 10, X + 0.2, z);
  }

  // 3. the long sides: tall arched windows in the nave's three bays and the gallery bay
  for (const side of [-1, 1]) for (let k = 0; k < 4; k++) {
    const x = -hl + 4 + ((2 * hl - 6) * k) / 3.4, z = side * (W / 2 + 0.03), turn = side > 0 ? 0 : Math.PI;
    const g = new THREE.ShapeGeometry(shape(arch(-0.9, 0.9, 6.5, 11.6))).rotateY(turn).translate(x, 0, z);
    F.put(g, OPENING);
  }

  // 4. the tower: the stone shaft on OSM's outline, the copper belfry of 1725–27, the onion, the cross
  const tb = orientedBox(towerPart.rings[0]), s = Math.min(tb.hl, tb.hw) * 2;
  const G = kit.frame({ x: tb.c[0], z: tb.c[1], angle: Math.atan2(-tb.u[1], tb.u[0]), kind: KIND.PLAIN });
  G.box(s, T.shaft + 1, s, 0, -1, 0, PLASTER);
  for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) G.box(0.7, T.shaft + 1, 0.7, (x * (s - 0.6)) / 2, -1, (z * (s - 0.6)) / 2, SAND); // (its corners)
  G.box(s + 0.5, 0.45, s + 0.5, 0, T.shaft - 0.45, 0, SAND);
  const r8 = (s / 2) * 0.95 / Math.cos(Math.PI / 8);
  G.cylinder(r8 + 0.35, 0.5, 0, T.shaft, 0, COPPER, 8, r8, Math.PI / 8);                 // (the flared foot of the belfry)
  G.cylinder(r8, T.belfry - T.shaft - 0.5, 0, T.shaft + 0.5, 0, COPPER, 8, r8, Math.PI / 8);
  for (let i = 0; i < 8; i += 2) { // (tall louvred openings on four of its eight sides)
    const a = (Math.PI / 4) * i, r = r8 * Math.cos(Math.PI / 8) + 0.02;
    G.panel(0.8, 4.2, r * Math.cos(a), T.shaft + 2.6, -r * Math.sin(a), a, OPENING);
  }
  G.cylinder(r8 + 0.25, 0.35, 0, T.belfry, 0, DARK, 8, r8 + 0.25, Math.PI / 8);
  G.lathe([[r8 * 0.9, 0], [r8 * 1.12, 0.8], [r8 * 1.0, 1.7], [r8 * 0.55, 2.6], [0.35, 3.3], [0.25, 3.65], [0.3, 3.85], [0, 4.0]], T.belfry + 0.35, COPPER, 12);
  G.box(0.1, 2.2, 0.1, 0, T.onion, 0, DARK); G.box(0.1, 0.1, 0.8, 0, T.onion + 1.6, 0, DARK);

  return { anchor: F.toWorld(0, 0), top: V(160) };
}
