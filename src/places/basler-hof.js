// The Basler Hof: Konrad Stürtzel's town palace on the Kaiser-Joseph-Straße, the exile of the Basel cathedral chapter
// and for most of its life the seat of whoever governed the Breisgau; today the Regierungspräsidium.
//
// How it is made:
//   - On OpenStreetMap's outline (relation 1440149: an outer ring round one courtyard), in a frame along its front on
//     the Kaiser-Joseph-Straße: x northwards along the street from the corner on the Marktgasse, z into the block. The
//     outline gives the wings' depths round the courtyard: the front range about 15 m deep, the wing on the Marktgasse
//     about 8 m, the wing on the Engelstraße about 12 m, the wing on the Conrad-Gröber-Straße about 8 m.
//   - The front range as the photographs of 1977 and 2011 show it (`sources`): a ground floor of red sandstone, two
//     plastered storeys over it, a steep tiled roof along the street with a stepped gable at each end; the larger
//     oriel rising from the ground, the smaller one from the first floor, both under tall pointed helmets; the
//     epitaph of 1590 between the first and second floors; the portal at the north end; a small corner oriel on the
//     first floor towards the Marktgasse. The windows are painted by the viewer.
//
// ASSUMED: every height (the front range's eaves at 12 m and its ridge at 20 m, from the proportions of the section in
// the book of 1898 and the photographs; the back wings' eaves at 11–12 m); where along the front the oriels, the
// epitaph and the portal stand (read off the photographs; the portal on a small step in OSM's outline at 27 m); the
// oriels' plan (half of an octagon) and their helmets' heights; the shades; the back wings' roofs. The same building
// is drawn at every year: the oriels' helmets were renewed about 1890 (Durm) and the wings were added and altered over
// the centuries, but when is not said. Not drawn: the stair tower in the courtyard (an onion dome in 1898, not seen
// in the photograph of 2019), the chimneys, the dormers, the arcades of a back wing.

import { KIND } from '../kit.js';

