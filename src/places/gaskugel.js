// The Gaskugel: the spherical gas holder on the Dreisam in Betzenhausen, built 1964–65 for the city's gas works (FEW),
// in use until July 2019, a listed monument since the end of 2019. A steel ball 33.76 m across on 15 pairs of struts
// set in V shapes, with a walkway round its middle and the points of the compass painted on it.
//
// Where it stands: OpenStreetMap draws the ball as two outlines on the same circle, about 32.6 m across: its upper
// half (way 487845255, building=yes, disused:man_made=gasometer, name=Gaskugel, height=32, min_height=16.5,
// roof:shape=dome, roof:height=15) and its lower half upside down (way 488353507, building=service, height=17,
// min_height=16.5, roof:height=-15) — a ball from 1.5 m to 32 m. The model stands on the circle's middle. The German Wikipedia's coordinates (48.007669 N, 7.805657 E, the same in Wikidata) fall inside it, about
// 3 m from the middle.
//
// The figures: the operator's board at the sphere (bnNETZE, 2015, photographed on Wikimedia Commons, and copied on
// the Arbeitskreis Gaskugel's page «Technik»): outer diameter 33.76 m, surface 3,580 m², circumference about 106 m,
// 20,000 m³, «Gestell: 15 Doppelstützen». The height, 40 m: the German Wikipedia («die 40 Meter hohe Gaskugel») and the
// Arbeitskreis («die 40 Meter hohe Kugel»). The model takes the 40 m to the top of the ball, so its bottom is
// 40 − 33.76 = 6.24 m above the ground. OSM says 32 m: the card says so.
//
// How it is made: the ball turned as one surface; the struts read off two photos of 2019 on Commons (Andreas
// Schwarzkopf, «Ansicht von Südwest» and «Ansicht von Südost 2"): each of the 15 is a V, two tubes from one footing
// spreading up to the ball a little below its middle, the tops of neighbouring Vs close together (the Arbeitskreis:
// «ihrer filigranen V-förmig aufgeständerten Stützkonstruktion»). A walkway with a hand rail runs round the middle, a
// small railed platform sits on top. The letters of the compass rose (German: N, NO, O, SO, S, SW, W, NW) are painted
// round the middle, each on the side it names, the four main ones about 5 m tall, the others about 3 m (the photos);
// they are drawn here as white strokes edged in dark, laid on the ball.
//
// The painting: a design by the Berlin artist Aiga Müller, from a competition in the early 1980s (German Wikipedia).
// The viewer has one model for every stop: it shows the letters from 1965 on, which is too early (Willy Pragher's
// photos of 1972 show the ball before them, though against the light). The card says so.
//
// ASSUMED (read off the photos by eye, no source gives them): where the struts meet the ball (a quarter of its radius
// below the middle) and how far out their footings stand (15 m from the middle); which way the Vs are turned (one
// centred on north); the tubes' thickness; the footings; the walkway's width and the rail's height; the platform on
// top; the size, shape and width of the letters; the colours. Left out: the vent pipe on top, the ladders up the
// ball, the seams of its plates, the fence and the station building beside it (a separate outline in OSM).

import * as THREE from 'three';
import { KIND } from '../kit.js';

const D = 33.76; // the operator's board: «Kugeldurchmesser außen: 33,76 m»
const HEIGHT = 40; // de.wikipedia: «die 40 Meter hohe Gaskugel»; the Arbeitskreis Gaskugel: «die 40 Meter hohe Kugel»
const STRUTS = 15; // the operator's board: «Gestell: 15 Doppelstützen»

