// The Herz-Jesu-Kirche in the Stühlinger: Max Meckel's church of 1892–1897 with its two towers facing the town across
// the railway, in line with the blue bridge.
//
// How it is made:
//   - On OpenStreetMap's outline (way 146291827) and its fourteen building:parts, in a frame along the church's axis:
//     x from the middle of the tower front (x = 0 between the towers' centres) westwards to the choir, z across (the
//     north side at +z). The parts give the ground plan; their heights are tagged as estimates («Höhen der
//     Gebäudeteile nur geschätzt»), so the main ones are taken from the architect's own description of 1898 instead:
//     the nave 20 m to its cornice, the towers to the foot of their gables at 40 m and to their knobs at 60 m, the
//     ridge turret's cross at 42.5 m. OSM's plan agrees with his measures: a tower front 24 m wide, towers 8.5 m
//     square (he says 8), the church 62 m long (he says 61 outside).
//   - Drawn by hand on that plan, after the photographs (`sources`): the towers' four gables and their Rhenish helms
//     (four folded rhombs rising from the gables to the spire), green glazed tiles on the helms and the choir's roof,
//     red sandstone quoins and bands on light plaster, the belfry openings, the portal and the rose over it, the
//     transept's roses, the windows of the nave and the aisles, the ridge turret over the crossing, the aisles'
//     lean-to roofs.
//
// ASSUMED: the gables' tips at 52 m and the helms' tops at 58 m (read off the photograph of 2011, scaled by the 60 m
// to the knob); the source's «bis zu den Thurmgiebeln 40 m» read as the gables' foot; the choir's eaves as the nave's
// and the roofs' pitches (OSM's roof heights: 9 m over the nave and the choir); the aisles' eaves at 10 m and their
// roofs meeting the nave at 13.5 m; the lower parts' heights (OSM's estimates); the size and place of every opening;
// the shades. Between the rebuilding after the war and the renovation of 1997 the helms and the choir's roof are drawn
// in plain red tiles: the German Wikipedia says only that the glazed tiles were then restored, «Der Wiederaufbau nach
// dem Zweiten Weltkrieg hatte eine solch aufwändige Ausstattung nicht leisten können»; what they looked like is not
// said. Not drawn: the flying buttresses, the corner pinnacles of the towers, the clocks, the statues, the Marian
// fountain of 1954 in front. The damage of 17 December 1944 (the north transept and the sacristy fell) came after
// the raid the timeline shows, and is not drawn either.

import * as THREE from 'three';
import { KIND } from '../kit.js';

