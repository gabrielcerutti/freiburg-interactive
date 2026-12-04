// The Hauptfriedhof: Freiburg's main cemetery, opened in 1872 and laid out at today's size from 1894 to 1899, with its
// gate, its domed Einsegnungshalle, the Mitscherlich family's chapel of 1901 and the crematorium of 1914.
//
// What the viewer draws without this file: the cemetery's ground (OpenStreetMap's relation 13108791, landuse=cemetery,
// drawn green like the other cemeteries; its paths and trees). That outline is also this place's AREA (PLACE_AREAS in
// osm-ids.js): it is lit with the place and a click anywhere on it picks the place (src/area.js).
//
// How it is made:
//   - The Einsegnungshalle (OSM way 151260267 and its building:parts, which carry only heights OSM marks as estimated):
//     drawn by hand in a frame at the middle of its dome, x towards its front, which looks down the main path to the
//     gate (the plan of 1898, «Situationsplan»). From OSM's parts: the square under the dome (about 12 m a side), the
//     four short arms of the Greek cross (about 3.6 m deep, as wide as the square), the corners between them and the
//     dome's round part (its radius gives the drum's). From the book of 1898: «ihrer Gesammthöhe bis zum Kreuz auf der
//     Kuppel von 33 m», «im Aeusseren ganz massiv mit Hausteinen verkleidet, die Kuppel mit Kupfer eingedeckt». The
//     heights between the ground and the cross are read off the book's photograph of 1898 (plate 417), scaled to those
//     33 m: the corners 7.5 m, the arms' cornices 12 m and their pediments 16 m, the octagonal drum with its round
//     windows to 21 m, the ribbed dome to 25.5 m, the lantern and its small dome to 30.6 m, then the cross. A portal
//     and a lunette in the front arm, a lunette in each of the others (the photographs).
//   - The range behind the hall (OSM's other parts of way 151260267), as the book of 1898 names its rooms in a row:
//     the service building with the keeper's flat «im Mansardenstock», the covered passage, the large mortuary,
//     another passage and the hall for the infectious dead. Drawn by the viewer from OSM's parts, with heights and
//     roofs of our own.
//   - The gate (OSM way 553651863, «Eingangstor», height 11 m, roof 2 m): a triumphal arch with three passages (de.
//     wikipedia), as the photograph of 2007 shows it: a higher middle under a pediment, the two side arches lower,
//     and between them dark columns on pedestals, two to each side. OSM's outline is 10.5 m long and 1.8 m deep; the
//     photograph makes the gate look wider, some 12 to 14 m (judged against the 2.2 m wall beside it), and the outline
//     is kept: the card does not give a width.
//   - The crematorium (OSM way 29582906, 22.3 × 12.4 m, building:material=sandstone, roof:material=copper), from 1914:
//     «in Form eines römischen Tempels mit nach außen gezogenen Wänden der Cella (eines sogenannten Pseudoperipteros)»,
//     «eine offene 35 qm große Vorhalle, welcher eine Freitreppe vorgelagert ist», the fire bowl on three legs over the
//     front gable (Faller 2000). Its front is the outline's south-west end (the photograph of 2010 shows the portico to
//     the right of a long side with the Black Forest behind it). A podium, the cella with half-columns along its sides,
//     four columns in front and one more at each side of the portico, the entablature, the pediments and a green roof.
//   - The Mitscherlich chapel (OSM way 153667321, its two parts), from 1901: yellow brick with red sandstone, a steep
//     slate roof over the nave and a pyramid over the apse (the photograph of 2010), drawn by the viewer from OSM's
//     parts with heights of our own.
// Each building stands on the ground under it (they are up to 300 m apart). Every piece is dated: the hall, its range
// and the gate from 1898, the chapel from 1901, the crematorium from 1914 (kit.during).
//
// ASSUMED: every height but the hall's 33 m and the gate's 11 m (OSM's); the hall's plan where OSM's parts are rough
// (the corners filled out to squares); the openings (where, how many, how big); the range's roofs; the gate's
// proportions along its outline; the crematorium's columns, podium and portico depth (from its 35 m²); the colours
// (the photographs); the copper drawn green at every year — it was new and brown in 1898, and when it turned is not
// known. Not drawn: the cemetery's walls (2.2 m, the book of 1898) and graves, the angels on the gate, the memorial of
// the raid of 1944 and the Germania (1929), the Friedhofsverwaltung of 2018 (left to the city), what stood before 1898
// (the mortuary and the hall of vaults of 1872 and the Magdalenenkapelle of 1905, all lost in 1944, have no place in
// OSM). The place begins in 1898, when the cemetery reached the outline drawn: the smaller cemetery of 1872 is in the
// plan of 1875 under it.

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'hauptfriedhof',
  name: 'Hauptfriedhof',
  localName: 'Main Cemetery',
  kind: 'group',
  built: { from: 1872, enlarged: 1894, to: 1899 }, // de.wikipedia: «am 1. November 1872 … eröffnet», «In den Jahren 1894–1899 erhielt der Friedhof seine heutige Ausdehnung»
  // The outline drawn (today's 27 hectares) is the cemetery's from its enlargement: the book of 1898 says the new
  // buildings were finished «im Herbst 1898» and the opening of the enlarged cemetery «erfolgt im Herbste dieses
  // Jahres (1898)»; the German Wikipedia has the hall consecrated in 1899. 1898 is taken, the card says both.
  since: 1898,
  // The raid destroyed the old buildings of 1872 and the Magdalenenkapelle, which are not drawn, and damaged the
  // Einsegnungshalle and the Mitscherlich chapel, which are.
  war: { state: 'damaged', source: 'German Wikipedia, «Hauptfriedhof Freiburg im Breisgau»: «Bei der Bombardierung Freiburgs am 27. November 1944 wurden die alte Leichen- und Gruftenhalle sowie die Magdalenenkapelle und zahlreiche Gräber zerstört, die Einsegnungshalle und Mitscherlichkapelle erlitten Beschädigungen»' },
  coordinates: [48.00746, 7.844952], // German Wikipedia, «Hauptfriedhof Freiburg im Breisgau» (its coordinate template: 48.00746, 7.844952): at the gate
  osm: 'w553651863',
  sources: [
    'German Wikipedia, «Hauptfriedhof Freiburg im Breisgau» (as of 4 December 2026): «wurde 1872 angelegt. Er umfasst eine Fläche von 27,11 Hektar und befindet sich im Süden des Stadtteils Brühl»; the first cemetery north of the Münster, moved in 1515 to St. Nikolaus in the Neuburg, lost in 1678 to Vauban’s fortifications, then the Alter Friedhof; «am 1. November 1872 der damals noch weit vor den Toren der Stadt gelegene Neue Friedhof eröffnet. Er umfasste damals die heutigen Grabfelder 1–12, eine Leichen- und eine Gruftenhalle»; 1880 extended west by fields 13–23; «In den Jahren 1894–1899 erhielt der Friedhof seine heutige Ausdehnung. In dieser Zeit entstanden auch das neue Hauptportal und die Einsegnungshalle»; 1901 the Mitscherlich family’s chapel; 1905 the Magdalenenkapelle by Max Meckel; «1914 wurde das Krematorium seiner Bestimmung übergeben»; the brass players on Christmas Eve since 1927; the raid of 27 November 1944 (quoted in `war`); from 1894 «eine Gestaltung in Form eines Parkfriedhofs: Die Wege verliefen nunmehr radial ohne rechtwinklige Kreuzungen», a pond in the north; the 1,664 dead of the raid buried before the hall, the memorial after Martin Zimber with words by Reinhold Schneider, consecrated on 27 November 1958; the Germania by Karl Albiker, 1929; the gate «triumphbogenartig … mit drei Durchgängen», two pairs of angels holding bronze plaques with 1894 and 1899; «Die 1899 eingeweihte Einsegnungshalle im Stil der Neorenaissance ist ein Kuppelbau über dem Grundriss eines Griechischen Kreuzes mit einer Höhe von 33 m»; the crematorium decided on 6 November 1912 «mit 56 zu 52 Stimmen», built under Rudolf Thoma and Mathias Stammnitz «in Eisenbeton», in operation from 15 April 1914; the coordinates (48.00746 N, 7.844952 E)',
    'Mathias Stammnitz, «Der neue Friedhof», in: Badischer Architekten- und Ingenieur-Verband (ed.), «Freiburg im Breisgau. Die Stadt und ihre Bauten», Freiburg 1898, pp. 415–422 (the transcript on German Wikisource): in 1894 «zu dem bestehenden 75,000 qm grosen Areal noch 196,000 qm vom Tennenbacherfeld erworben, so dass die nunmehrige Gesammtgrösse des Friedhofes 271,000 qm beträgt»; «eine 2,20 m hohe Umfassungsmauer mit Thorbau am Hauptzugang»; built to the plans of the city’s building office under Thoma and Stammnitz, «im Herbst des Jahres 1894 begonnen und im Herbst 1898 vollendet»; the hall «nach Art der oberitalienischen Centrallkirchen der Hoch-Renaissanceperiode», «Gesammthöhe bis zum Kreuz auf der Kuppel von 33 m und einem Gesammtflächeninhalt von rund 250 qm», «im Aeusseren ganz massiv mit Hausteinen verkleidet, die Kuppel mit Kupfer eingedeckt»; inside «der 10,25 m im Quadrat messende Kuppelbau auf acht polirten Granitsäulen», the dome room 20 m high, room «für 300–400 stehende Personen», a crypt below; the service building with the keeper’s flat «im Mansardenstock», the large mortuary and the hall for the infectious dead; «Die Eröffnung der neuen Friedhofanlage erfolgt im Herbste dieses Jahres (1898)»; plates 415 (the gate), 416 (the site plan) and 417 (the hall)',
    'Joachim Faller, «Das Freiburger Krematorium und seine Vorgeschichte», Freiburger Diözesan-Archiv 120 (2000), pp. 249–260, as published by the journal Friedhof und Denkmal (fof-ohlsdorf.de, 2006): Thoma’s plan after a competition of 1907/08 whose 84 entries were not used; «Der Bau wurde in Form eines römischen Tempels mit nach außen gezogenen Wänden der Cella (eines sogenannten Pseudoperipteros) mit griechischen Elementen errichtet»; «einen Versammlungsraum von 140 qm für etwa 250 Personen»; «eine offene 35 qm große Vorhalle, welcher eine Freitreppe vorgelagert ist»; «in Eisenbeton ausgeführt und mit Kunststein verkleidet»; «Die beiden Dreiecksgiebel wurden von dreibeinigen Feuerschalen bekrönt, von welchen nur noch die vordere erhalten ist»; the chimney «unter der Feuerschale über dem hinteren Giebeldreieck verborgen»; the furnace in the basement; the first cremation on 15 April 1914',
    'OpenStreetMap: relation 13108791 (landuse=cemetery, «Hauptfriedhof Freiburg»), the cemetery’s outline; way 151260267 («Einsegnungshalle», amenity=funeral_hall, fixme=heights estimated) with its building:parts (the dome 14 m with a 10 m dome roof, the arms 8 m: estimates); way 553651863 («Eingangstor», height 11 m, roof:height 2 m, gabled); way 29582906 («Krematorium Freiburg», building:colour=cornsilk, building:material=sandstone, roof:material=copper, gabled); way 153667321 («Mitscherlich Kapelle») with two parts, gabled and pyramidal',
    'Wikimedia Commons, «Freiburg Bauten b 417» (the book of 1898, public domain): the hall when new — the cross’s arms under pediments, the lower corners with arched windows, the octagonal drum with round windows and scrolls, the ribbed dome, the open lantern, the cross',
    'Wikimedia Commons, «Aerial View - Freiburg im Breisgau-Hauptfriedhof2» (Taxiarchos228, 2012, CC BY 3.0): the hall from above — the green copper of the dome, the lantern and the arms’ roofs, the range behind it',
    'Wikimedia Commons, «Freiburg Eingangstor Hauptfriedhof» (Michael Zaschka, 12 September 2007, CC BY 3.0; de.wikipedia’s photograph of the gate): the gate from outside — the high middle arch under a pediment, the lower side arches, the dark columns, the angels with the plaques 1894 and 1899, the brick wall beside it',
    'Wikimedia Commons, «Krematorium Freiburg Hauptfriedhof» (Dr. med. Mabuse, 2010, CC BY-SA 3.0) and «Hauptfriedhof (Freiburg) 10» (joergens.mi, 2010, CC BY-SA 3.0): the crematorium — the podium, the portico with its fluted columns, the half-columns along the side, the fire bowl on the front gable, the pale green roof',
    'Wikimedia Commons, «Mitscherlichkapelle Hauptfriedhof Freiburg» (Dr. med. Mabuse, 2010, CC BY-SA 3.0): the chapel — yellow brick, red sandstone at the corners and round the openings, a steep slate roof and the apse under a pyramid',
  ],
  assumptions: [
    'every height but the hall’s 33 metres to the cross (the book of 1898) and the gate’s 11 metres (OpenStreetMap): the hall’s read off the photograph of 1898 scaled to its 33 metres; the others from the photographs',
    'the hall’s plan where OpenStreetMap’s parts are rough: the four corners between the arms filled out to squares',
    'the range behind the hall: its heights and roofs (a mansard over the service building, as the book of 1898 says; hipped and pyramid roofs over the mortuaries)',
    'the gate: its proportions along OpenStreetMap’s outline, which is 10.5 metres long — the photograph makes it look wider, some 12 to 14 metres',
    'the crematorium: the podium’s height, the number of columns, the portico’s depth (from its 35 square metres), the windows',
    'the openings of every building: where, how many and how big',
    'the colours, from the photographs; the copper drawn green at every year, though it was new and brown in 1898',
    'the outline lit when the place is picked is the cemetery of today, drawn from 1898, when the enlargement was finished; the smaller cemetery of 1872 to 1894 is not drawn',
    'not drawn: the walls round the cemetery, the graves, the angels on the gate, the memorials, the buildings of 1872 and the Magdalenenkapelle, which were lost in 1944',
  ],
  card: {
    title: 'Hauptfriedhof',
    years: 'Opened 1872 · enlarged 1894–1899 · crematorium 1914',
    text: [
      'Freiburg’s main cemetery, 27 hectares in the south of the Brühl, laid out as a park: from the gate on the Friedhofstraße a straight avenue leads to the domed hall, and around it the paths curve between the fields of graves. The city’s first burial ground lay north of the Münster; it was moved in 1515 to St. Nikolaus in the Neuburg, lost in 1678 to Vauban’s fortifications, and followed by the Alter Friedhof. When that was full, the new cemetery opened on 1 November 1872, then far outside the town, and was extended to the west in 1880.',
      'In 1894 the city bought 19.6 hectares of the Tennenbacher Feld and brought the cemetery to 27.1 hectares, its size today. The city’s building office under Rudolf Thoma and Mathias Stammnitz built a new gate, a triumphal arch with three passages where angels hold plaques with the years 1894 and 1899, and the Einsegnungshalle, the hall for funeral services: a domed building on a Greek cross after the central churches of the Italian Renaissance, faced in stone, its dome covered in copper, 33 metres high to the cross. Behind it lay the mortuaries and the keeper’s flat. The book on the city’s buildings of 1898 says the buildings were finished in the autumn of 1898; the German Wikipedia says the hall was consecrated in 1899.',
      'The Mitscherlich family’s chapel followed in 1901. The crematorium was argued over for years and decided on 6 November 1912 by 56 votes to 52; Thoma and Stammnitz built it in reinforced concrete faced with cast stone, as a Roman temple with columns set into its walls, and it began work on 15 April 1914. The fire bowl over its front gable is the one left of two; the chimney was hidden under the other.',
      'The raid of 27 November 1944 destroyed the old mortuary, the hall of vaults and the Magdalenenkapelle of 1905, and many graves; the hall and the Mitscherlich chapel were damaged. 1,664 of the raid’s dead lie before the hall, under a memorial consecrated on 27 November 1958. Since 1927 brass players have played carols before the hall on Christmas Eve; only after the raid of 1944 and in 2020 did they not.',
    ],
  },
};

