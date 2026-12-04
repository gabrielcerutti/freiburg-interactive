// The Alter Friedhof: Freiburg's cemetery from 1683 to 1872, in the Neuburg, walled and kept as a park, with the St.
// Michaelskapelle in its middle (built 1722, consecrated 1725, enlarged to its present form 1753–1757).
//
// What the viewer draws without this file: the cemetery's ground (OpenStreetMap's way 26290128, landuse=cemetery,
// drawn green like the other cemeteries; its paths and trees). That outline is also this place's AREA (PLACE_AREAS in
// osm-ids.js): it is lit with the place and a click anywhere on it picks the place (src/area.js). The house against the
// chapel's choir (OSM way 220587471, Karlstraße 39; the German Wikipedia names «die Sakristei und ein Wohngebäude»
// north of the choir) is left to the city: no source gives its year, and the old plans give its age as for any house.
//
// How it is made: the chapel (OSM way 217363727), drawn by hand in a frame along its nave, from the outline's long
// west wall (about 22.7 m) and its south gable (about 10.3 m), which OSM's outline makes one with the narrower,
// straight-ended choir to the north (about 6.9 × 5.4 m). The photographs give what is drawn: a white hall under a steep
// tiled roof; under the south gable the open porch with three round arches on red sandstone pillars, an oval window
// above them; four round-arched windows each side (the German Wikipedia: «vier Rundbogenfenster jederseits»); the
// choir lower, with a window in its north gable; a bell turret with a copper onion on the nave's ridge by the choir;
// the big sandstone cross before the porch, moved here from the Münster's square in January 1786.
//
// ASSUMED: every height (the eaves at 6 m, the nave's ridge at 12 m, the choir's at 9.5 m, the turret, the cross at
// 6.5 m: none is in a source; read off the photographs against the gravestones and the windows); the porch's depth (4
// m) and its arches' size; where the windows are along the walls; where the cross stands (4 m before the porch, as the
// photograph of 2019 shows it close in front of the middle arch); the colours (the photographs). Not drawn: the walls
// round the cemetery (OSM tags its outline barrier=wall, with no height; the cemetery grew in 1711, 1828 and 1859, and
// when each stretch of wall was built is not known), the graves and their monuments, the war memorial. The ground lit
// is today's outline at every year: in 1838 the enlargement of 1859 was still to come, and how far it reached is not
// known.

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'alter-friedhof',
  name: 'Alter Friedhof',
  localName: 'Old Cemetery',
  kind: 'group',
  built: { from: 1683, chapel: 1722, enlarged: 1757, closed: 1872 }, // de.wikipedia: «im Jahr 1683 eingerichtet»; the chapel «1722», its nave enlarged «1753–1757»; «Die letzte Beisetzung fand Allerheiligen 1872 statt»
  // The chapel and the cemetery both «stark beschädigt» (heavily damaged): the weaker state is taken, as the rule is.
  war: { state: 'damaged', source: 'German Wikipedia, «St.-Michaels-Kapelle (Freiburg im Breisgau)»: «Bei der Bombardierung Freiburgs am 27. November 1944 wurde die Kapelle stark beschädigt. Jedoch waren Altäre und Deckengemälde ausgelagert, und sie konnte bis 1963 restauriert werden»; «Alter Friedhof (Freiburg im Breisgau)»: «1944 wurde der Friedhof durch Bombardierungen während des Zweiten Weltkriegs stark beschädigt, ebenso der Freiburger Totentanz in der Vorhalle der Michaelskapelle»' },
  coordinates: [48.000799, 7.856979], // German Wikipedia, «St.-Michaels-Kapelle (Freiburg im Breisgau)» (its coordinate template: 48.000799 N, 7.856979 E): at the chapel
  osm: 'w217363727',
  sources: [
    'German Wikipedia, «Alter Friedhof (Freiburg im Breisgau)» (as of 4 December 2026): «ein 2,65 ha großer stillgelegter Friedhof mit parkartigem Charakter und einer der ältesten noch in seiner Gesamtheit erhaltenen Friedhöfe in Deutschland»; in the Neuburg, «wird aber meistens fälschlicherweise Herdern zugeordnet»; about 1,200 grave monuments; «im Jahr 1683 eingerichtet als Ersatz für den durch den Festungsbau Vaubans zerstörten Friedhof bei der ehemaligen St. Nikolauskirche», which had replaced the cemetery round the Münster in 1515; «seit dieser Zeit bis in das Jahr 1872 wurden hier Freiburger Bürger beigesetzt. Die letzte Beisetzung fand Allerheiligen 1872 statt»; «1711 wurde der Alte Friedhof erstmals erweitert, 1725 die Michaelskapelle als Friedhofskapelle geweiht»; the cemetery cross of red sandstone from the Münster’s square, set before the chapel in January 1786, with the skull, the nail and the toad of the murdered smith’s tale; «1828 und 1859 wurde der Friedhof nochmals erweitert»; the damage of 1944 (quoted in `war`); a natural monument since 28 October 1955; «1963 rekonstruiert und 2012 restauriert»; the plane tree felled by the storm Lothar on 26 December 1999 that still grows lying down; Johann Christian Wentzinger, who left his fortune to the city on condition that his grave be kept for ever; the graves of Caroline Walter (1867), of Mirabeau’s brother, of Karl von Rotteck and others',
    'German Wikipedia, «St.-Michaels-Kapelle (Freiburg im Breisgau)» (as of 4 December 2026): the old cemetery round the Münster moved in 1515 to St. Nikolaus in the Neuburg, lost about 1678 to Vauban’s fortifications; «Als Ersatz wurde 1683 etwas weiter nördlich der heutige Alte Friedhof angelegt. In seiner Mitte entstand 1722 die St. Michaelskapelle», given by the mayor Philipp Jakob Spindler and the innkeeper Andreas Pflug, consecrated in 1725 «als Armenseelenkapelle»; probably at first an open hall of pillars with a walled choir; «Ihre heutige Gestalt erhielt die Kapelle 1753–1757, als das Langhaus erweitert wurde», given by the innkeeper Andreas Zimmermann; the damage of 1944 and the restoration until 1963 (quoted in `war`); «Auf den einschiffigen Saal mit vier Rundbogenfenstern jederseits folgen im Norden der schmalere, gerade schließende Chor, die Sakristei und ein Wohngebäude. Im Süden öffnet sich eine Vorhalle»; the south gable painted with skeletons and a clock in the 19th century, plain again since 1970; the dance of death in the porch, attributed to Simon Göser, painted anew by Wolfram Köberl in 1963; «Im Dachreiter hängt eine Glocke»; the ceiling paintings by Johann Pfunner, 1760; the coordinates (48.000799 N, 7.856979 E)',
    'English Wikipedia, «Old Cemetery (Freiburg im Breisgau)» (as of 4 December 2026): the same dates as the German article (1683, 1711, 1725, 1786, 1828, 1859, 1872, 1944, 1955); it puts the lost St. Nicholas church «in the district Vauban», where the German says the church was lost to Vauban’s fortress works: the German is followed',
    'OpenStreetMap: way 26290128 («Alter Friedhof», landuse=cemetery, barrier=wall, a natural monument since «Oct 28, 1955»), the cemetery’s outline; way 217363727 («St. Michaelskapelle», building=church, building:levels=1, roof:shape=gabled), the chapel’s; way 220587471 (Karlstraße 39, two storeys, hipped roof), the house against the choir',
    'Wikimedia Commons, «Freiburg-Old Cemetery-Chapel-01ESD» (Rikki Mitterer, 4 August 2019, CC BY-SA 4.0): the chapel’s south front down the main path — the porch of three round arches on red sandstone pillars, an oval window above, the gable with a small cross at its top, the big cross close in front',
    'Wikimedia Commons, «Alter Friedhof in Freiburg mit St.-Michaels-Kapelle und Wohnhaus» and «Alter Friedhof in Freiburg mit St.-Michaels-Kapelle» (Andreas Schwarzkopf, 28 March 2021, CC BY-SA 4.0): the chapel from the north-west and from the west — the white walls, the steep tiled roofs, the choir lower than the nave, the bell turret with a copper onion, the round-arched windows framed in red sandstone, a dormer, the house beside the choir',
  ],
  assumptions: [
    'every height: the walls to 6 metres, the nave’s ridge at 12 metres, the choir’s at 9.5 metres, the bell turret and the cross — read off the photographs; no source gives one',
    'the porch: 4 metres deep, with arches about 2.3 metres wide; where the windows stand along the walls',
    'where the cross stands: 4 metres before the porch, on the chapel’s axis, as the photograph of 2019 shows it; its height',
    'the colours, from the photographs of 2019 and 2021, at every year',
    'the ground lit when the place is picked is the cemetery of today at every year: the enlargement of 1859 came after the first year on the timeline, and how much it added is not known',
    'not drawn: the walls round the cemetery (when each stretch was built is not known), the graves and monuments, the war memorial; the house against the choir is drawn by the city, its years read from the old plans',
  ],
  card: {
    title: 'Alter Friedhof',
    years: 'Laid out 1683 · chapel 1722–1725, enlarged 1753–1757 · closed 1872',
    text: [
      'Freiburg’s cemetery for almost two centuries: 2.65 hectares in the Neuburg, walled, with about 1,200 grave monuments under old trees, one of the oldest cemeteries in Germany that survive whole. The town had buried its dead round the Münster until 1515, then at St. Nikolaus in the Neuburg; when Vauban’s fortifications swept that away, this ground, then well outside the walls, was blessed in 1683. It was enlarged in 1711, 1828 and 1859. The last burial was on All Saints’ Day 1872; after that the dead went to the new cemetery, today’s Hauptfriedhof.',
      'The St. Michaelskapelle in its middle was built in 1722, given by the mayor Philipp Jakob Spindler and the innkeeper Andreas Pflug, and consecrated in 1725 as a chapel for the souls of the poor; it was probably an open hall of pillars at first. Another innkeeper, Andreas Zimmermann, paid for the longer nave of 1753–1757 that gives it its present form: a single white hall with four round-arched windows on each side, a lower choir to the north, a bell in the turret on the roof, and to the south an open porch where a dance of death is painted. Inside, rococo stucco frames ceiling paintings by Johann Pfunner of 1760.',
      'The big red sandstone cross before the porch stood in the Münster’s square until January 1786. At its foot, instead of Adam’s skull, is a skull with a nail driven through it and a toad looking out: the tale goes that a smith was murdered by his young wife and his journeyman with a nail hidden under his hair, and that years later a gravedigger, led by a toad, found it. Wentzinger, the baroque sculptor, lies here, and left his fortune to the city on condition that his grave be kept for ever.',
      'The raid of 27 November 1944 damaged the cemetery and the chapel badly, and the dance of death with them; the altars and the ceiling paintings had been taken away to safety, and the chapel was restored by 1963. The cemetery has been a natural monument since 1955. A plane tree felled by the storm Lothar in 1999 still grows, lying on the ground.',
    ],
  },
};

