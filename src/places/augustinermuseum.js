// The Augustinermuseum: the former monastery of the Augustinian hermits between the Salzstraße and the Augustinerplatz,
// its church along the street and its convent round two courtyards, the city's museum since 1923.
//
// How it is made:
//   - Everything stands on OpenStreetMap's one outline of the complex (relation 6944: an outer ring with two
//     courtyards), cut into its parts by hand, in a frame along its north edge on the Salzstraße (x eastwards along the
//     street, z to the south). What lies where is read off the outline and the photographs (listed in `sources`): the
//     church along the street, its west gable on the Augustinerplatz; a narrower choir east of the nave, ending in three
//     sides of an octagon (the outline's angled corner at its east end, and a Commons photo that names the
//     «Außenwand des Chorrundes» behind the new building on the Salzstraße); the convent's west wing on the square with a
//     taller corner pavilion at its south end, a wing between the two courtyards, wings to the south and the east; the
//     new building of 2013–2016 in the north-east corner, on the street.
//   - The nave's cornice at 14 m: the German Wikipedia says the cornice that came loose in August 2019 hung «in etwa
//     14 Metern Höhe». The ten oval windows of 1706 (five drawn on the street side, the others face the convent) and
//     the tall round-headed windows under them are drawn as the photo of 2019 shows them.
//   - In its years (kit.during): the white entrance block in front of the west gable from 2010, when the church
//     reopened; before that the west front as in the photographs of 1971 and 2006, a door and a tall round-headed
//     window. The new building on the Salzstraße from 2016; before it, a plain house on its ground.
//
// ASSUMED: every height but the cornice's (read off the photographs: the nave's ridge 22.5 m, the convent's eaves
// 13.5 m and their ridges, the pavilion one storey taller); where the parts meet inside the outline; the choir as high
// at the eaves as the nave, its walls white and without openings (no photo shows them closely); the roofs' shapes away
// from the square; the windows of the convent but on its front to the square (painted by the viewer); the dormers'
// number; the entrance block's height and openings; the new building's height, and what stood on its ground before
// (the English Wikipedia: a gatehouse of 1920, replaced); the shades. At every year before 2010 the west front is drawn
// as in 1971 and 2006: while the church was the city theatre (1823–1910) it had a front building and outside stairs
// (the photograph of 1910), which are not drawn. Not drawn: the cloister inside the courtyards, the chimneys, the walls
// and gates round the garden to the south.

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'augustinermuseum',
  name: 'Augustinermuseum',
  localName: 'Former monastery of the Augustinian hermits',
  kind: 'group',
  built: { from: 1278, consecrated: 1299, museum: 1923 }, // de «Kloster der Augustinereremiten»: «Im Jahre 1278 genehmigte Graf Egino II. die Errichtung eines Augustinerklosters»; «weihte die Augustinerkirche 1299 ein»; «seit 1923 das Augustinermuseum»
  coordinates: [47.993889, 7.8525], // German Wikipedia, «Kloster der Augustinereremiten (Freiburg im Breisgau)»: 47° 59′ 38″ N, 7° 51′ 9″ O
  osm: 'r6944',
  sources: [
    'German Wikipedia, «Kloster der Augustinereremiten (Freiburg im Breisgau)» (as of 17 September 2026): «Die Augustinermönche waren hier von 1278 bis 1783 ansässig»; «Im Jahre 1278 genehmigte Graf Egino II. die Errichtung eines Augustinerklosters nebst einer Kirche auf dem Gelände zwischen der Salzstraße und Stadtmauer», the deed of 6 December 1278; «Der Bischof von Straßburg, Konrad von Lichtenberg, weihte die Augustinerkirche 1299 ein»; «Der Bau der Klosteranlagen begann Anfang des 14. Jahrhunderts»; a delivery note of 1332 for sandstone from the Lorettoberg; «Um- und Neubauten im 17. und 18. Jahrhundert im Stile des Barock»; «1706 wurde das Langhaus der Kirche erhöht und mit 10 ovalen Fenstern ausgestattet»; in 1784 the eight friars ordered into the Franciscan friary; dissolved after the Reichsdeputationshauptschluss of 1803; in the nave «eines der ersten Stadttheater Deutschlands», «welches von 1823 bis 1910 bestand»; a school and an ammunition store; from 1874 the city’s antiquities; «Was als Freiburger Stadtmuseum im Jahre 1922 begann, entwickelte sich seit 1923 … zum Augustinermuseum»; from 2006 «die Westfassade zum Augustinerplatz durch einen neuen Eingang mit Foyer geöffnet»; coordinates 47° 59′ 38″ N, 7° 51′ 9″ O',
    'German Wikipedia, «Augustinermuseum»: «Die erste Erwähnung des Freiburger Augustiner-Eremitenklosters fand 1278 statt»; «Die Klosteranlage entstammt dem 14. Jahrhundert»; «Der Chor-Dachstuhl ist damit neben dem des Münsters der älteste in Freiburg»; «Im 18. Jahrhundert wurden die Gebäude nach einem Brand in kleinem Maße barockisiert»; «Zu Beginn des 19. Jahrhunderts wurde der Kirchenraum zum Theater umgebaut»; the conversion «1909 von Rudolf Schmidt konzipiert», begun in 1914, stopped in 1915, «Ab 1919 … vom Freiburger Oberbaudirektor Karl Gruber fortgeführt und im November 1923 eröffnet»; in the Second World War «Die Zerstörungen durch Bomben hielten sich in Grenzen. Einen Treffer erhielt der östliche Gebäudeflügel» (no date given); «Seit 2006 fand eine … Generalsanierung der Klosteranlage statt», planned by Christoph Mäckler; the church until 2010 («Die Fassade erhielt einen neuen Vorbau»), «seit dem 23. März 2010 wieder geöffnet»; «Von 2013 bis Sommer 2016 wurde der von Christoph Mäckler entworfene Neubau in der Salzstraße errichtet», «rund 16 Millionen Euro», opened in mid-September 2016; the convent from August 2016, opened on 27 February 2026, the whole museum open again from 28 February 2026; in August 2019 parts of the cornice of the nave came loose «in etwa 14 Metern Höhe»',
    'English Wikipedia, «Augustiner Museum» (as of 30 July 2026): «Since 2004 a general reconstruction of the building site has been taking place»; the new building in Salzstraße «was finished by the end of 2015 and cost 15,3 million euros»; «The gatehouse, which was constructed incorporating historical elements in 1920, was replaced by a new building»; «The museum opened its doors in November 1923»',
    'Badischer Architekten- und Ingenieur-Verband (ed.), «Freiburg im Breisgau. Die Stadt und ihre Bauten», Freiburg 1898, p. 203 (the transcription on German Wikisource): the monastery of the Augustinian hermits, «ein weitläufiges Gebäude, das heute in seinen Räumen das Stadttheater und die Alterthümersammlung beherbergt»; «Von alten Architecturtheilen ist noch der frühgothische Kreuzgang in seinem ganzen Umfange vorhanden»; the tracery taken out of almost all its arches',
    'Wikimedia Commons, «Freiburg: Schusterstraße und Salzstraße mit Schwabentor, Augustinermuseum, von Westen» (Willy Pragher, 4 August 1971, Landesarchiv Baden-Württemberg, Staatsarchiv Freiburg W 134 Nr. 088029a, CC BY 4.0): from the air — the church’s long roof along the street, its west gable with a tall round-headed window and three ovals, the convent’s west wing with dormers and its corner pavilion, a wing between the courtyards',
    'Wikimedia Commons, «Bild-Augustiner Museum Freiburg 2006.04.08 01» (2006): the west gable and the west wing before the entrance block — the gable’s ovals, the wing’s eight bays and three storeys, the pavilion',
    'Wikimedia Commons, «Augustiner Museum (Freiburg) jm9384» (joergens.mi, 2013): the entrance block in front of the gable, the west wing and the pavilion',
    'Wikimedia Commons, «Augustinermuseum in Freiburg, Gehweg gesperrt wegen herabgefallener Fassadenteile» (Andreas Schwarzkopf, 1 September 2019, CC BY-SA 4.0): the nave’s side on the Salzstraße — the tall round-headed windows, the ovals over them, the grey plinth, the cornice',
    'Wikimedia Commons, «Augustinermuseum Freiburg 01» (Giftzwerg 88, 20 August 2023, CC BY-SA 3.0): the new building on the Salzstraße — grey, a panel of letters, a large grey door, a tiled roof',
    'Wikimedia Commons, «Haus der Graphischen Sammlung des Freiburger Augustinermuseums, hinten die Außenwand des Chorrundes» (Andreas Schwarzkopf, 18 September 2016, CC BY-SA 3.0): its title names the outer wall of the church’s round choir end',
    'Wikimedia Commons, «Augustinereremitenkirche als Stadttheater» (captioned «Kirche als Stadttheater (1910)» in the German Wikipedia): the church as the theatre, with a front building and outside stairs',
    'OpenStreetMap, relation 6944 (building=civic, name=Augustinermuseum: outer way 23235192, inner ways 23235190 and 23235194): the outline and its two courtyards. No heights',
  ],
  assumptions: [
    'every height but the nave’s cornice at 14 m: read off the photographs — the nave’s ridge 22.5 m, the choir’s 19.7 m, the convent’s eaves 13.5 m under roofs 5 to 6 m high, the corner pavilion’s eaves 17 m, the lower ranges between the church and the courtyards 8 to 9 m',
    'where the parts meet inside the one outline: the nave 14.4 m wide, the choir 9.6 m, the wings’ depths, the corner pavilion',
    'the choir: its eaves as high as the nave’s, its walls white and without openings (no photo looked at shows them closely), its end as three sides of an octagon',
    'the roofs away from the square: hipped or gabled, and which way their ridges run',
    'the windows of the convent: drawn on its front to the square after the photographs; on the other sides painted by the viewer as on any house',
    'the dormers on the west wing: five, alike',
    'the entrance block of 2010: its height (17 m) and its openings',
    'the new building of 2013–2016: its height and roof; before it, a plain house of three storeys on its ground (the English Wikipedia speaks of a gatehouse of 1920 that it replaced)',
    'the west front at every year before 2010 as in the photographs of 1971 and 2006: while the church was the theatre (1823–1910) it had a front building and outside stairs, as a photograph of 1910 shows, which are not drawn; and the ovals of 1706 are drawn at every stop from 1838 on',
    'the shades of the plaster, the stone and the tiles; left out: the cloister in the courtyards, the chimneys, the walls and gates of the garden to the south',
  ],
  card: {
    title: 'Augustinermuseum',
    years: 'founded 1278 · church consecrated 1299 · museum since 1923',
    text: [
      'In 1278 Count Egino II allowed the Augustinian hermits to build a monastery and a church here, between the Salzstraße and the town wall. The bishop of Strasbourg consecrated the church in 1299; the monastery’s buildings were begun early in the 14th century, of sandstone from the Lorettoberg. In 1706 the nave was raised and given ten oval windows, and in the 17th and 18th centuries the buildings were altered in the baroque style. The roof timbers of the choir are, with the Minster’s, the oldest in Freiburg.',
      'The friars left in 1784, ordered into the Franciscan friary; the German Wikipedia gives 1783 in one place and 1784 in another. After the monastery was dissolved in 1803, the nave became one of the first city theatres in Germany, from 1823 until the new theatre opened in 1910. The rest served as a school, an ammunition store, and from 1874 as the store of the city’s antiquities. The book on Freiburg’s buildings of 1898 found the early-Gothic cloister still complete, though the tracery had been taken out of almost all its arches.',
      'Rudolf Schmidt drew up its conversion into a museum in 1909. Work began in 1914, stopped in 1915 with the war, and was carried on by the city’s architect Karl Gruber from 1919; the museum opened in November 1923. In the Second World War, says the German Wikipedia, the damage done by bombs was limited and a hit struck the eastern wing; it does not say on which day. The city’s damage map of the raid of 27 November 1944 does not mark the complex as destroyed.',
      'From 2006 — 2004, says the English Wikipedia — the whole complex was renovated in three stages, planned by Christoph Mäckler. The church reopened on 23 March 2010, with a new entrance block in front of its west gable. A new building on the Salzstraße followed, finished in 2016 for about 16 million euros by the German Wikipedia, at the end of 2015 for 15.3 million by the English. The convent opened last, on 27 February 2026.',
      'The outline is OpenStreetMap’s; how it divides into church, choir and wings is read off it and off the photographs. The one height from a source is the nave’s cornice, about 14 metres up: in August 2019 parts of it came loose and fell. Every other height is read off photographs, and the choir, the courtyard sides and the new building are drawn plainly. The west front is shown as in 1971 at every year before 2010; the theatre’s front building and outside stairs are not drawn.',
    ],
  },
};