export const PLACE = {
  key: 'gaskugel',
  name: 'Gaskugel',
  localName: 'Gas Sphere',
  kind: 'building',
  built: { from: 1964, to: 1965 }, // de.wikipedia: christened on 15 October 1964, «von 1965 bis 2019 in Betrieb»; the operator's board: «Baujahr: 1965»
  since: 1965, // the operator's board: «Baujahr: 1965»; de.wikipedia: «Seit 1965 steht die 40 Meter hohe Gaskugel …»
  coordinates: [48.007669, 7.805657], // de.wikipedia «Gaskugel Freiburg» (and Wikidata Q104161867); inside OSM's outline, about 3 m from its middle
  osm: 'w487845255',
  checks: { height: HEIGHT },
  sources: [
    'German Wikipedia, «Gaskugel Freiburg» (revision of 2 September 2026): coordinates (48.007669 N, 7.805657 E); «ein kugelförmiger Reservespeicher für Erdgas im Freiburger Stadtteil Betzenhausen, der von 1965 bis 2019 in Betrieb war»; built by Pintsch Bamag AG for the Freiburger Energie- und Wasserversorgung (FEW); opposed by the people of Betzenhausen from 1963 («Der Standort dieses Monstrums liegt nur 50 Meter vom bewohnten Vorstadtrand von Betzenhausen entfernt», Easter 1964); the «Äquatortaufe» on 15 October 1964 by the mayor Eugen Keidel; needed for the change from town gas to long-distance gas; «Seit 1965 steht die 40 Meter hohe Gaskugel … an der Dreisam»; 3,580 m² of steel, about 20,000 m³, about 6 bar, 120,000 m³ of gas, 585 tonnes; «Die Gestaltung der Kugel mit einer Windrose, das Ergebnis eines Wettbewerbs aus den frühen 1980er Jahren, stammt von der Berliner Künstlerin Aiga Müller»; taken out of use in July 2019; listed by the Landesamt für Denkmalpflege at the end of 2019; a plan for a garden café and an arena stage inside, given three million euros of federal money in July 2024, dropped by the city in November 2024',
    'bnNETZE, the information board at the sphere (2015), photographed on Wikimedia Commons («Gaskugel Freiburg-Betzenhausen, Infotafel der bnnetze», Andreas Schwarzkopf, 2 July 2019, CC BY-SA 4.0), read on the photo: «Baujahr: 1965», «Hersteller: Pintsch Bamag AG», «Werkstoff: Stahl BH 36K», «Wanddichte: 30 mm», «Kugeldurchmesser außen: 33,76 m», «Kugeloberfläche: 3.580 m²», «Kugelumfang: ca. 106 m», «Nettovolumen: 20.000 m³», «Inhalt: 120.000 m³», «Gestell: 15 Doppelstützen»',
    'Arbeitskreis Gaskugel (gaskugel-freiburg.de), «Technik»: the same figures, quoted from the board; in July 2019 the last gas was fed into the network and the ball rinsed and aired. «Wahrzeichen»: «die 40 Meter hohe Kugel», «ihrer filigranen V-förmig aufgeständerten Stützkonstruktion und ihrer glatten, neutralen Oberfläche»; «Die Bemalung mit einer Windrose hat die Berliner Künstlerin Aiga Müller gestaltet». «Geschichte»: built 1964/65, marking the end of gas making in Freiburg; the station beside it from 1965. Address: Dietenbachstraße 46',
    'OpenStreetMap, way 487845255 (building=yes, disused:man_made=gasometer, name=Gaskugel, height=32 m, min_height=16.5, roof:shape=dome, roof:height=15 m, building:colour=lightgrey), the ball’s upper half, and way 488353507 (building=service, height=17, min_height=16.5, roof:shape=dome, roof:height=-15), its lower half: where the model stands',
    'Wikimedia Commons, «Gaskugel Freiburg-Betzenhausen, Ansicht von Südwest» (Andreas Schwarzkopf, 2 July 2019, CC BY-SA 4.0): the ball, the walkway round its middle, the letters W, SW and S, the V-shaped struts on their concrete footings',
    'Wikimedia Commons, «Gaskugel Freiburg-Betzenhausen, Ansicht von Südost 2» (Andreas Schwarzkopf, 2 July 2019, CC BY-SA 4.0): the letters SO and O, their sizes, the railed platform and the pipe on top',
    'Wikimedia Commons, «Freiburg: Gaskugel, Vordergrund alte Eisenbahnbrücke mit Fuhrwerk» (Willy Pragher, 12 November 1972, Landesarchiv Baden-Württemberg, Staatsarchiv Freiburg W 134 Nr. 095976, CC BY 4.0): the ball in 1972',
  ],
  assumptions: [
    'that the 40 metres are measured to the top of the ball, so that its bottom is about 6.2 metres above the ground',
    'where the struts meet the ball (about 4 metres below its middle), how far out their footings stand (15 metres from the middle), the tubes’ thickness and the footings, all read off photos by eye; which way the Vs are turned',
    'the walkway round the middle, its rail and the platform on top: their sizes',
    'the letters of the compass rose: their size and shape are read off two photos, and they are drawn as white strokes edged in dark, which is how the outlined letters on the ball read from a distance',
    'the letters are shown at every stop from 1965, though they were painted only in the 1980s',
    'the colours',
    'left out: the vent pipe on top, the ladders, the seams of the plates, the fence, and the station building beside it',
  ],
  card: {
    title: 'Gaskugel',
    years: '1964–65 · out of use since 2019',
    text: [
      'A steel ball 33.76 metres across, standing on fifteen pairs of struts set in V shapes beside the Dreisam in Betzenhausen. Pintsch Bamag built it in 1964–65 for the city’s gas and water works, as a reserve store when Freiburg changed from gas made in the town to gas piped from afar. It held 20,000 cubic metres; pressed in at about 6 bar, that was 120,000 cubic metres of gas, which the city would have used up in a few hours.',
      'People in Betzenhausen fought it from 1963: «the site of this monster lies only 50 metres from the houses», their local association wrote at Easter 1964. It was christened on 15 October 1964 all the same, and stands 40 metres tall. In the early 1980s a competition gave it its painting, a compass rose by the Berlin artist Aiga Müller: each point of the compass written on the side it names, in German, so east is «O».',
      'It was taken out of use in July 2019, emptied and aired, and listed as a monument at the end of that year. A citizens’ group, the Arbeitskreis Gaskugel, and the foundation BauKulturerbe planned a garden café and a stage inside; the project was given three million euros of federal money in July 2024, and the city dropped it in November 2024 as too risky.',
      'Where the sources differ: the German Wikipedia and the Arbeitskreis give a height of 40 metres; OpenStreetMap draws a ball about 30.5 metres across, from 1.5 to 32 metres above the ground, where the operator’s board gives 33.76 metres across. The model is 40 metres to the top of the ball. The letters are shown at every stop from 1965, though they came in the 1980s.',
      'The diameter, the number of struts, the height and the years come from sources. Where the struts meet the ball and how far out they stand, the walkway, the platform and the letters are read off photos by eye.',
    ],
  },
};