export const PLACE = {
  key: 'herz-jesu-kirche',
  name: 'Herz-Jesu-Kirche',
  localName: 'Church of the Sacred Heart',
  kind: 'building',
  built: { from: 1892, consecrated: 1897 }, // Meckel 1898: «Der erste Spatenstich … am 10. Juni 1892, die Einweihung der Kirche am 2. Mai 1897»
  since: 1897,
  war: { state: 'damaged', rebuilt: 1952, source: 'German Wikipedia, «Herz-Jesu-Kirche (Freiburg im Breisgau)»: «Am Abend des 27. November 1944 bombardierte die britische Royal Air Force Freiburg; dabei erhielt die Herz-Jesu-Kirche zwar keinen direkten Treffer, wurde aber durch den Luftdruck in der Nähe einschlagender Bomben stark beschädigt. Am 17. Dezember 1944 erhielt die Kirche durch Jagdbomber zwei Volltreffer. Das nördliche Querschiff und die Sakristei stürzten in unmittelbarer Folge ein»; «Am 27. April 1952 weihte Erzbischof Wendelin Rauch die Kirche erneut»' },
  coordinates: [47.997019, 7.83709], // German Wikipedia, «Herz-Jesu-Kirche (Freiburg im Breisgau)» (its coordinate template)
  osm: 'w146291827',
  sources: [
    'Max Meckel, «Die Herz-Jesu-Kirche im Stühlinger», in: Badischer Architekten- und Ingenieur-Verband (ed.), «Freiburg im Breisgau. Die Stadt und ihre Bauten», Freiburg 1898, pp. 386–396 (the transcription on German Wikisource): a committee in 1884 after Ludwig Wanner’s legacy of 93,000 marks, Archbishop Orbin’s of 110,000 in 1886; the site got from the city by exchange in 1890; «Der erste Spatenstich … erfolgte am 10. Juni 1892, die Einweihung der Kirche am 2. Mai 1897»; 600,000 marks in all; «Die Thurmfaçade misst 24 m in der Länge, jeder Thurm 8 m im Geviert. Das Mittelschiff hat eine lichte Weite von 9 m bei einer Höhe von 20 m vom Fussboden bis Dachgesims; die Seitenschiffe messen 4,50 m im Lichten bei 8 m Höhe»; the transept 31.30 m across inside, the length 58.50 m inside, «im Aeusseren 61 m»; «Die Höhe vom Boden bis zu den Thurmgiebeln ist 40 m, bis zu den Knäufen 60 m; der Dachreiter trägt sein Kreuz 42,5 m über dem Kirchenboden»; a choir closing «mit sieben Seiten des Zehnecks» and four half-round side apses; the choir to the west, «die Thurmfaçade nach Osten, der Stadt zu»; a stair turret flanking the north tower, the baptistery to the south, the sacristy on the south-west; «Hellputz auf den Wandflächen mit rother Sandsteineinfassung»; «rothe Flachziegel, zum Theil farbig glasirt, für die Dachdeckung»; the style «der rheinischen Uebergangszeit entnommen», the Romanesque prescribed «des nahen Münsterthurmes halber»',
    'German Wikipedia, «Herz-Jesu-Kirche (Freiburg im Breisgau)» (as of 4 December 2026): consecrated in 1897, «der mit seiner Doppelturmfassade an den Limburger Dom erinnert»; Franz Baer’s design of 1890 not built; Max Meckel from 1891, who had built the neighbouring blue bridge in 1885–1886, «in deren Flucht die Doppelturmfassade liegt»; the first sod on 10 June 1892, the towers begun the following April, consecrated on 2 May 1897 by Justus Knecht; a basilica «mit polygonalem Chorschluss, Querhaus und Doppelturmfassade»; on 27 November 1944 no direct hit but «durch den Luftdruck in der Nähe einschlagender Bomben stark beschädigt»; on 17 December 1944 two direct hits, the north transept and the sacristy collapsing; rebuilt under Gregor Schroeder from September 1945, consecrated again on 27 April 1952; the Marian fountain of 1954; listed since 1984; for the centenary in 1997 renovated outside, «der ursprüngliche Zustand (z. B. glasierte Ziegel auf den Turmdächern) weitgehend wiederhergestellt. Der Wiederaufbau nach dem Zweiten Weltkrieg hatte eine solch aufwändige Ausstattung nicht leisten können»; coordinates 47.997019, 7.83709',
    'Spanish Wikipedia, «Iglesia del Corazón de Jesús (Friburgo de Brisgovia)»: «fue construida entre 1892 y 1897 por el arquitecto Max Meckel»; damaged in the air raids of the Second World War, «pero la estructura arquitectónica fue conservada»',
    'Wikimedia Commons, «Herz-Jesu-Kirche Freiburg» (James Steakley, 9 April 2011, CC BY-SA 3.0): the tower front and the north side — the gables, the green helms with their knobs and crosses, the rose and the portal, the stair turret, the ridge turret, the transept’s gable',
    'Wikimedia Commons, «Herz Jesu-Kirche (Freiburg) 02» (joergens.mi, 27 February 2010, CC BY-SA 3.0): the south side — the choir’s many-sided green roof, the transept’s gable and rose, the aisle’s lean-to roof, the ridge turret',
    'Wikimedia Commons, «Aerial View - Freiburg im Breisgau-Herz-Jesu-Kirche» (Taxiarchos228, 21 October 2012, CC BY 3.0): the tower front from above, the roofs behind it',
    'Wikimedia Commons, «Freiburg Bauten b 386» (the plate «Südöstliche Ansicht» in the book of 1898): the church new, from the south-east, its helms patterned in glazed tiles',
    'Wikimedia Commons, «Freiburg im Breisgau: Eingerüstete Herz-Jesu-Kirche im Stühlinger» (Marlis Decker, 11 October 1995, Landesarchiv Baden-Württemberg, Staatsarchiv Freiburg W 140 Nr. 14082, CC BY 4.0): the towers in scaffolding',
    'OpenStreetMap, way 146291827 (building=church, name=Herz-Jesu-Kirche, architect=Max Meckel, year_of_construction=1892 - 1897, note=«Höhen der Gebäudeteile nur geschätzt») and its building:parts, ways 926168924 to 926168937: the ground plan',
  ],
  assumptions: [
    'the towers’ gables from 40 m (the source’s «bis zu den Thurmgiebeln 40 m», read as their foot) to their tips at 52 m, the helms’ tops at 58 m and the knobs at 60 m: the tips and tops read off the photograph of 2011',
    'the nave’s cornice at the source’s 20 m measured from the ground (the source measures from the church floor, a few steps up); the choir’s eaves as the nave’s; the roofs over the nave, the transept and the choir 9 m high (OSM’s estimate)',
    'the aisles’ eaves at 10 m and their lean-to roofs meeting the nave at 13.5 m; the heights of the side apses, the stair turret, the baptistery and the sacristy as OSM estimates them',
    'the helms and the choir’s roof in green glazed tiles until 1944 and from 1997, in plain red tiles in between (the source says only that the glazed tiles were restored in 1997)',
    'the size, number and place of every opening; the shades of the plaster, the sandstone and the tiles',
    'not drawn: the flying buttresses, the towers’ corner pinnacles, the clocks, the statues, the Marian fountain of 1954; nor the two direct hits of 17 December 1944, which brought down the north transept and the sacristy after the raid of 27 November',
  ],
  card: {
    title: 'Herz-Jesu-Kirche',
    years: 'built 1892–1897 · consecrated 2 May 1897 · reconsecrated 1952',
    text: [
      'The Stühlinger grew from the 1870s, its people still belonging to the parish of St. Martin in the old town. A committee for a new church met in 1884, after a canon had left 93,000 marks for one; Archbishop Orbin left 110,000 more in 1886. A first design by Franz Baer, of 1890, was never built: he fell ill and died. Max Meckel, the former cathedral architect of Limburg, drew the church instead; the first sod was cut on 10 June 1892 and the church consecrated on 2 May 1897. It cost 600,000 marks.',
      'Meckel’s hand was Gothic, but the Romanesque was prescribed «des nahen Münsterthurmes halber», so as not to rival the Minster; he took the Rhenish style between the two, and his double-towered front recalls Limburg Cathedral. It faces east, towards the town, in line with the blue bridge over the railway, which he had built in 1885–1886. He gave its measures himself in 1898: the tower front 24 metres wide, each tower 8 metres square, its gables at 40 metres and its knobs at 60; the nave 20 metres to its cornice; the church 61 metres long outside. Light plaster is framed in red sandstone, and the roofs were laid in red tiles, partly coloured and glazed.',
      'On 27 November 1944 no bomb hit the church, but the blast of those falling near damaged it badly. On 17 December 1944 two direct hits from fighter-bombers brought down the north transept and the sacristy. It was rebuilt under Gregor Schroeder from 1945 and consecrated again on 27 April 1952. For its centenary in 1997 its outside was restored, the glazed tiles on the tower roofs among it, which the rebuilding after the war could not afford.',
      'The plan is OpenStreetMap’s, whose heights for the church’s parts are only estimated; the main heights here are Meckel’s own. The gables’ tips and the helms’ tops are read off a photograph. Between the war and 1997 the helms are drawn in plain tiles: what they looked like then is not said. The flying buttresses, the pinnacles and the clocks are not drawn, nor the damage of December 1944, which came after the raid the timeline shows.',
    ],
  },
};

