// The Dreisamstadion: the football ground of SC Freiburg on the Dreisam, in the Waldsee district, as it stands
// today — four roofed stands around the pitch, a glass tower in the north-west corner and four floodlight masts.
// The club's first team played here from September 1955 to September 2021.
//
// Where it is: OpenStreetMap has the ground as an area (way 116674751, leisure=stadium, name=Dreisamstadion,
// wikidata=Q311458), which is not a building and is not in the viewer's buildings. Its four stands are buildings
// of their own, with no building:parts and no heights: «Haupttribüne» (way 235371142, the west side, with the tower
// at its north end inside the same outline), «Osttribüne» (way 36857292), «Nordtribüne» (way 116674747) and
// «Südtribüne» (way 116674748). The model stands on those four outlines. The German Wikipedia's coordinates
// (47.988968 N, 7.892903 E) fall on the pitch between them.
//
// How it is made:
//   - One frame for the whole ground: its x axis runs along the pitch, 72° north of east (read off OSM's outlines,
//     whose long edges all lie within half a degree of it), so +x is the north end and +z the east side. Each
//     stand's length and depth are the extent of its OSM outline in that frame.
//   - The stands, from the photos on Wikimedia Commons (see `sources`): the main stand on the west in two banks of
//     seats under a roof with columns standing among the seats; the east stand as one large bank of seats under a
//     higher roof carried by a girder on slender columns at its front; the north stand as a lower bank of standing
//     steps under a low flat roof; the south stand in two tiers with a building behind it. A band of advertising
//     boards runs along the front of every roof. The club's page says solar modules lie on the north, south and
//     east roofs and solar heating panels on the main stand's: dark fields are drawn on all four.
//   - The tower between the main stand and the north stand («Funktionsgebäude», built in 2002 according to
//     dreisamstadion.org): three storeys (ground floor, first and second floor, the same page), drawn as a glass box
//     on OSM's outline.
//   - The pitch: 100.5 m long (dreisamstadion.org; the German Wikipedia's infobox says 101 m × 68 m) and 68 m wide,
//     set in the middle of the space between the four stands.
//   - The floodlights: put up in the summer of 1993 (dreisamstadion.org). Photos show a tall slender mast with a
//     panel of lamps behind the north-west corner, at the north-east corner and at the south-east corner.
//
// The years before: the ground is in use since 1955, but none of these stands stood in 1955 or in 1981 (see the
// card: in 1955 a levelled field with three concrete steps along the east side; in 1981 a small roofed stand on
// the south, open steps on the east and north, and the first main stand, begun in September 1980). The sources do
// not give the shape of those earlier stands well enough to draw them, so no earlier shape is drawn — and this
// model is shown only from the year its last stand was finished (`since: 1999`), that is at «Today»: at the stops
// of 1955 and 1981 the ground is left as the plan of that year draws it, rather than under stands that were not there.
// No `war` field: the ground was laid out from 1953 on.
//
// The ground: the viewer's terrain falls about 5 m from the south stand to the north stand here (it is coarse, and
// the wooded slope south of the ground weighs on it); the real pitch falls about one metre from south to north
// (1.08 m, measured in 1994: dreisamstadion.org). So that nothing floats or is buried, the whole model is laid on a
// plane fitted to the viewer's terrain (GROUND below: read off public/data/terrain.* on 30 November 2026), and
// leans with it by about two degrees — more than the real ground does. Every stand goes on down below its foot.
//
// ASSUMED (no source gives them; read off the photos by eye): every height — the banks of seats and steps, the
// roofs, the tower (12 m), the masts (38 m); how deep each bank is inside its outline and the number of steps
// drawn; the number and places of the roof columns; the size and place of the solar fields; the place of the pitch
// between the stands, and its markings, drawn to the usual sizes; where exactly the four masts stand (a mast at
// the south-west corner is not seen in the photos looked at and is drawn to match the other three); the low link
// between the main stand and the tower; the east end of the building behind the south stand; the colours. The
// video wall, the fences, the players' tunnel, the fan house behind the north stand and the entrances are not
// drawn.

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'dreisamstadion',
  name: 'Dreisamstadion',
  localName: 'Football ground of SC Freiburg on the Dreisam',
  kind: 'group',
  built: { from: 1953, to: 1955, rebuilt: 1999 }, // dreisamstadion.org: work began in March 1953, first match in September 1955; today's size reached in 1999
  since: 1999, // today's stands were complete in 1999 (dreisamstadion.org, chapter 3; the club's page): the model is not shown before. The ground itself opened in 1955 — the club's page: «1955 offizielle Einweihung als SC-Platz»; dreisamstadion.org: «Im September 1955 wurde zum ersten Mal auf dem „SC-Platz an der Dreisam“ gespielt»; de.wikipedia: 4 September 1955 (the English Wikipedia says 1 September 1954: see the card)
  // (no `war`: the ground did not exist in 1944)
  coordinates: [47.988968, 7.892903], // de.wikipedia «Dreisamstadion», infobox: on the pitch, between the four OSM outlines
  osm: 'w116674751',
  sources: [
    'German Wikipedia, «Dreisamstadion»: coordinates (47.988968 N, 7.892903 E); «liegt im östlichen Stadtteil Waldsee an der Schwarzwaldstraße unmittelbar am namensgebenden Fluss Dreisam», owned by the city; «Die erste Herrenmannschaft des SC Freiburg trug hier von September 1955 bis September 2021 ihre Heimspiele aus», since 7 October 2021 at the Europa-Park-Stadion; since the season 2021/22 the second men’s team and the women’s team play here; infobox: «Eröffnung 4. September 1955» (citing nordtribuene.org), «Spielfläche 101 m × 68 m», «Kapazität 24.000 Plätze»; 1970 a stand on the south side with 480 roofed seats; «Mit der Errichtung einer Haupttribüne mit 1800 Sitzplätzen und der Erweiterung der Stehränge im Jahr 1980 stieg die Kapazität sodann auf 15.000 Plätze»; 1993 floodlights, «die Osttribüne auf der Gegengeraden überdacht und um 1580 Sitzplätze erweitert»; a new stand behind the goal on the south side finished in July 1995; 1999: «Die Nordtribüne bietet 6000 Zuschauern einen Stehplatz, die Osttribüne enthält 7.000 Sitzplätze. Beide Tribünen sind überdacht»; «Mit dem Anbau eines Funktionsgebäudes im Jahre 2004 … in der Nordwestecke des Stadions»; the last Bundesliga match on 26 September 2021; ten million euros for a rebuilding announced in May 2025',
    'English Wikipedia, «Dreisamstadion»: «opened 1954»; «The sports field was officially opened on 1 September 1954»; home of SC Freiburg «between 1954 and 2021» — a year earlier than the German sources',
    'dreisamstadion.org, «Geschichte», chapter 1, «Vom SC-Platz zum Dreisamstadion»: in 1953 the club got «das Trümmergelände zwischen dem damaligen Hindenburgplatz und dem Strandbad», which the city levelled; «Im März 1953 begannen die Bauarbeiten», much of it done by members; a builders’ hut from the city served as changing rooms and club room; «Im September 1955 wurde zum ersten Mal auf dem „SC-Platz an der Dreisam“ gespielt: Rund 1.500 Zuschauerinnen und Zuschauer sahen in der Amateurliga eine 0:2-Niederlage gegen den Offenburger FV»; the first «Tribüne»: «300 Betonstücken, die auf der Strandbadseite über eine Länge von 100 Metern zu drei kargen Stufen einbetoniert wurden»; the club house Dreisamblick on the south side opened in 1964; the name «Dreisamstadion» presented on 17 October 1967; «es entstand 1970 eine überdachte Tribüne mit 480 Sitzplätzen» on the south side; «Im Jahr 1978 wurden die Stehplätze an der Strandbadseite von 100 auf 120 Meter verlängert … indem man die drei vorhandenen Stufen um zwölf zusätzliche erweiterte. Auf der Nordseite des Stadions wurden zudem die ersten fünf Stehstufen gebaut»; in 1979/80 «fehlte weiterhin eine Tribüne an der Westseite»; «Das Fundament für die Haupttribüne wurde im September 1980 gelegt», about 1,800 roofed seats; «Nach dem Umbau 1980 gab es 10.000 Plätze»',
    'dreisamstadion.org, chapter 2, «Fit für die Bundesliga»: 1993 an upper tier on the Gegengerade with 1,580 seats and a roof, three more rows of steps on the north side, «Damit passten 15.000 Zuschauer ins Stadion»; floodlights in the summer of 1993, first match under them on 24 August 1993, 163 lamps; 1994 the main stand «seitlich erweitert und um 15 Reihen aufgestockt», about 3,000 more seats; the pitch has «ein Süd-Nord-Gefälle von 1,08 Metern»; the new south stand approved on 13 December 1994: «Die neue, zweirangige Südtribüne sollte eine Länge von 110 Metern, der dahinterliegende Gebäudekomplex eine Länge von 165 Metern umfassen»; solar cells on all stand roofs today',
    'dreisamstadion.org, chapter 3, «Finale und verworfene Umbauten»: 1999 the Gegengerade rebuilt and the north stand raised, 24,500 places (10,500 standing, 14,000 seats); «der im Jahr 2002 gebaute Turm zwischen Haupt- und Nordtribüne», with a ground floor, a first and a second floor; 2004 «ca. 24.000 Zuschauer»; and chapter 5, «Dreisamstadion heute»: rebuilt since 2025 for the women’s, under-23 and girls’ teams, «Ein Rückbau der Osttribüne ist nicht geplant»; the pitch «100,5 statt der vorgeschriebenen 105 Meter»',
    'SC Freiburg, scfreiburg.com, «Rund ums Stadion» (Dreisamstadion): «Gesamtkapazität 24.000, davon Sitzplätze 14.000, davon Stehplätze 10.000»; «Solarmodule auf Nord-, Süd- und Osttribüne, Solartherme auf der Haupttribüne»; «1955 offizielle Einweihung als SC-Platz»; «1967 Umbenennung in Dreisamstadion»; «1970 Einweihung Südtribüne als erste Sitzplatztribüne (480 überdachte Plätze)»; «1980 Bau der Haupttribüne mit 1800 Plätzen, neue Gesamtkapazität: 15.000 Zuschauer»; «1993 Installation Flutlichtanlage»; 1994–1995 the main stand enlarged to 5,000 places, «Neubau Südtribüne mit 4400 Steh- und 2200 Sitzplätzen»; 1999 «Umbau Osttribüne (Gegengerade) als reine Sitzplatztribüne (7000 Plätze) und Nordtribüne (6000 Stehplätze)»; the pitch falls «um einen Meter (von Süd nach Nord)» and columns on the main stand block the view',
    'OpenStreetMap: way 116674751 (leisure=stadium, name=Dreisamstadion, operator=SC Freiburg, wikidata=Q311458), the ground as an area; the four stands as buildings — way 235371142 «Haupttribüne», way 36857292 «Osttribüne», way 116674747 «Nordtribüne», way 116674748 «Südtribüne» (building=grandstand; no heights, no parts). The length and depth of every stand and of the tower are theirs',
    'Wikimedia Commons, «Badenova-Stadion innen» (Andreas Schwarzkopf, 18 October 2011, CC BY-SA 3.0): a panorama from the south-west corner — the seats and glass end wall of the main stand, the north stand with its low roof and scoreboard, the east stand as one bank of seats under a higher roof on slender columns, two floodlight masts',
    'Wikimedia Commons, «Badenova-Stadion Nord-Westen» (Florian K, May 2005, CC BY-SA 3.0): the main stand in two banks under its roof, the glass tower in the north-west corner with a floodlight mast behind it, the north stand; and «Badenova-Stadion Nord-Osten» (Florian K, 30 April 2005, CC BY-SA 3.0): the north roof lower than the east roof, a mast between them, solar panels on the north roof',
    'Wikimedia Commons, «Badenova-Stadion 2011» (Markus Unger, 28 October 2011, CC BY 2.0): from the east stand — the girder on columns at the front of its roof, the south stand in two tiers, the main stand opposite; and «Das SC-Stadion an der Schwarzwaldstraße in Freiburg» (Andreas Schwarzkopf, 20 October 2014, CC BY-SA 3.0): the building behind the south stand from the street, concrete below and a glazed storey above',
    'Wikimedia Commons, «Freiburg: Schwarzwaldstraße, Hansjakobstraße mit Strandbad [und Dreisamstadion] und Jugendherberge» (Willy Pragher, 3 June 1982, Staatsarchiv Freiburg W 134 Nr. 118363a, CC BY 4.0): the ground from the air — one roofed stand on the west side, a pale open bank along the east side, clay tennis courts beyond the north end; and «Freiburg im Breisgau: Flutlichtmast im Stadion des SC Freiburg» (Marlis Decker, 26 July 1993, Staatsarchiv Freiburg W 140 Nr. 00943, CC BY 4.0): a single bank of seats under a flat roof, and a new mast',
  ],
  assumptions: [
    'every height: the banks of seats and steps (17 metres at the back of the east stand, 13 on the main stand, 11 on the south stand, 8 on the north stand), the roofs (about 21, 16, 14 and 11 metres), the tower (12 metres) and the floodlight masts (38 metres) — read off photographs by eye',
    'how deep each bank of seats is inside its OpenStreetMap outline, and the number of steps drawn',
    'the number and places of the columns under the roofs',
    'the dark solar fields on the roofs: their size and place',
    'the place of the pitch, in the middle between the four stands, its width of 68 metres (from the German Wikipedia alone) and its markings, drawn to the usual sizes',
    'where the four floodlight masts stand; a mast at the south-west corner is not seen in the photographs looked at and is drawn to match the other three',
    'the low link between the main stand and the tower, and the east end of the building behind the south stand',
    'the ground: the model lies on a plane fitted to the viewer’s terrain, which falls about 5 metres from south to north here; the real pitch falls about one metre',
    'the colours; the video wall, the fences, the fan house behind the north stand and the entrances are left out',
    'the model is shown only at «Today»: the stands of 1955 and of 1981 are not drawn, the sources not showing them well enough',
  ],
  card: {
    title: 'Dreisamstadion',
    years: 'ground since 1955 · these stands 1993 – 1999',
    text: [
      'The football ground of SC Freiburg lies on the Dreisam, in the Waldsee district. The club’s first team played here from September 1955 to September 2021 and then moved to the Europa-Park Stadion. Since then the club’s second team and its women’s team play here. The ground belongs to the city.',
      'In 1953 the club was given a piece of rubble land between the Hindenburgplatz and the Strandbad. The city levelled it, and from March 1953 the members did much of the work themselves. The first match was played in September 1955: about 1,500 people saw a 0:2 defeat against Offenburger FV. The German Wikipedia dates the opening to 4 September 1955; the English Wikipedia says 1 September 1954. The ground was called «SC-Platz» until 1967.',
      'At the stops of 1955 and 1981 the stadium is not drawn, because what stood then was not this. In 1955 there was a levelled field, a builders’ hut for changing rooms, and along the east side three bare concrete steps, 100 metres long. By 1981 there was a small roofed stand with 480 seats on the south side (1970), fifteen open steps along the east side and five at the north end (1978), and the first main stand on the west, with about 1,800 roofed seats, whose foundation was laid in September 1980. An air photo of June 1982 shows that stand, the open bank opposite and tennis courts where the north stand is now. The sources do not show those stands well enough to draw them.',
      'Today’s stands came with the first division. In 1993 the east side got an upper tier and a roof, and the ground its floodlights. In 1994 the main stand was widened and raised by 15 rows. In 1995 a new south stand in two tiers, 110 metres long, replaced the old one. In 1999 the east stand was rebuilt for 7,000 seats and the north stand roofed for 6,000 standing. The glass tower in the north-west corner followed: in 2002 according to one source, in 2004 according to the German Wikipedia.',
      'The club counts 24,000 places: 14,000 seats and 10,000 standing. For 1980 the club gives 15,000 places, the history site dreisamstadion.org 10,000. The pitch is 100.5 metres long, 4.5 metres short of the 105 the league asks for, and falls about a metre from south to north. Since 2025 the ground is being rebuilt for the women’s and youth teams; the stands stay.',
      'The outlines of the four stands are OpenStreetMap’s. No source gives a height: the banks of seats, the roofs, the tower and the masts are read off photographs by eye, and the place of the masts is a guess. The model leans with the viewer’s ground, which is steeper here than the real one.',
    ],
  },
};