const R = D / 2, CY = HEIGHT - R; // the ball's radius and the height of its middle
const STRUT = { below: R * 0.25, foot: 15.0, spread: (Math.PI / STRUTS) * 0.8, tube: 0.55 }; // where the tubes meet the ball (metres under its middle), their footings' distance from the middle, each V's half-opening, the tubes' width
const SHELL = '#a8acae', TUBE = '#9da1a3', CONCRETE = '#c8c4ba', RAIL = '#878b8d', PAINT = '#f4f4f0', EDGE = '#45494c';

/** the letters, as strokes in metres: (w, h) -> list of polylines, x to the right, y up, from the bottom left */
const arc = (cx, cy, r, a0, a1, n = 8) => Array.from({ length: n + 1 }, (_, k) => { const a = a0 + ((a1 - a0) * k) / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
const GLYPHS = {
  N: (w, h) => [[[0, 0], [0, h], [w, 0], [w, h]]],
  W: (w, h) => [[[0, h], [w * 0.25, 0], [w * 0.5, h * 0.62], [w * 0.75, 0], [w, h]]],
  O: (w, h) => [[...arc(w / 2, h - w / 2, w / 2, 0, Math.PI), ...arc(w / 2, w / 2, w / 2, Math.PI, 2 * Math.PI), [w, h - w / 2]]],
  S: (w, h) => { const r = h / 4; return [[...arc(w / 2, h - r, w / 2, 0.15 * Math.PI, 1.5 * Math.PI).map(([x, y]) => [x, h - r + ((y - (h - r)) * r) / (w / 2)]), ...arc(w / 2, r, w / 2, 0.5 * Math.PI, -0.85 * Math.PI).map(([x, y]) => [x, r + ((y - r) * r) / (w / 2)])]]; },
};
const WIDTH = { N: 0.5, O: 0.48, S: 0.5, W: 0.72 }; // (each letter's width over its height, from the photos)
// each point of the compass and the way it faces (x east, z south, as the world)
const ROSE = [['N', -0.5], ['NO', -0.25], ['O', 0], ['SO', 0.25], ['S', 0.5], ['SW', 0.75], ['W', 1], ['NW', -0.75]].map(([t, a]) => [t, a * Math.PI]);

export function build(kit, parts) {
  const ring = parts.find((b) => b.id === PLACE.osm)?.rings[0];
  if (!ring) throw new Error('Gaskugel: OSM outline missing from city.json');
  const c = [ring.reduce((s, p) => s + p[0], 0) / ring.length, ring.reduce((s, p) => s + p[1], 0) / ring.length];
  const T = kit.frame({ x: c[0], z: c[1], angle: 0, kind: KIND.PLAIN }); // (x east, z south, as the world)
  const polar = (r, a, y) => [r * Math.cos(a), y, r * Math.sin(a)];

  // 1. the ball, turned from pole to pole
  T.lathe(Array.from({ length: 29 }, (_, i) => { const t = (i / 28) * Math.PI; return [R * Math.sin(t), -R * Math.cos(t)]; }), CY, SHELL, 56);

  // 2. the struts: fifteen Vs, each from one footing up to two points on the ball a little apart from the next V's
  const atBall = Math.sqrt(R * R - STRUT.below * STRUT.below) - 0.1, yBall = CY - STRUT.below;
  for (let i = 0; i < STRUTS; i++) {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / STRUTS, foot = polar(STRUT.foot, a, 0.6);
    T.box(1.5, 1.6, 1.5, foot[0], -1.0, foot[2], CONCRETE, -a);
    for (const k of [-1, 1]) T.beam(foot, polar(atBall, a + k * STRUT.spread, yBall), STRUT.tube, TUBE);
  }

  // 3. the walkway round the middle with its hand rail, and the railed platform on top
  T.lathe([[R - 0.4, -0.08], [R + 0.8, -0.08], [R + 0.8, 0.08], [R - 0.4, 0.08], [R - 0.4, -0.08]], CY, RAIL, 72);
  T.lathe([[R + 0.72, 1.0], [R + 0.8, 1.0], [R + 0.8, 1.08], [R + 0.72, 1.08], [R + 0.72, 1.0]], CY, RAIL, 72);
  for (let i = 0; i < 36; i++) { const a = (2 * Math.PI * i) / 36; T.beam(polar(R + 0.76, a, CY), polar(R + 0.76, a, CY + 1.04), 0.05, RAIL); }
  const deck = 2.2, deckY = HEIGHT - (deck * deck) / (2 * R); // (where the ball's top is still under the platform's edge)
  T.cylinder(deck, 0.18, 0, deckY, 0, RAIL, 16);
  T.lathe([[deck - 0.06, 0.85], [deck, 0.85], [deck, 0.92], [deck - 0.06, 0.92], [deck - 0.06, 0.85]], deckY, RAIL, 24);
  for (let i = 0; i < 12; i++) { const a = (2 * Math.PI * i) / 12; T.beam(polar(deck - 0.03, a, deckY), polar(deck - 0.03, a, deckY + 0.9), 0.05, RAIL); }

  // 4. the compass rose: each point written round the middle on the side it names, laid on the ball as strips: a
  //    white line on a wider dark one, as the letters on the ball are white lines edged in dark
  const layers = [{ into: [], lift: R + 0.06, width: 1, colour: EDGE }, { into: [], lift: R + 0.1, width: 0.45, colour: PAINT }];
  const onBall = (lift, phi, u, v) => { const az = phi - u / lift, el = v / lift; return [lift * Math.cos(el) * Math.cos(az), CY + lift * Math.sin(el), lift * Math.cos(el) * Math.sin(az)]; };
  const quad = (into, p, q, rr, s, out) => {
    const e = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], f = [s[0] - p[0], s[1] - p[1], s[2] - p[2]];
    const n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]];
    into.push(...(n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0 ? [...p, ...rr, ...q, ...p, ...s, ...rr] : [...p, ...q, ...rr, ...p, ...rr, ...s]));
  };
  for (const [word, phi] of ROSE) {
    const big = word.length === 1, h = big ? 5.2 : 3.1, stroke = big ? 0.5 : 0.36, gap = 0.45;
    const widths = [...word].map((ch) => WIDTH[ch] * h), total = widths.reduce((s, w) => s + w, 0) + gap * (word.length - 1);
    let u0 = -total / 2;
    [...word].forEach((ch, n) => {
      for (const line of GLYPHS[ch](widths[n], h)) {
        const pts = line.map(([x, y]) => [u0 + x, y - h / 2]);
        for (let i = 0; i + 1 < pts.length; i++) {
          const [a, b] = [pts[i], pts[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), d = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
          const m = [-d[1] * stroke / 2, d[0] * stroke / 2], steps = Math.max(1, Math.ceil(L / 1.6));
          // (each stroke runs on a little past its ends, so the corners of N and W close)
          const ext = stroke / 2;
          for (let k = 0; k < steps; k++) {
            const t0 = -ext / L + ((1 + (2 * ext) / L) * k) / steps, t1 = -ext / L + ((1 + (2 * ext) / L) * (k + 1)) / steps;
            const p0 = [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0], p1 = [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1];
            for (const L of layers) {
              const at = (p, s) => onBall(L.lift, phi, p[0] + s * L.width * m[0], p[1] + s * L.width * m[1]);
              quad(L.into, at(p0, -1), at(p1, -1), at(p1, 1), at(p0, 1), polar(1, phi, 0));
            }
          }
        }
      }
      u0 += widths[n] + gap;
    });
  }
  for (const L of layers) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(L.into, 3));
    T.put(g, L.colour);
  }

  return { anchor: c, top: HEIGHT };
}