const HALL = { corner: 7.5, eaves: 12, pediment: 16, drum: 21, dome: 25.5, lantern: 28.6, top: 30.6, cross: 33 }; // (from 1898: see above)
const CREM = { podium: 2.2, columns: 8.6, eaves: 10, ridge: 12.6, porch: 3.2 };
const GATE = { side: 7, middle: 9.3, top: 11 };
const STONE = '#ddcca6', DARKER = '#c9b58d', COPPER = '#6fa08f', GOLD = '#b8974a', OPENING = 'OPENING';
const RANGE_ROOF = '#6e5d52', CAST = '#e4d29e', GRANITE = '#5d6462', BRICK = '#d4b97c', REDSTONE = '#9b5a4c', SLATE = '#4d5157';

/** OSM's ids in this place */
const ID = {
  core: 'w307508411', dome: 'w307507285', arms: ['w307507286', 'w307507287', 'w307507289', 'w307507290'],
  service: 'w307508815', passage1: 'w307508816', mortuary: 'w307508818', passage2: 'w307508817', infectious: 'w307507293',
  gate: 'w553651863', crematorium: 'w29582906', nave: 'w1322720215', apse: 'w1322720216',
};

export function build(kit, parts, city, ground) {
  const get = (id) => { const b = parts.find((p) => p.id === id); if (!b) throw new Error(`Hauptfriedhof: the OSM part ${id} is missing from city.json`); return b; };
  const ring = (id) => get(id).rings[0];
  const mid = (pts) => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
  const foot = (pts) => Math.max(0, Math.min(...pts.map((p) => ground(...p))) - 0.3); // (the lowest ground under them)
  // a frame at `o` whose x runs along `d` (a unit vector in world x, z), and the world → frame conversion
  const frameAt = (k, o, d, kind = KIND.PLAIN) => {
    const F = k.frame({ x: o[0], z: o[1], angle: Math.atan2(-d[1], d[0]), kind });
    const local = ([x, z]) => [(x - o[0]) * d[0] + (z - o[1]) * d[1], (x - o[0]) * -d[1] + (z - o[1]) * d[0]];
    return { F, local };
  };
  const unit = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  // a triangular prism: a gable `w` wide and `h` high (across z, up y), `len` long along x, centred on x, z
  const gable = (F, len, w, h, x, y, z, colour, rotY = 0) => {
    const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
    const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false }).translate(0, 0, -len / 2).rotateY(Math.PI / 2);
    F.put(g, colour, new THREE.Matrix4().makeTranslation(x, y, z).multiply(new THREE.Matrix4().makeRotationY(rotY)));
  };
  // an arched opening on a wall facing `normal` (an angle as panel's): a panel with a half disc on top
  const arch = (F, w, h, x, y, z, normal, colour = OPENING) => {
    F.panel(w, h - w / 2, x, y, z, normal, colour);
    const disc = new THREE.CircleGeometry(w / 2, 10, 0, Math.PI).rotateY(normal + Math.PI / 2);
    F.put(disc, colour, new THREE.Matrix4().makeTranslation(x, y + h - w / 2, z));
  };
  const lunette = (F, r, x, y, z, normal) => F.put(new THREE.CircleGeometry(r, 12, 0, Math.PI).rotateY(normal + Math.PI / 2), OPENING, new THREE.Matrix4().makeTranslation(x, y, z));

  // ------------------------------------------------------------------------------------------ 1. the Einsegnungshalle
  const core = ring(ID.core), c = mid(ring(ID.dome)), gate = mid(ring(ID.gate));
  // its front: the side of the square under the dome that looks most towards the gate
  const e1 = unit(core[0], core[1]), e2 = unit(core[1], core[2]), toGate = unit(c, gate);
  const front = [e1, e2, [-e1[0], -e1[1]], [-e2[0], -e2[1]]].sort((a, b) => (b[0] * toGate[0] + b[1] * toGate[1]) - (a[0] * toGate[0] + a[1] * toGate[1]))[0];
  const { F: H, local: inHall } = frameAt(kit, c, front);
  const hallParts = [ID.core, ID.dome, ...ID.arms].flatMap(ring);
  const y0 = foot(hallParts);
  const s = core.map(inHall).reduce((m, [x, z]) => m + Math.max(Math.abs(x), Math.abs(z)), 0) / core.length; // (half the square's side)
  const armPts = ID.arms.flatMap(ring).map(inHall);
  const out = Math.max(...armPts.map(([x, z]) => Math.max(Math.abs(x), Math.abs(z)))); // (how far the arms reach)
  const R = ring(ID.dome).map(inHall).reduce((m, [x, z]) => m + Math.hypot(x, z), 0) / ring(ID.dome).length; // (the drum's)
  if (!(s > 3 && s < 10 && out > s + 1 && out < s + 8 && R > 3 && R < 9)) throw new Error(`Hauptfriedhof: the hall's measurements are off (${s}, ${out}, ${R})`);

  H.box(2 * s, HALL.pediment, 2 * s, 0, y0, 0, STONE); // the square under the dome, up to the pediments' tops
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2, cx = Math.cos(a), cz = -Math.sin(a); // (arm k points to (cx, cz): k = 0 the front)
    const at = (along, across) => [cx * along - cz * across, cz * along + cx * across];
    const depth = out - s + 0.2, [ax, az] = at(s + depth / 2 - 0.2, 0);
    H.box(depth, HALL.eaves, 2 * s, ax, y0, az, STONE, a); // the arm
    H.box(depth + 0.3, 0.5, 2 * s + 0.4, ax, y0 + HALL.eaves - 0.5, az, DARKER, a); // its cornice
    gable(H, depth + 0.3, 2 * s + 0.4, HALL.pediment - HALL.eaves, ax, y0 + HALL.eaves, az, COPPER, a); // its roof, ridge outwards
    const [px, pz] = at(out + 0.05, 0);
    gable(H, 0.35, 2 * s, HALL.pediment - HALL.eaves - 0.3, px, y0 + HALL.eaves, pz, STONE, a); // its pediment
    // the corner to its left, lower (between arm k and arm k + 1)
    const [qx, qz] = at(s + (out - s) / 2 - 0.3, s + (out - s) / 2 - 0.3);
    H.box(out - s - 0.6, HALL.corner, out - s - 0.6, qx, y0, qz, STONE, a);
    H.box(out - s - 0.3, 0.4, out - s - 0.3, qx, y0 + HALL.corner, qz, DARKER, a);
    // its openings: a lunette under the pediment; the front has the portal under it
    const facing = a, [ox, oz] = at(out + 0.06, 0); // (the arm's face: its normal is its own direction)
    lunette(H, 2.2, ox, y0 + 7.2, oz, facing);
    if (k === 0) arch(H, 2.8, 5, ox, y0 + 0.8, oz, facing);
    else for (const across of [-s + 1.6, s - 1.6]) { const [wx, wz] = at(out + 0.06, across); arch(H, 1.3, 3, wx, y0 + 1.6, wz, facing); }
    // and an arched window in each outer face of its corner (`across` runs towards arm k − 1, at a − π/2)
    const cm = s + (out - s) / 2 - 0.3, cf = out - 0.6 + 0.04;
    for (const [along, across, n] of [[cm, cf, a - Math.PI / 2], [cf, cm, a]]) { const [wx, wz] = at(along, across); arch(H, 1.2, 2.8, wx, y0 + 2.2, wz, n); }
  }
  // the drum: eight sides, a round window in each, a cornice
  H.cylinder(R / Math.cos(Math.PI / 8), HALL.drum - HALL.pediment, 0, y0 + HALL.pediment, 0, STONE, 8, R / Math.cos(Math.PI / 8), Math.PI / 8);
  H.cylinder(R / Math.cos(Math.PI / 8) + 0.35, 0.5, 0, y0 + HALL.drum - 0.5, 0, DARKER, 8, R / Math.cos(Math.PI / 8) + 0.35, Math.PI / 8);
  for (let k = 0; k < 8; k++) {
    const a = (k * Math.PI) / 4, disc = new THREE.CircleGeometry(0.8, 12).rotateY(Math.PI / 2 - a);
    H.put(disc, OPENING, new THREE.Matrix4().makeTranslation(Math.cos(a) * (R + 0.04), y0 + HALL.pediment + 2.6, -Math.sin(a) * (R + 0.04)));
  }
  // the ribbed dome (sixteen faces), the lantern with its openings, its small dome and the cross
  const rise = HALL.dome - HALL.drum, Rd = R * 0.96, lr = 1.25;
  const profile = []; for (let i = 0; i <= 6; i++) { const t = (i / 6) * Math.acos(lr / Rd); profile.push([Rd * Math.cos(t), rise * Math.sin(t) / Math.sin(Math.acos(lr / Rd))]); }
  H.lathe([...profile, [0, rise]], y0 + HALL.drum, COPPER, 16);
  H.cylinder(lr, HALL.lantern - HALL.dome, 0, y0 + HALL.dome, 0, COPPER, 8);
  for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4 + Math.PI / 8, r = lr * Math.cos(Math.PI / 8) + 0.03; H.panel(0.5, 1.8, Math.cos(a) * r, y0 + HALL.dome + 0.7, -Math.sin(a) * r, a, OPENING); }
  H.lathe([[lr + 0.25, 0], [lr + 0.1, 0.5], [0.9, 1.3], [0.35, 1.8], [0.15, HALL.top - HALL.lantern]], y0 + HALL.lantern, COPPER, 8);
  H.beam([0, y0 + HALL.top - 0.1, 0], [0, y0 + HALL.cross, 0], 0.16, GOLD);
  H.beam([0, y0 + HALL.cross - 0.75, -0.5], [0, y0 + HALL.cross - 0.75, 0.5], 0.14, GOLD);

  // ---------------------------------------------------------------------------- 2. the range behind it (OSM's parts)
  const rangePart = (id, height, roofShape, roofHeight) => { const b = get(id); kit.osm([{ ...b, height, minHeight: null, roofShape, roofHeight, colour: STONE, roofColour: RANGE_ROOF }], { walls: KIND.WINDOWS, lift: foot(b.rings[0]) }); };
  rangePart(ID.service, 9, 'mansard', 4); // (the keeper's flat «im Mansardenstock»)
  rangePart(ID.passage1, 3.5, 'flat', 0);
  rangePart(ID.mortuary, 8.5, 'hipped', 3);
  rangePart(ID.passage2, 3.5, 'flat', 0);
  rangePart(ID.infectious, 7, 'pyramidal', 2.5);

  // ------------------------------------------------------------------------------------------------------ 3. the gate
  {
    const g = ring(ID.gate), o = mid(g);
    // its length: the outline's longest direction; its outside: the side away from the hall
    let best = null; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) { const l = Math.hypot(g[j][0] - g[i][0], g[j][1] - g[i][1]); if (!best || l > best.l) best = { l, d: unit(g[i], g[j]) }; }
    const along = best.d, { F: G, local } = frameAt(kit, o, along, KIND.STONE);
    const pts = g.map(local), L = Math.max(...pts.map(([x]) => x)) - Math.min(...pts.map(([x]) => x)), D = Math.max(...pts.map(([, z]) => z)) - Math.min(...pts.map(([, z]) => z));
    const outward = Math.sign(local(c)[1]) > 0 ? -1 : 1; // (the hall lies on the other side: the columns face the street)
    const gy = foot(g), side = 0.2 * L, middle = L - 2 * side;
    G.passage(D, middle, GATE.middle, 0, gy, 0, STONE, { width: 0.42 * middle, spring: 4.6, crown: 4.6 + 0.21 * middle }, Math.PI / 2);
    for (const sx of [-1, 1]) G.passage(D, side, GATE.side, sx * (middle / 2 + side / 2), gy, 0, STONE, { width: 0.6 * side, spring: 2.8, crown: 2.8 + 0.3 * side }, Math.PI / 2);
    G.box(middle + 0.4, 0.5, D + 0.4, 0, gy + GATE.middle - 0.5, 0, DARKER);
    gable(G, D + 0.3, middle + 0.4, GATE.top - GATE.middle, 0, gy + GATE.middle, 0, STONE, Math.PI / 2);
    for (const sx of [-1, 1]) for (const k of [0.3, 0.7]) {
      const x = sx * (0.21 * middle + k * (middle / 2 - 0.21 * middle)), z = outward * (D / 2 + 0.35);
      G.box(0.75, 1.1, 0.75, x, gy, z, STONE); G.cylinder(0.24, 4.6, x, gy + 1.1, z, GRANITE, 10); G.box(0.6, 0.45, 0.6, x, gy + 5.7, z, DARKER);
    }
  }

  // ----------------------------------------------------------------------------------------- 4. the crematorium, 1914
  {
    const k = kit.during({ since: 1914 }), r = ring(ID.crematorium);
    // its four corners: the outline's long sides are its first and third edges; the fifth point bends the front
    const [p0, p1, p2, p3] = r, o = mid([p0, p1, p2, p3]);
    const toFront = unit(mid([p1, p2]), mid([p3, p0])); // (from the north-east end to the south-west one, the portico's)
    const { F: K, local } = frameAt(k, o, toFront, KIND.STONE);
    const pts = r.map(local), L = Math.max(...pts.map(([x]) => x)) - Math.min(...pts.map(([x]) => x)), W = Math.max(...pts.map(([, z]) => z)) - Math.min(...pts.map(([, z]) => z));
    const x0 = Math.min(...pts.map(([x]) => x)), x1 = x0 + L, ky = foot(r), top = ky + CREM.podium;
    K.box(L, CREM.podium, W, (x0 + x1) / 2, ky, 0, CAST); // the podium
    const cellaEnd = x1 - CREM.porch;
    K.box(cellaEnd - x0 - 0.4, CREM.columns - CREM.podium, W - 0.9, (x0 + 0.4 + cellaEnd) / 2, top, 0, CAST); // the cella
    for (let i = 0; i <= 7; i++) for (const sz of [-1, 1]) K.cylinder(0.42, CREM.columns - CREM.podium, x0 + 0.85 + (i * (cellaEnd - x0 - 1.2)) / 7, top, sz * (W / 2 - 0.5), CAST, 10); // (half set into its walls)
    for (const z of [-4.9, -1.65, 1.65, 4.9].map((v) => (v * W) / 12.4)) K.cylinder(0.45, CREM.columns - CREM.podium, x1 - 0.6, top, z, CAST, 12, 0.4); // the portico
    for (const sz of [-1, 1]) K.cylinder(0.45, CREM.columns - CREM.podium, x1 - 0.6 - CREM.porch / 2, top, sz * (4.9 * W) / 12.4, CAST, 12, 0.4);
    K.box(L, CREM.eaves - CREM.columns, W, (x0 + x1) / 2, ky + CREM.columns, 0, CAST); // the entablature
    gable(K, L + 0.3, W + 0.4, CREM.ridge - CREM.eaves, (x0 + x1) / 2, ky + CREM.eaves, 0, COPPER); // the roof
    for (const x of [x0 - 0.1, x1 + 0.1]) gable(K, 0.3, W - 0.2, CREM.ridge - CREM.eaves - 0.25, x, ky + CREM.eaves, 0, CAST); // the pediments
    K.panel(2.2, 4.2, cellaEnd + 0.03, top, 0, 0, OPENING); // the door
    for (let i = 0; i < 6; i++) for (const sz of [-1, 1]) K.panel(0.8, 2.2, x0 + 2.1 + (i * (cellaEnd - x0 - 3.6)) / 5, ky + 5.6, sz * (W / 2 - 0.42), sz > 0 ? -Math.PI / 2 : Math.PI / 2, OPENING);
    // the fire bowl on three legs over the front gable (the one over the back gable, over the chimney, is gone: when is not said)
    const bx = x1 + 0.05, by = ky + CREM.ridge;
    for (let i = 0; i < 3; i++) { const a = (i * 2 * Math.PI) / 3; K.beam([bx + 0.35 * Math.cos(a), by, 0.35 * Math.sin(a)], [bx, by + 1.2, 0], 0.08, GRANITE); }
    K.lathe([[0.12, 0], [0.55, 0.3], [0.65, 0.5], [0.6, 0.55]], by + 1.15, GRANITE, 10, bx, 0);
  }

  // ------------------------------------------------------------------------------------------- 5. the chapel, 1901
  {
    const k = kit.during({ since: 1901 });
    const nave = get(ID.nave), apse = get(ID.apse), lift = foot([...nave.rings[0], ...apse.rings[0]]);
    k.osm([{ ...nave, height: 11, roofShape: 'gabled', roofHeight: 5.5, colour: BRICK, roofColour: SLATE }], { walls: KIND.STONE, lift });
    k.osm([{ ...apse, height: 11.5, roofShape: 'pyramidal', roofHeight: 6, colour: BRICK, roofColour: SLATE }], { walls: KIND.STONE, lift });
    // its red sandstone corners
    const { F: C } = frameAt(k, [0, 0], [1, 0]);
    for (const [x, z] of nave.rings[0]) C.box(0.5, 5.5, 0.5, x, lift, z, REDSTONE);
  }

  return { anchor: c, top: y0 + HALL.cross };
}
