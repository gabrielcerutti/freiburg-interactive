import { execFileSync } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';

// The city's tiles (public/tiles/, not in git) are made before the viewer is served or built, if they are missing
// or older than what they are made from: tools/tiles.mjs. The tools that start their own server get them too.
const tiles = { name: 'city-tiles', configResolved() { execFileSync(process.execPath, ['tools/tiles.mjs', '--if-stale'], { stdio: 'inherit' }); } };

// The site is published on Cloudflare Pages (README.md, «Publishing»), which takes at most 20,000 files and
// 25 MiB per file. public/data/city.json grows with the map (22 MiB in December 2026): say so before the upload fails.
const pagesLimits = {
  name: 'pages-limits', apply: 'build',
  closeBundle() {
    const files = [];
    const walk = (dir) => { for (const e of readdirSync(dir, { withFileTypes: true })) { const p = join(dir, e.name); if (e.isDirectory()) walk(p); else files.push([p, statSync(p).size]); } };
    walk('dist');
    const MiB = 1024 * 1024;
    const big = files.filter(([, s]) => s > 25 * MiB), near = files.filter(([, s]) => s > 23 * MiB && s <= 25 * MiB);
    for (const [p, s] of big) console.warn(`\n! ${p} is ${(s / MiB).toFixed(1)} MiB: Cloudflare Pages refuses files over 25 MiB.`);
    for (const [p, s] of near) console.warn(`\n! ${p} is ${(s / MiB).toFixed(1)} MiB, close to Cloudflare Pages' 25 MiB per file.`);
    if (files.length > 20000) console.warn(`\n! dist/ holds ${files.length} files: Cloudflare Pages takes at most 20,000.`);
  },
};

export default defineConfig({ base: './', build: { target: 'esnext' }, plugins: [tiles, pagesLimits] });