// OSM's outlines (https://www.openstreetmap.org/way/…)
const OSM = { west: 'w235371142', east: 'w36857292', north: 'w116674747', south: 'w116674748' };
// the frame: origin near the middle of the pitch (world metres), x along the pitch towards the north end
const ORIGIN = [2960, 735], ANGLE = (72 * Math.PI) / 180;
// the main stand's own north end and the tower's south side, along x (OSM's outline of the «Haupttribüne»)
const BODY_END = 47.7, TOWER_FROM = 54.5;
// the pitch: 100.5 m long (dreisamstadion.org), 68 m wide (de.wikipedia, infobox)
const PITCH = { length: 100.5, width: 68 };
// the viewer's ground under the model, as a plane (metres above the model's zero, which is 0.3 m under the lowest
// ground under OSM's outlines): fitted to public/data/terrain.* on 30 November 2026, and raised so that the highest
// bump of that terrain stays just under it
const GROUND = { at: 2.9 + 0.9, x: -0.0326, z: 0.0139 };
const FOOT = -3.2; // how far every piece goes down below its own floor: under the viewer's ground everywhere
// heights in metres above the floor — ALL ASSUMED (see the top of the file)
const H = {
  west: { front: 1.0, mid: 5.0, step: 5.9, back: 13, roof: 16.4 },
  east: { front: 1.0, back: 17, roof: 21.3 },
  north: { front: 1.0, back: 8, roof: 11.4 },
  south: { front: 1.0, mid: 4.6, step: 6.2, back: 11, roof: 13.8, tail: 7 },
  tower: 12, link: 4, mast: 38,
};
const CONCRETE = '#b9b4a8', STEPS = '#a7a39a', SEATS = '#8f949a', ROOF = '#c6c9ca', SOLAR = '#2f3d52', STEEL = '#e6e6e1';
const BOARDS = '#ece7db', GLASS = '#5a6870', BAND = '#c9cdd0', GRASS = '#5f8f4a', LINES = '#f1f0ea', APRON = '#8d877c', LAMPS = '#dfe2e2';

