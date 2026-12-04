// The ground a place covers (a cemetery, a park, a square: PLACE_AREAS in src/places/osm-ids.js, copied into
// city.json's `areas` by tools/city.mjs), laid on the terrain under the place. Unseen until the place is hovered or
// picked; then it is lit as the place's buildings are (src/look.js, uHighlight): a warm glow in colour, red in ink,
// with its edge drawn. A click on it picks the place, so a place that is mostly land can be found by its land.
// The ground map itself (lawns, paths, graves) is drawn as always: src/ground.js.
import * as THREE from 'three';
import { Line2 } from 'three/addons/lines/Line2.js';
import { LineGeometry } from 'three/addons/lines/LineGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { LOOK } from './look.js';

const STEP = 10; // (metres: the most a triangle's side may span, so the sheet follows the land)
const LIFT = 0.5; // (metres above the ground: enough not to sink into it between two of its points)
const GLOW = new THREE.Color('#ffd27a'), RED = new THREE.Color(0.75, 0.2, 0.13); // (as src/look.js: uGlow, and the red of the ink)

/** `areas`: [{ rings: [outer, ...holes] }] in world metres; `terrain`: src/terrain.js. Returns null if there are none. */
export function buildArea(areas, terrain) {
  if (!areas.length) return null;
  const pos = [], edge = [];
  const at = (x, z) => [x, terrain.heightAt(x, z) + LIFT, z];
  for (const { rings } of areas) {
    const [outer, ...holes] = rings.map((r) => r.map(([x, z]) => new THREE.Vector2(x, z)));
    const all = [outer, ...holes].flat();
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(outer, holes)) {
      // each triangle cut into n × n smaller ones, n from its longest side
      const A = all[a], B = all[b], C = all[c];
      const n = Math.max(1, Math.ceil(Math.max(A.distanceTo(B), B.distanceTo(C), C.distanceTo(A)) / STEP));
      const p = (i, j) => at(A.x + ((B.x - A.x) * i + (C.x - A.x) * j) / n, A.y + ((B.y - A.y) * i + (C.y - A.y) * j) / n);
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i; j++) {
          pos.push(...p(i, j), ...p(i + 1, j), ...p(i, j + 1));
          if (i + j < n - 1) pos.push(...p(i + 1, j), ...p(i + 1, j + 1), ...p(i, j + 1));
        }
      }
    }
    // the edge, a point every few metres on the ground (the line follows the land, as src/future.js's outline does)
    for (const ring of rings) {
      const line = [];
      for (let i = 0; i <= ring.length; i++) {
        const a = ring[i % ring.length], b = ring[(i + 1) % ring.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / STEP));
        for (let k = 0; k < (i === ring.length ? 1 : n); k++) line.push(...at(a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n));
      }
      edge.push(line);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geometry.computeBoundingSphere();
  // (seen from either side, drawn over the ground without hiding it, and never fighting it for its pixels)
  const fill = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: GLOW, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
  fill.renderOrder = 1; fill.visible = false;
  const lineMaterial = new LineMaterial({ color: GLOW, linewidth: 3, transparent: true, opacity: 0, depthWrite: false, fog: true });
  for (const pts of edge) { const l = new Line2(new LineGeometry().setPositions(pts), lineMaterial); l.raycast = () => {}; l.renderOrder = 1; fill.add(l); }
  const colour = new THREE.Color();
  return {
    mesh: fill,
    /** shows it at `h` (0 → 1, the place's highlight), in the look of the moment (LOOK.uInk); `pixelRatio`: the renderer's */
    set(h, pixelRatio = 1) {
      fill.visible = h > 0.004;
      if (!fill.visible) return;
      colour.lerpColors(GLOW, RED, LOOK.uInk.value);
      const pulse = 0.75 + 0.25 * Math.sin(LOOK.uTime.value * 3.0); // (with the buildings' glow)
      fill.material.color.copy(colour); fill.material.opacity = h * (0.22 + 0.08 * pulse);
      lineMaterial.color.copy(colour); lineMaterial.opacity = Math.min(1, h * 1.6);
      lineMaterial.linewidth = 3 * pixelRatio;
    },
  };
}
