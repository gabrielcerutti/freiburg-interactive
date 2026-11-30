// The stop of the timeline that lies ahead: 2042, the year the City of Freiburg gives for the last buildings of
// Dietenbach, the district planned in the west. One stop only — the owner's choice, so the timeline stays short —
// and so it also shows Kleineschholz, in the Stühlinger, which the city expects to finish in 2033.
// What is drawn there (src/city.js, the «planned» meshes; made by tools/future.mjs, which says where each thing
// comes from) is planning law, not buildings: the note below tells the reader so, in the same breath.
// Every figure of the note is the city's, read on 30 November 2026:
//   Dietenbach    «2042 – Fertigstellung der letzten Gebäude des neuen Stadtteils.»
//                 (https://www.freiburg.de/pb/,Lde/2152314.html)
//                 «Mit 6.900 neuen Wohnungen entsteht ein klimafreundlicher, bunter und sozialer Stadtteil», with
//                 the counters «16000 Menschen», «6900 Wohnungen» (https://www.freiburg.de/pb/,Lde/495838.html; the
//                 German Wikipedia also has 6,500 dwellings, from a newspaper of 2020)
//                 «Am 27. Februar 2024 haben die Erschließungsarbeiten … mit einem Spatenstich … offiziell begonnen.»
//                 (https://www.freiburg.de/pb/,Lde/2346807.html)
//                 the first of up to five development plans, «Dietenbach – Am Frohnholz», «enthält Wohnbauflächen
//                 für etwa 1.600 Wohnungen» (https://www.freiburg.de/pb/,Lde/1923568.html)
//   Kleineschholz «Rund 500 Wohneinheiten sollen im neuen urbanen Wohnquartier "Kleineschholz" im Stühlinger … gebaut
//                 werden.» and «2033 – Die Arbeiten am neuen Quartier sind abgeschlossen»
//                 (https://www.freiburg.de/pb/,Lde/1417623.html; the German Wikipedia has about 550)
// NOT KNOWN, and not drawn: the later phases of Dietenbach (no open geometry: only the outline of the building
// site), the streets and squares of both districts beyond those OpenStreetMap maps as under construction today, what the houses will look like, and what else changes in the
// city by then — everything else is shown as it stands today, which is an assumption.
import * as THREE from 'three';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';

/** the stop, as the timeline wants it (src/timeline.js, `ahead`) */
export const AHEAD = {
  key: '2042', label: '2042', year: 2042, ahead: true,
  note: 'The city’s development plans «Dietenbach – Am Frohnholz» (6-175) and «Quartier Kleineschholz» (5-121) and its 3D model of Dietenbach’s first phase.',
  page: 'https://www.freiburg.de/dietenbach', link: 'The city’s pages on Dietenbach',
};

/** the note of that stop (HTML); `future`: public/data/future.json, or null */
export function aheadNote(future) {
  const c = future?.counts ?? {};
  return '<b>2042, as planned.</b> The year the city gives for the last buildings of Dietenbach, the new district in the west: about 6,900 dwellings for 16,000 people, begun in 2024. '
    + 'Kleineschholz, in the Stühlinger, about 500 dwellings, is to be finished in 2033. '
    + `The pale blocks are not buildings and not designs: they are the largest volumes the city’s plans allow${c.dietenbach ? ` — ${c.dietenbach} in Dietenbach’s first phase, ${c.kleineschholz} in Kleineschholz` : ''}. `
    + `Of the rest of Dietenbach ${future?.outline?.length > 3 ? 'only the outline of the building site is drawn' : 'nothing is drawn'}; ${future?.streets?.length ? 'the streets drawn are the ones under construction today' : 'the new streets are not drawn either'}. `
    + '<i>Everything else is shown as it stands today: an assumption.</i>';
}

/**
 * The streets of the new districts that OpenStreetMap maps as under construction, as pale ribbons lying on the
 * ground; shown only at the stop ahead. Their widths are assumed (tools/future.mjs).
 */
export function buildStreets(future, terrain) {
  const pos = [], idx = [];
  for (const { width, pts } of future?.streets ?? []) {
    // (a point every 8 m or so, each on the ground, and at each the two edges of the ribbon)
    const fine = [];
    for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 8)); for (let k = 0; k < n; k++) fine.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]); }
    fine.push(pts.at(-1));
    const first = pos.length / 3;
    fine.forEach(([x, z], i) => {
      const p = fine[Math.max(0, i - 1)], q = fine[Math.min(fine.length - 1, i + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = (-(q[1] - p[1]) / l) * width / 2, nz = ((q[0] - p[0]) / l) * width / 2;
      for (const s of [1, -1]) { const X = x + s * nx, Z = z + s * nz; pos.push(X, terrain.heightAt(X, Z) + 0.35, Z); }
      if (i) { const v = first + i * 2; idx.push(v - 2, v - 1, v, v, v - 1, v + 1); }
    });
  }
  if (!idx.length) return null;
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0xa89f90, side: THREE.DoubleSide }));
  mesh.name = 'ahead-streets'; mesh.visible = false; mesh.receiveShadow = true; mesh.raycast = () => {};
  return mesh;
}

/** the outline of Dietenbach's building site, a dashed line lying on the ground; shown only at the stop ahead */
export function buildOutline(future, terrain) {
  const ring = future?.outline ?? [];
  if (ring.length < 4) return null;
  const pts = [];
  for (let i = 0; i <= ring.length; i++) { // (a point every 12 m or so, each on the ground: the line follows the land)
    const a = ring[i % ring.length], b = ring[(i + 1) % ring.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 12));
    for (let k = 0; k < n; k++) { const x = a[0] + ((b[0] - a[0]) * k) / n, z = a[1] + ((b[1] - a[1]) * k) / n; pts.push(x, terrain.heightAt(x, z) + 1.2, z); }
  }
  const material = new LineMaterial({ color: 0x8a4b2a, linewidth: 2.5, dashed: true, dashSize: 14, gapSize: 9, transparent: true, opacity: 0.85, fog: true });
  const line = new Line2(new LineGeometry().setPositions(pts), material);
  line.computeLineDistances(); line.name = 'ahead'; line.visible = false; line.raycast = () => {};
  return line;
}
