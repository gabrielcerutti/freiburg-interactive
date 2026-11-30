import { execFileSync } from 'node:child_process';
import { defineConfig } from 'vite';

// The city's tiles (public/tiles/, not in git) are made before the viewer is served or built, if they are missing
// or older than what they are made from: tools/tiles.mjs. The tools that start their own server get them too.
const tiles = { name: 'city-tiles', configResolved() { execFileSync(process.execPath, ['tools/tiles.mjs', '--if-stale'], { stdio: 'inherit' }); } };

export default defineConfig({ base: './', build: { target: 'esnext' }, plugins: [tiles] });