const ID = { towers: ['w926168936', 'w926168937'], nave: 'w926168931', choir: 'w926168928', aisles: ['w926168934', 'w926168935', 'w926168927', 'w926168929'] };
const NAVE = { eaves: 20, roof: 9 }, TOWER = { foot: 40, gable: 52, helm: 58, knob: 60 }, TURRET = { cross: 42.5 };
const AISLE = { eaves: 10, top: 13.5 };
const WALL = '#ece3d6', RED = '#9c4d42', TILE = '#a5533c', GLAZED = '#2f6f4f', COPPER = '#4f8a72', GOLD = '#c9a440', OPENING = 'OPENING';

export function build(kit, parts) {
  const part = (id) => { const p = parts.find((b) => b.id === id); if (!p) throw new Error(`Herz-Jesu-Kirche: OSM part ${id} missing from city.json`); return p; };
  const centre = (p) => { const r = p.rings[0]; return [r.reduce((s, q) => s + q[0], 0) / r.length, r.reduce((s, q) => s + q[1], 0) / r.length]; };

  // 1. the frame: from the middle between the towers' centres towards the choir (x), the north side at +z
  const [ta, tb] = ID.towers.map((id) => centre(part(id))), m = [(ta[0] + tb[0]) / 2, (ta[1] + tb[1]) / 2], c = centre(part(ID.choir));
  const len = Math.hypot(c[0] - m[0], c[1] - m[1]), u = [(c[0] - m[0]) / len, (c[1] - m[1]) / len], v = [-u[1], u[0]];
  const local = ([x, z]) => [(x - m[0]) * u[0] + (z - m[1]) * u[1], (x - m[0]) * v[0] + (z - m[1]) * v[1]];
  const angle = Math.atan2(-u[1], u[0]);
  const T = kit.frame({ x: m[0], z: m[1], angle, kind: KIND.PLAIN });
  const span = (pts, k) => [Math.min(...pts.map((p) => p[k])), Math.max(...pts.map((p) => p[k]))];

  // a flat shape on a wall facing `na` (0 = +x, π/2 = −z, π = −x: the front, −π/2 = +z), its foot at x, y, z
  const onWall = (F, shape, na, x, y, z, colour) => F.put(new THREE.ShapeGeometry(shape, 6).rotateY(na + Math.PI / 2), colour, new THREE.Matrix4().makeTranslation(x, y, z));
  const arched = (w, h) => { const s = new THREE.Shape(), r = w / 2; s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, h - r); s.absarc(0, h - r, r, 0, Math.PI, false); s.lineTo(-r, 0); return s; };
  const disc = (r) => { const s = new THREE.Shape(); s.absarc(0, 0, r, 0, Math.PI * 2, false); return s; };
  const out = (na, d) => [Math.cos(na) * d, -Math.sin(na) * d];
  const opening = (F, w, h, na, x, y, z, frame = 0.35) => {
    const [a, b] = out(na, 0.04), [e, f] = out(na, 0.08);
    onWall(F, arched(w + 2 * frame, h + frame), na, x + a, y - frame / 2, z + b, RED);
    onWall(F, arched(w, h), na, x + e, y, z + f, OPENING);
  };
  const rose = (F, r, na, x, y, z) => {
    const [a, b] = out(na, 0.04), [e, f] = out(na, 0.08);
    onWall(F, disc(r + 0.45), na, x + a, y, z + b, RED);
    onWall(F, disc(r), na, x + e, y, z + f, OPENING);
  };
  // a cross-section [[z, y], …] drawn along x from x0 to x1
  const section = (F, pts, x0, x1, colour) => {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(-z, y))), { depth: x1 - x0, bevelEnabled: false });
    F.put(g.rotateY(Math.PI / 2).translate(x0, 0, 0), colour);
  };

  // 2. the body on OSM's parts: the nave with the transept, the choir, the apses, the baptistery, the stair turret,
  //    the sacristy; the main heights from the source of 1898, the rest as OSM estimates them
  const stone = (p, o) => kit.osm([{ ...p, levels: null, roofLevels: null, colour: WALL, roofColour: TILE, ...o }], { walls: KIND.STONE, roof: KIND.PLAIN });
  const helms = [{ k: kit.during({ until: 1945 }), colour: GLAZED }, { k: kit.during({ since: 1945, until: 1997 }), colour: TILE }, { k: kit.during({ since: 1997 }), colour: GLAZED }];
  const skip = new Set([...ID.towers, ...ID.aisles, ID.choir, PLACE.osm]);
  for (const p of parts) if (!skip.has(p.id)) stone(p, p.id === ID.nave ? { height: NAVE.eaves, roofShape: 'flat', roofHeight: 0 } : {}); // (the nave's roofs: section 5)
  for (const { k, colour } of helms) k.osm([{ ...part(ID.choir), levels: null, roofLevels: null, height: NAVE.eaves + NAVE.roof, roofHeight: NAVE.roof, colour: WALL, roofColour: colour }], { walls: KIND.STONE, roof: KIND.PLAIN });

  // the aisles and the low rooms beside the chancel: walls to 10 m, lean-to roofs against the nave
  for (const id of ID.aisles) {
    const p = part(id), pts = p.rings[0].map(local), [x0, x1] = span(pts, 0), [z0, z1] = span(pts, 1);
    stone(p, { height: AISLE.eaves, roofShape: 'flat', roofHeight: 0 });
    const s = Math.sign(z0 + z1), zin = s > 0 ? z0 : z1, zout = s > 0 ? z1 : z0, ov = 0.5 * s;
    section(T, [[zin, AISLE.eaves], [zout, AISLE.eaves], [zin, AISLE.top]], x0, x1, WALL);
    section(T, [[zin, AISLE.top + 0.3], [zout + ov, AISLE.eaves - 0.2], [zout + ov, AISLE.eaves - 0.45], [zin, AISLE.top]], x0 - 0.3, x1 + 0.3, TILE);
  }

  // 3. the towers: square to 40 m with red quoins and bands, a gable on each face, the Rhenish helm, knob and cross
  const R = Math.PI / 2;
  for (const id of ID.towers) {
    const pts = part(id).rings[0].map(local), [x0, x1] = span(pts, 0), [z0, z1] = span(pts, 1), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, hx = (x1 - x0) / 2, hz = (z1 - z0) / 2;
    T.box(2 * hx, TOWER.foot + 1.5, 2 * hz, cx, -1.5, cz, WALL);
    for (const [sx, sz] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) T.box(0.6, TOWER.foot + 1.5, 0.6, cx + sx * (hx - 0.25), -1.5, cz + sz * (hz - 0.25), RED);
    for (const y of [8.5, 17.5, 26.5]) T.box(2 * hx + 0.2, 0.45, 2 * hz + 0.2, cx, y, cz, RED);
    T.box(2 * hx + 0.6, 0.6, 2 * hz + 0.6, cx, TOWER.foot - 0.6, cz, RED);
    // the gables: a red edge round a light triangle, on each face
    const faces = [[R * 2, x0, cz, hz, true], [0, x1, cz, hz, true], [R, cx, z0, hx, false], [-R, cx, z1, hx, false]];
    for (const [na, fx, fz, half, alongZ] of faces) {
      const tri = (w, h) => new THREE.Shape([new THREE.Vector2(-w, 0), new THREE.Vector2(w, 0), new THREE.Vector2(0, h)]);
      const [a, b] = out(na, 0.02);
      onWall(T, tri(half + 0.15, TOWER.gable - TOWER.foot + 0.3), na, fx + a, TOWER.foot, fz + b, RED);
      const [e, f] = out(na, 0.06);
      onWall(T, tri(half - 0.45, TOWER.gable - TOWER.foot - 0.9), na, fx + e, TOWER.foot, fz + f, WALL);
      // two belfry openings under the gables, one paired window in each gable, a lower pair of windows
      for (const s of [-1, 1]) {
        const dx = alongZ ? 0 : s * half * 0.42, dz = alongZ ? s * half * 0.42 : 0;
        opening(T, 1.3, 6.0, na, fx + dx, 30.5, fz + dz);
        opening(T, 0.9, 3.4, na, fx + dx, 20.5, fz + dz, 0.25);
        opening(T, 0.6, 2.6, na, fx + dx * 0.45, 43.0, fz + dz * 0.45, 0.2);
      }
    }
    // the helm: four rhombs folded between the gables' tips, from the corners at the foot up to the top
    const corner = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], tipOf = [[cx, z0], [x1, cz], [cx, z1], [x0, cz]];
    const pos = [], push = (...ps) => ps.forEach((p) => pos.push(...p));
    const top = [cx, TOWER.helm, cz];
    for (let i = 0; i < 4; i++) {
      const [qx, qz] = corner[i], k = 0.35, cpt = [qx + Math.sign(qx - cx) * k, TOWER.foot - 0.1, qz + Math.sign(qz - cz) * k];
      const g1 = [tipOf[i][0], TOWER.gable + 0.2, tipOf[i][1]], g0 = [tipOf[(i + 3) % 4][0], TOWER.gable + 0.2, tipOf[(i + 3) % 4][1]];
      push(cpt, g1, top, cpt, top, g0);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    // (both windings, so the faces show from outside whichever way the corners run)
    const back = new THREE.BufferGeometry(); const rev = []; for (let i = 0; i < pos.length; i += 9) rev.push(...pos.slice(i, i + 3), ...pos.slice(i + 6, i + 9), ...pos.slice(i + 3, i + 6));
    back.setAttribute('position', new THREE.Float32BufferAttribute(rev, 3)); back.computeVertexNormals();
    for (const { k, colour } of helms) { const H = k.frame({ x: m[0], z: m[1], angle, kind: KIND.PLAIN }); H.put(g.clone(), colour); H.put(back.clone(), colour); }
    g.dispose(); back.dispose();
    T.cylinder(0.12, TOWER.knob - TOWER.helm + 0.8, cx, TOWER.helm - 0.2, cz, COPPER, 6);
    T.cylinder(0.4, 0.8, cx, TOWER.knob - 0.8, cz, GOLD, 8);
  }

  // 4. the front between the towers: the portal and the rose over it; the doors in the towers' fronts
  const nave = part(ID.nave).rings[0].map(local), front = span(nave, 0)[0];
  opening(T, 3.0, 7.2, R * 2, front, 0, 0, 0.6);
  rose(T, 2.3, R * 2, front, 14.5, 0);
  for (const id of ID.towers) { const pts = part(id).rings[0].map(local), [x0] = span(pts, 0), [z0, z1] = span(pts, 1); opening(T, 1.6, 4.0, R * 2, x0, 0, (z0 + z1) / 2, 0.35); }

  // 5. the crossing and the transept: where the outline is widest; a rose in each transept gable, the ridge turret
  const arms = nave.filter(([, z]) => Math.abs(z) > 12), [ax0, ax1] = span(arms, 0), [az0, az1] = span(arms, 1), xc = (ax0 + ax1) / 2;
  rose(T, 2.3, -R, xc, 13.0, az1); rose(T, 2.3, R, xc, 13.0, az0);
  for (const [na, z] of [[-R, az1], [R, az0]]) for (const s of [-1, 1]) opening(T, 1.4, 5.0, na, xc + s * 3.6, 3.0, z, 0.3);
  const ridge = NAVE.eaves + NAVE.roof;
  // the roofs of the nave and the transept, crossing at the same ridge, and their gables (the viewer's own roof on
  // OSM's cross-shaped part comes out nearly flat): the nave from the front to the choir's tent roof
  // (the nave's half-width: its outline's corners where the nave meets the towers and the transept, 4 to 8 m off the axis)
  const naveSides = nave.filter(([x, z]) => x > 1 && x < ax0 + 1 && Math.abs(z) > 4 && Math.abs(z) < 8).map(([, z]) => Math.abs(z));
  if (!naveSides.length) throw new Error('Herz-Jesu-Kirche: the sides of the nave were not found in its OSM part');
  const naveW = naveSides.reduce((a, b) => a + b, 0) / naveSides.length;
  const choirX = span(part(ID.choir).rings[0].map(local), 0)[0];
  const roof = (half, ov = 0.5, t = 0.3) => { const sl = NAVE.roof / half, y = NAVE.eaves - ov * sl; return [[-half - ov, y], [0, ridge], [half + ov, y], [half + ov, y - t], [0, ridge - t * Math.sqrt(1 + sl * sl)], [-half - ov, y - t]]; };
  const gableOf = (half) => [[-half, NAVE.eaves - 0.01], [half, NAVE.eaves - 0.01], [0, ridge - 0.05]];
  section(T, roof(naveW), front - 0.4, choirX + 1.0, TILE);
  section(T, gableOf(naveW), front, front + 0.6, WALL);
  const along = (pts, z0, z1, colour) => T.put(new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: z1 - z0, bevelEnabled: false }).translate(xc, 0, z0), colour);
  const armHalf = (ax1 - ax0) / 2;
  along(roof(armHalf), az0 - 0.4, az1 + 0.4, TILE);
  along(gableOf(armHalf), az0, az0 + 0.6, WALL); along(gableOf(armHalf), az1 - 0.6, az1, WALL);
  T.cylinder(1.15, 5.0, xc, ridge - 1.5, 0, COPPER, 8);
  T.pyramid(1.35, TURRET.cross - 1.0 - (ridge + 3.5), xc, ridge + 3.5, 0, COPPER, 8);
  T.cylinder(0.08, 1.2, xc, TURRET.cross - 1.2, 0, COPPER, 4);

  // 6. the nave's windows over the aisles, and the aisles' windows, between the towers and the transept
  const naveHalf = naveW;
  const aisleOut = Math.max(...part(ID.aisles[0]).rings[0].map(local).map(([, z]) => Math.abs(z)));
  for (let x = 6.5; x < ax0 - 1.5; x += 4.6) for (const [na, s] of [[-R, 1], [R, -1]]) {
    opening(T, 1.5, 4.2, na, x, AISLE.top + 0.8, s * naveHalf, 0.3);
    opening(T, 1.1, 3.6, na, x, 3.5, s * aisleOut, 0.25);
  }

  return { anchor: T.toWorld(xc, 0), top: TOWER.knob };
}