export function build(kit, parts) {
  const find = (id) => { const b = parts.find((p) => p.id === id); if (!b) throw new Error(`Dreisamstadion: OSM outline ${id} missing from city.json`); return b; };
  const P = kit.frame({ x: ORIGIN[0], z: ORIGIN[1], angle: ANGLE, kind: KIND.PLAIN });
  const cos = Math.cos(ANGLE), sin = Math.sin(ANGLE);
  const local = ([wx, wz]) => { const dx = wx - ORIGIN[0], dz = wz - ORIGIN[1]; return [dx * cos - dz * sin, dx * sin + dz * cos]; };
  const ring = (id) => find(id).rings[0].map(local);
  const extent = (pts) => ({ x0: Math.min(...pts.map((p) => p[0])), x1: Math.max(...pts.map((p) => p[0])), z0: Math.min(...pts.map((p) => p[1])), z1: Math.max(...pts.map((p) => p[1])) });

  // ---- what OSM's outlines give, in the frame
  const rW = ring(OSM.west), rE = ring(OSM.east), rN = ring(OSM.north), rS = ring(OSM.south);
  const E = extent(rE);
  const towerPts = rW.filter(([x]) => x > TOWER_FROM - 1.5), bodyPts = rW.filter(([x]) => x < BODY_END + 1);
  if (towerPts.length < 4 || !rW.some(([x, z]) => Math.abs(x - BODY_END) < 2 && z > extent(rW).z1 - 2)) throw new Error('Dreisamstadion: OSM’s outline of the Haupttribüne no longer has the stand and the tower as they were read');
  const W = extent(bodyPts), T = extent(towerPts);
  const nAll = extent(rN), sAll = extent(rS);
  // the north stand: its pitch-side edge is the one its west end starts from (east of that the outline reaches forward to meet the east stand)
  const N = { ...nAll, x0: Math.min(...rN.filter(([, z]) => z < nAll.z0 + 5).map((p) => p[0])) };
  // the south stand: the bank is as long as its pitch-side edge; the building behind it is longer and begins where the outline steps
  const sFront = rS.filter(([x]) => x > sAll.x1 - 3), sStep = rS.filter(([x]) => x > sAll.x0 + 3 && x < sAll.x1 - 3);
  if (!sStep.length) throw new Error('Dreisamstadion: OSM’s outline of the Südtribüne no longer steps where the building behind the stand begins');
  const S = { ...sAll, z1: Math.max(...sFront.map((p) => p[1])), back: sStep.reduce((t, p) => t + p[0], 0) / sStep.length, tailTo: sAll.z1 };

  // ---- laying things on the viewer's ground: every point is lifted by the plane's height at its place
  const ground = (x, z) => GROUND.at + GROUND.x * x + GROUND.z * z;
  const put = (g, colour) => {
    const geo = g.index ? g.toNonIndexed() : g, p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + ground(p.getX(i), p.getZ(i)));
    P.put(geo, colour); if (geo !== g) g.dispose();
  };
  const block = (x0, x1, z0, z1, y0, y1, colour) => put(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), colour);
  const post = (x, z, y0, y1, r, colour, sides = 8, rTop = r) => put(new THREE.CylinderGeometry(rTop, r, y1 - y0, sides).translate(x, (y0 + y1) / 2, z), colour);

  // A stand's own measure: u from its pitch-side edge towards its back, w along it. `section` draws a profile
  // [[u, y], …] along the stand from w = a to w = b.
  const stands = {
    west: { at: (u, w) => [w, W.z1 - u], depth: W.z1 - W.z0, a: W.x0, b: W.x1 },
    east: { at: (u, w) => [w, E.z0 + u], depth: E.z1 - E.z0, a: E.x0, b: E.x1 },
    north: { at: (u, w) => [N.x0 + u, w], depth: N.x1 - N.x0, a: N.z0, b: N.z1 },
    south: { at: (u, w) => [S.x1 - u, w], depth: S.x1 - S.x0, a: S.z0, b: S.z1 },
  };
  const section = (s, profile, colour, a = s.a, b = s.b) => {
    const [ox, oz] = s.at(0, a), [ux, uz] = s.at(1, a), [wx, wz] = s.at(0, a + 1);
    const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(ux - ox, 0, uz - oz), new THREE.Vector3(0, 1, 0), new THREE.Vector3(wx - ox, 0, wz - oz)).setPosition(ox, 0, oz);
    let g = new THREE.ExtrudeGeometry(new THREE.Shape(profile.map(([u, y]) => new THREE.Vector2(u, y))), { depth: b - a, bevelEnabled: false });
    g.applyMatrix4(m);
    if (m.determinant() < 0) { // (a mirrored stand: turn every triangle round again, so its faces look outwards)
      if (g.index) { const flat = g.toNonIndexed(); g.dispose(); g = flat; } const p = g.attributes.position.array;
      for (let i = 0; i < p.length; i += 9) for (let k = 0; k < 3; k++) { const t = p[i + 3 + k]; p[i + 3 + k] = p[i + 6 + k]; p[i + 6 + k] = t; }
    }
    put(g, colour);
  };
  // a bank of n steps from (u0, y0) at the front up to (u1, y1), solid down to FOOT
  const bank = (u0, y0, u1, y1, n) => {
    const pts = [[u0, FOOT], [u1, FOOT], [u1, y1]], d = (u1 - u0) / n, r = (y1 - y0) / n;
    for (let i = n; i >= 1; i--) pts.push([u0 + (i - 1) * d, y0 + i * r], [u0 + (i - 1) * d, y0 + (i - 1) * r]);
    return pts;
  };
  const slab = (u0, y0, u1, y1, t) => [[u0, y0], [u1, y1], [u1, y1 + t], [u0, y0 + t]];
  // a roof from the front (u0, at height yFront) to the back (u1, a little lower), with the band of boards along
  // its front edge, a dark solar field on it and a row of columns under it
  const roof = (s, yFront, { u0 = -0.6, u1 = s.depth, drop = 1, a = s.a, b = s.b, columns = 0, columnsAt = 0.4, solar = [0.3, 0.85] } = {}) => {
    const yBack = yFront - drop, yAt = (u) => yFront + ((yBack - yFront) * (u - u0)) / (u1 - u0);
    section(s, slab(u0, yFront, u1, yBack, 0.5), ROOF, a, b);
    section(s, [[u0 - 0.25, yFront - 0.3], [u0, yFront - 0.3], [u0, yFront + 1.5], [u0 - 0.25, yFront + 1.5]], BOARDS, a, b);
    if (solar) { const f = u0 + (u1 - u0) * solar[0], k = u0 + (u1 - u0) * solar[1]; section(s, slab(f, yAt(f) + 0.5, k, yAt(k) + 0.5, 0.18), SOLAR, a + 3, b - 3); }
    for (let i = 0; i < columns; i++) { const w = a + ((b - a) * (i + 0.5)) / columns, [x, z] = s.at(columnsAt, w); post(x, z, FOOT, yAt(columnsAt), 0.28, STEEL); }
  };

  // ---- the pitch, in the middle between the four stands, and the ground around it
  const cx = (S.x1 + N.x0) / 2, cz = (W.z1 + E.z0) / 2, hx = PITCH.length / 2, hz = PITCH.width / 2;
  block(S.x1 - 1.6, N.x0 + 1.6, W.z1 - 1.6, E.z0 + 1.6, FOOT, 0.2, APRON);
  block(cx - hx - 1.5, cx + hx + 1.5, cz - hz - 1.5, cz + hz + 1.5, 0.2, 0.3, GRASS);
  const line = (x0, x1, z0, z1) => block(Math.min(x0, x1) - 0.08, Math.max(x0, x1) + 0.08, Math.min(z0, z1) - 0.08, Math.max(z0, z1) + 0.08, 0.3, 0.34, LINES);
  line(cx - hx, cx + hx, cz - hz, cz - hz); line(cx - hx, cx + hx, cz + hz, cz + hz); // (the touchlines)
  line(cx - hx, cx - hx, cz - hz, cz + hz); line(cx + hx, cx + hx, cz - hz, cz + hz); // (the goal lines)
  line(cx, cx, cz - hz, cz + hz); // (the halfway line)
  put(new THREE.RingGeometry(9.07, 9.23, 40).rotateX(-Math.PI / 2).translate(cx, 0.34, cz), LINES); // (the centre circle, ASSUMED: the usual 9.15 m)
  for (const e of [-1, 1]) { // (the penalty areas and goal areas, ASSUMED: the usual 16.5 m and 5.5 m; the goals, 7.32 m wide)
    const gx = cx + e * hx;
    for (const [d, half] of [[16.5, 20.16], [5.5, 9.16]]) { line(gx - e * d, gx - e * d, cz - half, cz + half); line(gx, gx - e * d, cz - half, cz - half); line(gx, gx - e * d, cz + half, cz + half); }
    for (const z of [cz - 3.66, cz + 3.66]) post(gx, z, 0.3, 2.74, 0.07, LINES, 6);
    block(gx - 0.07, gx + 0.07, cz - 3.66, cz + 3.66, 2.6, 2.74, LINES);
  }

  // ---- the main stand (west): two banks of seats, a wall behind them, the roof on columns among the seats
  {
    const s = stands.west, h = H.west, back = s.depth - 4.5;
    section(s, bank(1.2, h.front, 10.5, h.mid, 8), SEATS);
    section(s, bank(10.52, h.step, back, h.back, 12), SEATS);
    section(s, [[back + 0.02, FOOT], [s.depth, FOOT], [s.depth, h.back + 1.2], [back + 0.02, h.back + 1.2]], CONCRETE);
    roof(s, h.roof, { columns: 6, columnsAt: 9.5, solar: [0.45, 0.8] });
    // the low link to the tower, and the tower: three storeys of glass (ASSUMED 12 m)
    block(W.x1, T.x0, W.z0 + 5, W.z1 - 4, FOOT, H.link, CONCRETE);
    block(T.x0, T.x1, T.z0, T.z1, FOOT, H.tower, GLASS);
    for (let i = 1; i <= 3; i++) block(T.x0 - 0.12, T.x1 + 0.12, T.z0 - 0.12, T.z1 + 0.12, (H.tower * i) / 3 - 0.45, (H.tower * i) / 3, BAND);
  }
  // ---- the east stand: one large bank of seats, steeper in its upper part, under a high roof on front columns
  {
    const s = stands.east, h = H.east, back = s.depth - 5, mid = 1.5 + (back - 1.5) * 0.42, yMid = h.front + (h.back - h.front) * 0.34;
    section(s, bank(1.5, h.front, mid, yMid, 9), SEATS);
    section(s, bank(mid + 0.02, yMid, back, h.back, 13), SEATS);
    section(s, [[back + 0.02, FOOT], [s.depth, FOOT], [s.depth, h.back + 1.2], [back + 0.02, h.back + 1.2]], CONCRETE);
    roof(s, h.roof, { u0: 0.2, drop: 1.4, columns: 5, columnsAt: 0.9, solar: [0.3, 0.9] });
    section(s, [[0.6, h.roof - 2.2], [1.2, h.roof - 2.2], [1.2, h.roof], [0.6, h.roof]], STEEL); // (the girder along the front of the roof)
  }
  // ---- the north stand: standing steps under a low roof on front columns
  {
    const s = stands.north, h = H.north, back = s.depth - 2.5;
    section(s, bank(1.2, h.front, back, h.back, 12), STEPS);
    section(s, [[back + 0.02, FOOT], [s.depth, FOOT], [s.depth, h.back + 1.2], [back + 0.02, h.back + 1.2]], CONCRETE);
    roof(s, h.roof, { u0: 0.2, drop: 0.6, columns: 6, columnsAt: 0.8, solar: [0.35, 0.9] });
  }
  // ---- the south stand: two tiers, the building behind it (longer than the stand, lower at its east end)
  {
    const s = stands.south, h = H.south, back = S.x1 - S.back;
    section(s, bank(1.2, h.front, 8.5, h.mid, 7), STEPS);
    section(s, bank(8.52, h.step, back, h.back, 8), SEATS);
    section(s, [[back + 0.02, FOOT], [s.depth, FOOT], [s.depth, h.back + 0.8], [back + 0.02, h.back + 0.8]], CONCRETE);
    section(s, [[back + 0.02, FOOT], [s.depth, FOOT], [s.depth, h.tail], [back + 0.02, h.tail]], CONCRETE, S.z1, S.tailTo);
    roof(s, h.roof, { u0: 0.2, drop: 0.8, columns: 5, columnsAt: 0.8, solar: [0.35, 0.85] });
  }

  // ---- the four floodlight masts (their places ASSUMED): a slender mast and a panel of lamps turned to the pitch
  const masts = [[T.x1 + 3, T.z0 - 3], [N.x1 + 3, E.z1 + 3], [S.x1 - 2, E.z1 + 5], [S.x1 - 2, W.z0 - 5]];
  for (const [x, z] of masts) {
    post(x, z, FOOT, H.mast, 0.55, STEEL, 10, 0.3);
    const turn = Math.atan2(cx - x, cz - z); // (the panel's face looks at the middle of the pitch)
    put(new THREE.BoxGeometry(3.6, 5.6, 0.5).rotateY(turn).translate(x, H.mast - 1.6, z), LAMPS);
  }

  return { anchor: P.toWorld(cx, cz), top: ground(cx, cz) + H.east.roof };
}