const NAVE = { x1: 33.7, w: 14.4, eaves: 14, ridge: 22.5 };          // (the eaves: source; the rest assumed)
const CHOIR = { x0: 33.7, x1: 52.9, z: 6.4, half: 4.8, eaves: 14 };  // (its end: the middle of an octagon at x1)
const CONVENT = { eaves: 13.5, rise: 6 }, PAVILION = { eaves: 17, rise: 5 };
const YELLOW = '#d8b452', PLINTH = '#8f8b83', CORNICE = '#b9a98a', SURROUND = '#a29f96', WHITE = '#ebe7de', NEW = '#c9c8c2';
const ROOF = '#6e4c3f', OPENING = 'OPENING';

export function build(kit, parts) {
  const ring = parts.find((b) => b.id === PLACE.osm)?.rings[0];
  if (!ring) throw new Error('Augustinermuseum: OSM outline missing from city.json');

  // 1. the frame: from the north-west corner along the church's side on the Salzstraße (the edge running some 19°
  //    south of east, longer than 25 m), x eastwards, z to the south
  const n = ring.length;
  const edge = ring.map((a, i) => { const b = ring[(i + 1) % n], d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d); return { a, d: [d[0] / l, d[1] / l], l }; })
    .filter((e) => e.l > 25 && Math.abs(Math.atan2(-e.d[1], e.d[0]) + 0.333) < 0.15)[0];
  if (!edge) throw new Error('Augustinermuseum: the side on the Salzstraße was not found in the outline');
  const o = edge.a, d = edge.d;
  const world = (x, z) => [o[0] + x * d[0] - z * d[1], o[1] + x * d[1] + z * d[0]];
  const FRAME = { x: o[0], z: o[1], angle: Math.atan2(-d[1], d[0]) };
  const T = kit.frame({ ...FRAME, kind: KIND.PLAIN });
  const rect = (x0, x1, z0, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];

  // a wing: a floor plan in the frame raised to its eaves, with a roof as the viewer draws a house's
  const block = (k, id, pts, eaves, rise, roof, colour, walls = KIND.WINDOWS, roofColour = ROOF) =>
    k.osm([{ id: `augustiner-${id}`, rings: [pts.map(([x, z]) => world(x, z))], type: 'part', minHeight: -1.5, height: eaves + rise, roofShape: roof, roofHeight: rise, colour, roofColour }], { walls });

  // a flat shape on a wall: (u along the wall, v up), facing `na` (0 = +x, π/2 = −z: the street, π = −x: the square)
  const onWall = (F, pts, na, x, y, z, colour) => {
    const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([u, v]) => new THREE.Vector2(u, v))), 6).rotateY(na + Math.PI / 2);
    F.put(g, colour, new THREE.Matrix4().makeTranslation(x, y, z));
  };
  const box = (w, h) => [[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2, h]];
  const arched = (w, h, N = 8) => { const r = w / 2, pts = [[-r, 0], [r, 0]]; for (let i = 0; i <= N; i++) { const a = (Math.PI * i) / N; pts.push([r * Math.cos(a), h - r + r * Math.sin(a)]); } return pts; };
  const oval = (rx, ry, N = 16) => Array.from({ length: N }, (_, i) => [rx * Math.cos((2 * Math.PI * i) / N), ry * Math.sin((2 * Math.PI * i) / N)]);
  const STREET = Math.PI / 2, SQUARE = Math.PI;
  // which way the wall from a to b faces (as for onWall), seen from a point inside the building
  const facing = (a, b, inside) => {
    let nx = -(b[1] - a[1]), nz = b[0] - a[0];
    if (nx * (inside[0] - a[0]) + nz * (inside[1] - a[1]) > 0) { nx = -nx; nz = -nz; }
    return Math.atan2(-nz, nx);
  };
  // a point `off` metres out from a wall facing `na`
  const out = (x, z, na, off) => [x + Math.cos(na) * off, z - Math.sin(na) * off];

  // a gabled roof along x over z0…z1, and the gable walls that close it (extruded cross-sections, as on other churches)
  const section = (F, pts, x0, x1, colour) => {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(-z, y))), { depth: x1 - x0, bevelEnabled: false });
    F.put(g.rotateY(Math.PI / 2).translate(x0, 0, 0), colour);
  };
  const roofOver = (x0, x1, z0, z1, eaves, ridge) => {
    const zc = (z0 + z1) / 2, s = (ridge - eaves) / ((z1 - z0) / 2), ov = 0.5, t = 0.3, y = eaves - ov * s;
    section(T, [[z0 - ov, y], [zc, ridge], [z1 + ov, y], [z1 + ov, y - t], [zc, ridge - t * Math.sqrt(1 + s * s)], [z0 - ov, y - t]], x0, x1, ROOF);
  };
  const gable = (x0, x1, z0, z1, eaves, ridge, colour) => section(T, [[z0, eaves - 0.01], [z1, eaves - 0.01], [(z0 + z1) / 2, ridge - 0.05]], x0, x1, colour);

  // 2. the nave: a grey plinth, yellow walls to the cornice at 14 m, its roof, the west gable
  const nave = rect(0, NAVE.x1, 0, NAVE.w), zc = NAVE.w / 2;
  T.prism(nave, -1.5, 1.0, PLINTH);
  T.prism(nave, 1.0, NAVE.eaves, YELLOW);
  T.box(NAVE.x1 + 0.5, 0.5, NAVE.w + 0.5, NAVE.x1 / 2, NAVE.eaves - 0.5, zc, CORNICE);
  roofOver(-0.45, NAVE.x1 + 0.4, 0, NAVE.w, NAVE.eaves, NAVE.ridge);
  gable(0, 0.6, 0, NAVE.w, NAVE.eaves, NAVE.ridge, YELLOW);
  gable(NAVE.x1 - 0.6, NAVE.x1, 0, NAVE.w, NAVE.eaves, NAVE.ridge, YELLOW);
  // on the street: five tall round-headed windows in grey surrounds, an oval over each (1706)
  for (let i = 0; i < 5; i++) {
    const x = (NAVE.x1 * (i + 0.5)) / 5;
    onWall(T, arched(2.3, 6.8), STREET, x, 3.0, -0.03, SURROUND); onWall(T, arched(1.8, 6.3), STREET, x, 3.25, -0.06, OPENING);
    onWall(T, oval(0.85, 1.15), STREET, x, 11.5, -0.03, SURROUND); onWall(T, oval(0.6, 0.9), STREET, x, 11.5, -0.06, OPENING);
  }
  // on the square: three ovals in the gable, over the entrance block of 2010 or the old front
  for (const [z, y] of [[zc, 19.9], [zc - 3.2, 16.6], [zc + 3.2, 16.6]]) { onWall(T, oval(0.75, 1.0), SQUARE, -0.03, y, z, SURROUND); onWall(T, oval(0.5, 0.75), SQUARE, -0.06, y, z, OPENING); }

  // 3. the choir: narrower, white, ending in three sides of an octagon, under its own lower roof
  const { x0: c0, x1: c1, z: cz, half } = CHOIR, s = (NAVE.ridge - NAVE.eaves) / (NAVE.w / 2), cRidge = CHOIR.eaves + half * s;
  const R = half / Math.cos(Math.PI / 8), ov = 0.5;
  T.prism(rect(c0 - 0.5, c1, cz - half, cz + half), -1.5, CHOIR.eaves, WHITE);
  T.cylinder(R, CHOIR.eaves + 1.5, c1, -1.5, cz, WHITE, 8, R, Math.PI / 8);
  T.box(c1 - c0 + 0.4, 0.4, 2 * half + 0.4, (c0 + c1) / 2, CHOIR.eaves - 0.4, cz, CORNICE);
  roofOver(c0 - 0.3, c1, cz - half, cz + half, CHOIR.eaves, cRidge);
  T.pyramid((half + ov) / Math.cos(Math.PI / 8), (half + ov) * s, c1, CHOIR.eaves - ov * s, cz, ROOF, 8, Math.PI / 8);

  // 4. the west front in its years: until 2010 a door and a tall round-headed window (1971, 2006); from 2010 the white
  //    entrance block before the south part of the gable, with a tall glazed band and the entrance
  const old = kit.during({ until: 2010 }), O = old.frame({ ...FRAME, kind: KIND.PLAIN });
  onWall(O, arched(3.3, 8.9), SQUARE, -0.03, 3.4, zc, SURROUND); onWall(O, arched(2.8, 8.4), SQUARE, -0.06, 3.65, zc, OPENING);
  onWall(O, box(2.4, 3.2), SQUARE, -0.06, 0, zc + 4.4, OPENING);
  const now = kit.during({ since: 2010 }), N = now.frame({ ...FRAME, kind: KIND.PLAIN });
  N.box(2.5, 18.5, 8.6, -1.05, -1.5, 10.3, WHITE);
  onWall(N, box(2.0, 8.5), SQUARE, -2.33, 5.5, 8.0, OPENING);
  onWall(N, box(3.0, 3.3), SQUARE, -2.33, 0, 11.8, OPENING);

  // 5. the convent: the west wing on the square and its corner pavilion (windows drawn), the lower ranges between the
  //    church and the courtyards, the wing between the courtyards, the south, south-east and east wings (windows painted)
  const W = [[-2, 17.1], [10.8, 17.1], [10.8, 36], [-0.3, 36]];
  block(kit, 'west', W, CONVENT.eaves, CONVENT.rise, 'hipped', YELLOW, KIND.PLAIN);
  const P = [[-0.3, 36], [10.8, 36], [10.8, 43.4], [7.9, 43.8], [-2.1, 45.2], [-3.1, 40.8], [-0.1, 40.3]];
  block(kit, 'pavilion', P, PAVILION.eaves, PAVILION.rise, 'hipped', YELLOW, KIND.PLAIN);
  block(kit, 'north-range', rect(2, 27.7, NAVE.w, 21.5), 8, 3, 'gabled', YELLOW);
  block(kit, 'choir-range', rect(c0, 57.9, cz + half, 15.5), 9, 2.5, 'gabled', YELLOW);
  block(kit, 'middle', [[27.7, NAVE.w], [37.8, NAVE.w], [37.8, 33.0], [27.7, 33.5]], CONVENT.eaves, CONVENT.rise, 'gabled', '#e6dcc0');
  block(kit, 'south', [[10.8, 34.7], [37.8, 33.0], [38, 38.8], [28.6, 38], [26.2, 38.2], [9.5, 39.7]], CONVENT.eaves, 3, 'gabled', YELLOW);
  block(kit, 'south-east', [[37.8, 29], [66.7, 29], [58.4, 46.1], [57.8, 45.9], [50.3, 43.5], [51.4, 40.2], [38, 38.8]], CONVENT.eaves, CONVENT.rise, 'hipped', YELLOW);
  block(kit, 'east', [[59.2, 17.9], [72.15, 17.9], [66.7, 29], [55.3, 29], [56.9, 24.5]], CONVENT.eaves, 5, 'hipped', YELLOW);

  // the west wing's front on the square: eight bays, three storeys, in grey surrounds; five dormers
  const frontAt = (z) => { const t = (z - W[0][1]) / (W[3][1] - W[0][1]); return W[0][0] + t * (W[3][0] - W[0][0]); };
  const front = facing(W[0], W[3], [5, 25]);
  const windows = (x, z, rows, face) => {
    const [x1, z1] = out(x, z, face, 0.03), [x2, z2] = out(x, z, face, 0.06);
    for (const y of rows) { onWall(T, box(1.75, 2.75), face, x1, y - 0.2, z1, SURROUND); onWall(T, box(1.3, 2.3), face, x2, y, z2, OPENING); }
  };
  for (let i = 0; i < 8; i++) { const z = 18.6 + (i * (34.6 - 18.6)) / 7; windows(frontAt(z), z, [1.3, 5.6, 9.9], front); }
  for (let i = 0; i < 5; i++) {
    const z = 19.8 + i * 3.6, x = 0.2;
    T.box(1.8, 2.2, 1.5, x + 0.4, 14.8, z, ROOF);
    onWall(T, box(0.9, 1.1), SQUARE, x - 0.52, 15.3, z, OPENING);
  }
  // the corner pavilion: a bay on each of its two west faces, two on its south face, four storeys
  const inP = [4, 40], storeys = [1.3, 5.6, 9.9, 14.0];
  windows(-0.2, 38.2, storeys, facing(P[0], P[6], inP));
  windows(-2.6, 43.0, storeys, facing(P[5], P[4], inP));
  const south = facing(P[4], P[3], inP);
  for (const t of [0.3, 0.7]) windows(P[4][0] + t * (P[3][0] - P[4][0]), P[4][1] + t * (P[3][1] - P[4][1]), storeys, south);

  // 6. the corner on the Salzstraße: until 2016 a plain house; from 2016 the new building, grey, with its panel of
  //    letters and its great door towards the street
  const HDGS = [[57.9, 9.6], [61.4, 11], [64.1, 4.5], [76.3, 9.4], [72.15, 17.9], [57.9, 17.9]];
  const before = kit.during({ until: 2016 });
  block(before, 'house', HDGS, 11, 5, 'gabled', WHITE);
  const after = kit.during({ since: 2016 }), A = after.frame({ ...FRAME, kind: KIND.PLAIN });
  block(after, 'new', HDGS, 15, 5, 'hipped', NEW, KIND.PLAIN);
  { const [a, b] = [HDGS[2], HDGS[3]], face = facing(a, b, [67, 12]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const [x1, z1] = out(...m, face, 0.06), [x2, z2] = out(...m, face, 0.09);
    onWall(A, box(5.5, 7.5), face, x1, 6.5, z1, '#e0dfda');
    onWall(A, box(4.5, 5.0), face, x2, 0, z2, '#5d5f61'); }

  return { anchor: world(NAVE.x1 / 2, zc), top: NAVE.ridge };
}
