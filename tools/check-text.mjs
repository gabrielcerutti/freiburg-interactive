// Checks the viewer's own words in its three languages (src/text/en.js, de.js, es.js; src/i18n.js uses them):
//   node tools/check-text.mjs
// - every English key is translated, and no translation has a key English lacks;
// - a translation keeps the English text's {names} and its HTML tags (the same tags, the same links, in order);
// - every key the code asks for (t('…'), data-t…="…" in index.html) exists, and every English key is used;
// - the plans' English notes are the ones public/plan/plans.json carries (tools/plan.mjs writes them): if a note was
//   changed there, its translations are out of date.
// Exits with 1 if anything is wrong. The landmarks' cards and captions are not translated yet (CONTRIBUTING.md «Languages»).
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import en from '../src/text/en.js';
import de from '../src/text/de.js';
import es from '../src/text/es.js';

const problems = [];
const say = (m) => problems.push(m);
const names = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
const tags = (s) => [...s.matchAll(/<\/?([a-z0-9]+)([^>]*)>/gi)].map((m) => `${m[1].toLowerCase()}${(m[2].match(/href="[^"]*"/) ?? [''])[0]}`).join(' ');

for (const [lang, text] of Object.entries({ de, es })) {
  for (const key of Object.keys(en)) {
    if (!(key in text)) { say(`${lang}: no translation of «${key}»`); continue; }
    if (names(text[key]) !== names(en[key])) say(`${lang}: «${key}» fills {${names(text[key])}}, English {${names(en[key])}}`);
    if (tags(text[key]) !== tags(en[key])) say(`${lang}: «${key}» has other HTML tags than the English`);
    if (!text[key].trim()) say(`${lang}: «${key}» is empty`);
  }
  for (const key of Object.keys(text)) if (!(key in en)) say(`${lang}: «${key}» is not an English key (renamed or removed?)`);
}

// the keys the code asks for
const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? (d.name === 'text' || d.name === 'places' ? [] : files(join(dir, d.name))) : d.name.endsWith('.js') ? [join(dir, d.name)] : []));
const code = [...files('src'), 'index.html'].map((f) => readFileSync(f, 'utf8')).join('\n');
const direct = new Set([
  ...[...code.matchAll(/\bt\(\s*'([\w.]+)'/g)].map((m) => m[1]),
  ...[...code.matchAll(/data-t(?:-html|-title|-label|-placeholder)?="([\w.]+)"/g)].map((m) => m[1]),
]);
for (const key of direct) if (!(key in en)) say(`the code asks for «${key}», which src/text/en.js lacks`);
// (and keys picked by a condition, t(open ? 'a' : 'b'), or made in the code: `wind.${…}`, `plan.note.${plan.key}`)
const quoted = new Set([...code.matchAll(/'([\w.]+)'/g)].map((m) => m[1]));
const DYNAMIC = ['wind.', 'plan.label.', 'plan.note.'];
for (const key of Object.keys(en)) if (!direct.has(key) && !quoted.has(key) && !DYNAMIC.some((p) => key.startsWith(p))) say(`«${key}» is never used`);

// the plans' notes
const plans = JSON.parse(readFileSync('public/plan/plans.json', 'utf8')).plans;
for (const p of plans) {
  const key = `plan.note.${p.key}`;
  if (!(key in en)) say(`the plan «${p.key}» has no note in src/text/en.js (and so none in German or Spanish)`);
  else if (en[key] !== p.note) say(`the plan «${p.key}»: its note in public/plan/plans.json differs from src/text/en.js — update the English and its translations`);
}
for (const key of Object.keys(en)) if (key.startsWith('plan.note.') && !plans.some((p) => `plan.note.${p.key}` === key)) say(`«${key}»: no such plan in public/plan/plans.json`);

const count = Object.keys(en).length;
if (problems.length) { console.log(problems.map((p) => `  ✗ ${p}`).join('\n')); console.log(`${problems.length} problem(s) in ${count} texts.`); process.exit(1); }
console.log(`✓ ${count} texts, each in English, German and Spanish.`);