export const PLACE = {
  key: 'basler-hof',
  name: 'Basler Hof',
  localName: 'Basel Court',
  kind: 'building',
  built: { from: 1494, to: 1496, rebuilt: 1951 }, // de «Basler Hof»: «Von 1494 bis 1496 ließ Konrad Stürtzel … sein Stadtpalais … errichten»; the book of 1898: «zwischen 1510 und 1520»
  war: { state: 'ruin', rebuilt: 1951, source: 'German Wikipedia, «Basler Hof»: «Im Zweiten Weltkrieg wurde der Gebäudekomplex während des Luftangriffs am 27. November 1944 weitgehend zerstört. Während des Wiederaufbaus 1950/51 wurde darauf geachtet, die gut erhaltene Fassade und den mittelalterlichen Charakter der Bausubstanz zu erhalten»; «1950 wurde in den Trümmern des 1944 zerstörten Hauses …»' },
  coordinates: [47.996436, 7.852003], // German Wikipedia, «Basler Hof» (its coordinate template: 47.996436, 7.852003)
  osm: 'r1440149',
  sources: [
    'German Wikipedia, «Basler Hof» (as of 4 December 2026): «ein spätgotisches Gebäude aus dem ausgehenden 15. Jahrhundert und ist heute Sitz des Regierungsbezirks Freiburg»; «Von 1494 bis 1496 ließ Konrad Stürtzel von Buchheim, der Hofkanzler von Kaiser Maximilian I. sein Stadtpalais an der Großen Gass auf sieben zusammenliegenden Hofstätten errichten, die er seit 1480 erworben hatte»; the Basel cathedral chapter, in Freiburg since 1529, «erwarben die Chorherren 1587 den Stürtzelschen Palast»; «Bis 1678 war der nun ‚Basler Hof‘ genannte Bau die Exil-Residenz des Basler Domkapitels», the canons leaving Freiburg on 1 November 1678 for Arlesheim, and the French confiscating the house; Louis XIV spent a night in it in 1681; after 1697 the Austrian authorities; «Ab 1759 bis 1806 residierten die in Wien ernannten Regierungspräsidenten im Basler Hof»; from 1806 the Baden administration; «Von 1824 bis 1864 befand sich dort das Hofgericht Freiburg»; the jury trial of Gustav Struve and Karl Blind on 20 March 1849; the revolutionary government there from 24 June 1849 until the Prussians took the city on 7 July; «Von 1933 bis 1941 war der Basler Hof Sitz der Geheimen Staatspolizei (Gestapo)», a plaque since 2009 and Stolpersteine since 2013; «während des Luftangriffs am 27. November 1944 weitgehend zerstört. Während des Wiederaufbaus 1950/51 wurde darauf geachtet, die gut erhaltene Fassade und den mittelalterlichen Charakter der Bausubstanz zu erhalten»; «Von 1950 bis 1952 war der Basler Hof Sitz des Innenministeriums der Regierung von Südbaden»; «seinerzeit der größte Adelshof und Profanbau in Freiburg»; «an einem Erker noch die Jahreszahl 1416»; the three patrons of the diocese of Basel on the street front; coordinates 47.996436, 7.852003',
    'Leopold von Stengel, «Der Baseler Hof», in: Badischer Architekten- und Ingenieur-Verband (ed.), «Freiburg im Breisgau. Die Stadt und ihre Bauten», Freiburg 1898, pp. 441–448 (the transcription on German Wikisource): «In der Zeit zwischen 1510 und 1520 liess der kaiserliche Kanzler Konrad Stürzel auf der Stelle von zehn Häusern ein neues grösseres Gebäude errichten»; sold in 1549 to Matthias Held, «und von diesem erwarb es sodann später das Baseler Domkapitel»; «An der nördlichen Hälfte der Façade trägt ein Erker noch jetzt die Jahreszahl 1416»; «Das Gebäude blieb bis zum Jahre 1677 im Besitze der Herren von Basel; alsdann wurde es von der vorderösterreichischen Regierung angekauft und war bis zum Jahre 1806 Sitz ihrer Verwaltung»; in 1898 «die Räume des Bezirksamtes und der Polizei»; «Der Treppenhausthurm im Hofe … ist mit einem kupfernen Zwiebeldach abgedeckt»; the inscription of 1596 on the chapter’s building works; «Das Hauptportal an der Kaiserstrasse, das durch die geringe Stockwerkshöhe in den Verhältnissen gedrückt erscheint, ist von ionischen Pilastern eingefasst»; «Links vom Hauptportal ist zwischen den Fenstern des ersten und des zweiten Stockes ein Epitaphium eingeschoben; es zeigt die Gestalten der drei Schutzheiligen Basels», put up in 1590; the portal of the stair tower of 1588; restored «nach den Plänen des Oberbaurathes Durm vor etwa acht Jahren»: «Die Erker erhielten neue Helme mit grün und braun glasirten Ziegeln», the walls’ paintings renewed by Fritz Geiges, for 15,000 marks; the plate «Bezirksamtsgebäude in Freiburg i/B früher: Basler Hof» (a section through the front range, the courtyard side and a ground plan)',
    'Wikimedia Commons, «Basler Hof (Freiburg) 4061» (joergens.mi, 21 August 2011, CC BY-SA 3.0): the front from the south-west — the red sandstone ground floor, two cream storeys, the two stepped gables, the two oriels under pointed helmets, the corner oriel, the epitaph, the portal',
    'Wikimedia Commons, «Freiburg: Außenansicht des Basler Hofes nach dem Neuanstrich» (Willy Pragher, 27 January 1977, Landesarchiv Baden-Württemberg, Staatsarchiv Freiburg W 134 Nr. 106083a, CC BY 4.0): the same front and the wing on the Marktgasse',
    'Wikimedia Commons, «2019-04-16, Basler Hof, Karstadt und Motel One, Blick von der Achteckhalle des Freiburger Münsterturms» (Andreas Schwarzkopf, CC BY-SA 4.0): the wings round the courtyard and their roofs from above',
    'OpenStreetMap, relation 1440149 (building=public, name=Basler Hof, building:levels=3, roof:shape=gabled: outer ways 32657064 and 518454522, inner way 100887714): the outline and its courtyard. No heights',
  ],
  assumptions: [
    'every height: the front range’s eaves at 12 m and its ridge at 20 m (the proportions of the section of 1898 and of the photographs), the ground floor’s sandstone to 4.5 m, the back wings’ eaves at 11 to 12 m under roofs 5 to 6 m high',
    'where along the front the oriels, the epitaph and the portal stand, read off the photographs (the portal on a small step in OpenStreetMap’s outline); the oriels drawn as halves of octagons, their helmets’ heights',
    'the same building at every year: the oriels’ helmets were renewed about 1890 and the side wings were built up at some time, but the sources do not say what they looked like before; after the war the front was kept and the rest rebuilt (1950/51), as drawn',
    'the back wings’ roofs and their windows (painted by the viewer); the shades of the stone, the plaster and the tiles',
    'left out: the stair tower in the courtyard (in 1898 under an onion dome of copper; not seen in the photograph of 2019), the chimneys, the dormers, the arcades of a back wing',
  ],
  card: {
    title: 'Basler Hof',
    years: 'built 1494–1496 (or 1510–1520) · rebuilt 1950–1951',
    text: [
      'Konrad Stürtzel, chancellor to Emperor Maximilian I, built his town palace here on the main street, over plots he had bought since 1480: in 1494–1496, says the German Wikipedia; between 1510 and 1520, says the book on Freiburg’s buildings of 1898. It was not wholly new: an oriel carries the year 1416, and inside, the floors lie at different heights. In its day it was the largest noble house and secular building in Freiburg.',
      'The cathedral chapter of Basel, which had fled the Reformation to Catholic Freiburg in 1529, bought the palace in 1587 and named it; the epitaph with Basel’s three patron saints on the front dates from 1590. The canons left when the French held the city, in 1677 by the book of 1898, on 1 November 1678 by the German Wikipedia. Louis XIV slept here in 1681. From 1759 to 1806 the Austrian government of the Breisgau sat here, then the Baden administration; from 1824 to 1864 the court. In 1849 Gustav Struve and Karl Blind were tried here, and the revolutionary government met here in its last weeks.',
      'From 1933 to 1941 the building was the seat of the Gestapo, where opponents of the Nazis were mistreated; a plaque has recalled it since 2009, Stolpersteine in front since 2013. The air raid of 27 November 1944 largely destroyed the complex. In its rebuilding of 1950–1951 the well-kept front and the medieval character were preserved; today it is the seat of the Regierungspräsidium.',
      'The outline is OpenStreetMap’s. The front is drawn as the photographs show it: the red sandstone ground floor, the stepped gables, the oriels under their pointed helmets, the epitaph and the portal. No height was found in the sources: all are read off the photographs and the section of 1898. The back wings round the courtyard are drawn plainly, and the building is shown alike at every year, though its oriels got new helmets about 1890 and its wings changed over the centuries.',
    ],
  },
};