const H = { eaves: 6, ridge: 12, choirRidge: 9.5, porch: 4 };
const WHITE = '#ece7dc', TILE = '#8d5a47', RED = '#a0584a', COPPER = '#6fa08f', OPENING = 'OPENING', DARK = '#4a4440';

export function build(kit, parts, city, ground) {
  const chapel = parts.find((p) => p.id === 'w217363727');
  if (!chapel) throw new Error('Alter Friedhof: the chapel (OSM way 217363727) is missing from city.json');
  const ring = chapel.rings[0];

  // The frame: x along the nave from its south gable to the choir, z across it (0 at the west wall, + to the east).
  // The nave's west wall is the outline's longest edge.
  let best = null;
  for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!best || l > best.l) best = { a, b, l }; }
  let o = best.a, d = [(best.b[0] - best.a[0]) / best.l, (best.b[1] - best.a[1]) / best.l];
  const proj = (p, o, d) => [(p[0] - o[0]) * d[0] + (p[1] - o[1]) * d[1], (p[0] - o[0]) * -d[1] + (p[1] - o[1]) * d[0]];
  // (turned so that the choir, the far end, lies ahead and the hall to the + side)
  if (ring.map((p) => proj(p, o, d)[0]).reduce((s, u) => s + u, 0) < 0) { o = best.b; d = [-d[0], -d[1]]; }
  let flip = ring.map((p) => proj(p, o, d)[1]).reduce((s, v) => s + v, 0) < 0 ? -1 : 1;
  const local = (p) => { const [u, v] = proj(p, o, d); return [u, v * flip]; };
  const pts = ring.map(local);
  const L = best.l; // (the nave's length, the west wall)
  const W = Math.max(...pts.filter(([u]) => u < 2).map(([, v]) => v)); // (its width, at the south gable)
  const choir = pts.filter(([u]) => u > L + 0.5);
  const C1 = Math.max(...choir.map(([u]) => u)), cz0 = Math.min(...choir.map(([, v]) => v)), cz1 = Math.max(...choir.map(([, v]) => v));
  if (!(L > 15 && L < 30 && W > 7 && W < 14 && C1 - L > 3 && C1 - L < 12 && cz1 - cz0 > 3 && cz1 - cz0 < W)) throw new Error(`Alter Friedhof: the chapel's measurements are off (${L}, ${W}, ${C1}, ${cz0}, ${cz1})`);
  // (the frame turns x to its own; with flip −1 the across axis is mirrored, so z is negated in the frame)
  const F = kit.frame({ x: o[0], z: o[1], angle: Math.atan2(-d[1], d[0]), kind: KIND.PLAIN });
  const Z = (v) => v * flip; // (a distance across, from the west wall, into the frame's z)
  const y0 = Math.max(0, Math.min(...ring.map((p) => ground(...p))) - 0.3);
  const facing = { south: Math.PI, north: 0, west: flip > 0 ? Math.PI / 2 : -Math.PI / 2, east: flip > 0 ? -Math.PI / 2 : Math.PI / 2 };

  // a triangular prism: a gable `w` wide and `h` high (across z), `len` long along x, centred on x, z
  const gable = (len, w, h, x, y, z, colour) => {
    const s = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
    F.put(new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false }).translate(0, 0, -len / 2).rotateY(Math.PI / 2), colour, new THREE.Matrix4().makeTranslation(x, y, z));
  };
  const arch = (w, h, x, y, z, normal, colour = OPENING) => {
    F.panel(w, h - w / 2, x, y, z, normal, colour);
    F.put(new THREE.CircleGeometry(w / 2, 10, 0, Math.PI).rotateY(normal + Math.PI / 2), colour, new THREE.Matrix4().makeTranslation(x, y + h - w / 2, z));
  };

  // the nave, its roof and its eaves band
  const nz = Z(W / 2);
  F.box(L, H.eaves, W, L / 2, y0, nz, WHITE);
  F.box(L + 0.3, 0.3, W + 0.3, L / 2, y0 + H.eaves - 0.3, nz, RED);
  gable(L + 0.6, W + 0.8, H.ridge - H.eaves, L / 2, y0 + H.eaves, nz, TILE);
  gable(0.1, W, H.ridge - H.eaves - 0.3, -0.05, y0 + H.eaves, nz, WHITE); // the south gable's face
  gable(0.1, W, H.ridge - H.eaves - 0.3, L + 0.05, y0 + H.eaves, nz, WHITE); // the north one, over the choir
  // the choir, lower, straight-ended
  const cw = cz1 - cz0, cl = C1 - L + 0.3, cx = L - 0.3 + cl / 2, cz = Z((cz0 + cz1) / 2);
  F.box(cl, H.eaves, cw, cx, y0, cz, WHITE);
  F.box(cl + 0.3, 0.3, cw + 0.3, cx, y0 + H.eaves - 0.3, cz, RED);
  gable(cl + 0.5, cw + 0.7, H.choirRidge - H.eaves, cx + 0.1, y0 + H.eaves, cz, TILE);
  gable(0.1, cw, H.choirRidge - H.eaves - 0.25, C1 + 0.05, y0 + H.eaves, cz, WHITE);
  F.panel(0.7, 0.9, C1 + 0.12, y0 + H.eaves + 0.6, cz, facing.north, OPENING); // the small window in its gable
  for (const [side, v] of [['west', cz0 - 0.03], ['east', cz1 + 0.03]]) arch(1.2, 2.6, cx, y0 + 2.2, Z(v), facing[side]); // one window each side

  // the porch under the south gable: three round arches on red pillars, an oval window over them
  const aw = Math.min(2.3, (W - 1.6) / 3);
  for (let i = -1; i <= 1; i++) arch(aw, 3.6, -0.06, y0, Z(W / 2 + i * (aw + 0.6)), facing.south);
  for (let i = -2; i <= 2; i += 2) for (const s of [-1, 1]) if (Math.abs(i + s) <= 3) F.box(0.12, 3.8, 0.55, -0.06, y0, Z(W / 2 + ((i + s) / 2) * (aw + 0.6)), RED);
  F.put(new THREE.CircleGeometry(0.55, 14).scale(1, 1.4, 1).rotateY(facing.south + Math.PI / 2), OPENING, new THREE.Matrix4().makeTranslation(-0.07, y0 + H.eaves + 0.9, nz));
  F.beam([-0.1, y0 + H.ridge - 0.2, nz], [-0.1, y0 + H.ridge + 0.9, nz], 0.1, DARK); // the little cross on the gable
  F.beam([-0.1, y0 + H.ridge + 0.55, nz - 0.3], [-0.1, y0 + H.ridge + 0.55, nz + 0.3], 0.08, DARK);

  // four round-arched windows each side, behind the porch, framed in red sandstone
  for (let i = 0; i < 4; i++) {
    const x = H.porch + 1.8 + (i * (L - H.porch - 3.6)) / 3;
    for (const [side, v] of [['west', -0.03], ['east', W + 0.03]]) {
      if (side === 'east' && x > Math.max(...pts.filter(([, vv]) => vv > W - 0.8).map(([u]) => u)) - 1) continue; // (the house stands there)
      arch(1.6, 3.2, x, y0 + 1.9, Z(v + (side === 'west' ? -0.02 : 0.02)), facing[side], RED);
      arch(1.25, 2.95, x, y0 + 2.05, Z(v + (side === 'west' ? -0.04 : 0.04)), facing[side]);
    }
  }

  // the bell turret on the ridge near the choir: a small square base, an open belfry, a copper onion and a cross
  const tx = L - 2.2, ty = y0 + H.ridge - 0.6;
  F.box(1.3, 1.0, 1.3, tx, ty, nz, TILE);
  for (const [a, b] of [[-0.5, -0.5], [-0.5, 0.5], [0.5, -0.5], [0.5, 0.5]]) F.box(0.16, 1.4, 0.16, tx + a, ty + 1.0, nz + b, WHITE);
  F.cylinder(0.3, 0.45, tx, ty + 1.35, nz, DARK, 8, 0.12); // the bell
  F.box(1.35, 0.15, 1.35, tx, ty + 2.4, nz, WHITE);
  F.lathe([[0.75, 0], [0.8, 0.35], [0.55, 0.8], [0.18, 1.15], [0.25, 1.4], [0.06, 1.9]], ty + 2.55, COPPER, 10, tx, nz);
  F.beam([tx, ty + 4.3, nz], [tx, ty + 5.1, nz], 0.07, DARK);
  F.beam([tx, ty + 4.85, nz - 0.25], [tx, ty + 4.85, nz + 0.25], 0.06, DARK);

  // the big cross of red sandstone before the porch, on its pedestal (here since 1786)
  const kx = -4, ky = Math.max(0, ground(...F.toWorld(kx, nz)) - 0.1);
  F.box(1.4, 1.2, 1.4, kx, ky, nz, RED);
  F.box(1.0, 1.0, 1.0, kx, ky + 1.2, nz, RED);
  F.beam([kx, ky + 2.2, nz], [kx, ky + 6.5, nz], 0.32, RED);
  F.beam([kx, ky + 5.4, nz - 1.1], [kx, ky + 5.4, nz + 1.1], 0.28, RED);

  return { anchor: F.toWorld(L / 2, nz), top: y0 + H.ridge + 5 };
}