const FRONT = { depth: 15, eaves: 12, ridge: 20, plinth: 4.5 };
const CREAM = '#e8dcba', SANDSTONE = '#a4665a', STONE = '#d8d1c1', ROOF = '#6a4a3e', HELMET = '#874636', COPPER = '#5f9a86';
const EPITAPH = '#a68b58', OPENING = 'OPENING';

export function build(kit, parts) {
  const ring = parts.find((b) => b.id === PLACE.osm)?.rings[0];
  if (!ring) throw new Error('Basler Hof: OSM outline missing from city.json');

  // 1. the frame: the front on the Kaiser-Joseph-Straße is the outline's longest run of edges heading some 33° east
  //    of north; its south end (the corner on the Marktgasse) is the origin, x along it, z into the block
  const n = ring.length, len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  let best = null;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const a = ring[i], b = ring[j], l = len(a, b), dir = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    if (l > 28 && l < 36 && Math.abs(dir - 1.0) < 0.12 && (!best || l > best.l)) best = { a, b, l };
  }
  if (!best) throw new Error('Basler Hof: the front on the Kaiser-Joseph-Straße was not found in the outline');
  const o = best.a, d = [(best.b[0] - o[0]) / best.l, (best.b[1] - o[1]) / best.l], L = best.l;
  const world = (x, z) => [o[0] + x * d[0] - z * d[1], o[1] + x * d[1] + z * d[0]];
  const T = kit.frame({ x: o[0], z: o[1], angle: Math.atan2(-d[1], d[0]), kind: KIND.PLAIN });
  const STREET = Math.PI / 2, LANE = Math.PI; // the walls facing −z (the street) and −x (the Marktgasse)

  // a range: a floor plan in the frame from y0 to its eaves, with a roof as the viewer draws a house's
  const range = (id, pts, y0, eaves, rise, roof, colour) =>
    kit.osm([{ id: `basler-hof-${id}`, rings: [pts.map(([x, z]) => world(x, z))], type: 'part', minHeight: y0, height: eaves + rise, roofShape: roof, roofHeight: rise, colour, roofColour: ROOF }], { walls: KIND.WINDOWS });

  // 2. the front range: sandstone ground floor, plaster above, a steep roof along the street
  const north = L + (0.8 * FRONT.depth) / 15; // (the outline's north side leans a little outwards)
  const front = [[0, 0], [L, 0], [north, FRONT.depth], [0.3, FRONT.depth]];
  range('front-ground', front, -1.5, FRONT.plinth, 0, 'flat', SANDSTONE);
  range('front', front, FRONT.plinth, FRONT.eaves, FRONT.ridge - FRONT.eaves, 'gabled', CREAM);

  // the stepped gables at both ends: eight steps each, standing a little proud of the roof
  const stepped = (x, rot) => {
    const N = 8, rise = FRONT.ridge - FRONT.eaves, zc = FRONT.depth / 2;
    for (let j = 0; j < N; j++) {
      const w = FRONT.depth * (1 - j / N) - 0.4, y = FRONT.eaves + (j * rise) / N;
      T.box(0.6, rise / N + 0.6, w, x, y, zc, CREAM, rot);
      T.box(0.75, 0.15, w + 0.1, x, y + rise / N + 0.6, zc, STONE, rot);
    }
    T.box(0.6, 1.2, 1.2, x, FRONT.ridge, zc, CREAM, rot);
  };
  stepped(0.3, 0);
  stepped((L + north) / 2 - 0.3, Math.atan2(-(north - L), FRONT.depth));

  // 3. the oriels: halves of octagons standing out of the front, under tall pointed helmets
  const R = 1.45, out = R * Math.cos(Math.PI / 8), turn = Math.PI / 8;
  const oriel = (x, y0, y1, helmet) => {
    T.cylinder(R, y1 - y0, x, y0, 0, STONE, 8, R, turn);
    T.cylinder(R + 0.15, 0.3, x, y1, 0, STONE, 8, R + 0.15, turn);
    T.pyramid(R + 0.15, helmet, x, y1 + 0.3, 0, HELMET, 8, turn);
    T.cylinder(0.06, 1.0, x, y1 + 0.3 + helmet - 0.2, 0, COPPER, 4);
    for (const y of [y0 + 1.0, y0 + 1.0 + 3.8].filter((v) => v + 2.2 < y1)) {
      T.panel(1.3, 2.0, x, y, -out - 0.03, STREET, OPENING);
    }
  };
  // the larger: from the ground (a narrower foot with a small window) up through both storeys
  T.cylinder(0.95, FRONT.plinth + 1.5, 7.0, -1.5, 0, STONE, 8, 0.95, turn);
  T.panel(0.6, 0.9, 7.0, 1.6, -0.95 * Math.cos(Math.PI / 8) - 0.03, STREET, OPENING);
  T.cylinder(R, 1.0, 7.0, FRONT.plinth - 1.0, 0, STONE, 8, 0.95, turn); // (the corbel, widening upwards)
  oriel(7.0, FRONT.plinth, FRONT.eaves + 1.2, 5.0);
  // the smaller: from the first floor, on a corbel
  T.cylinder(R, 1.4, 14.0, FRONT.plinth + 0.2, 0, STONE, 8, 0.3, turn);
  oriel(14.0, FRONT.plinth + 1.6, FRONT.eaves + 0.8, 4.0);
  // the corner oriel on the first floor, towards the Marktgasse: a box with a flat top
  T.box(1.0, 4.0, 2.4, -0.5, FRONT.plinth + 0.6, 2.2, STONE);
  T.panel(1.6, 2.0, -1.03, FRONT.plinth + 1.5, 2.2, LANE, OPENING);

  // 4. the epitaph of 1590 between the first and second floors, left of the portal; the portal at the north end
  T.box(1.8, 3.4, 0.25, 18.5, FRONT.plinth + 3.0, -0.12, EPITAPH);
  T.box(3.2, 4.0, 0.5, 27.3, -1.5, -0.25, STONE);
  T.panel(1.8, 3.4, 27.3, -1.5, -0.52, STREET, OPENING);

  // 5. the wings round the courtyard (the outline's inner ring: x 8.2–21.7, z 15–50)
  range('marktgasse-ground', [[0.3, FRONT.depth], [8.2, FRONT.depth], [8.2, 59], [0.5, 59.3]], -1.5, 4.5, 0, 'flat', SANDSTONE);
  range('marktgasse', [[0.3, FRONT.depth], [8.2, FRONT.depth], [8.2, 59], [0.5, 59.3]], 4.5, 11, 5, 'gabled', CREAM);
  range('engelstrasse', [[21.7, FRONT.depth], [north, FRONT.depth], [34.8, 49.3], [21.7, 49.5]], -1.5, 12, 6, 'gabled', CREAM);
  range('east', [[8.2, 50.5], [21.7, 49.5], [34.8, 49.3], [35.3, 56.9], [8.8, 58.3], [8.2, 59]], -1.5, 11, 5, 'hipped', CREAM);

  return { anchor: world(L / 2, FRONT.depth / 2), top: FRONT.ridge };
}
