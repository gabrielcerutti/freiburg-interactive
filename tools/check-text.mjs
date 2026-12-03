// Checks the viewer's own words in its three languages (src/text/en.js, de.js, es.js; src/i18n.js uses them):
//   node tools/check-text.mjs
//   node tools/check-text.mjs --stamp de [key …]   # after bringing a translation up to date with its English
// - every English key is translated, and no translation has a key English lacks;
// - a translation keeps the English text's {names} and its HTML tags (the same tags, the same links, in order);
// - every key the code asks for (t('…'), data-t…="…" in index.html) exists, and every English key is used;
// - the plans' English notes are the ones public/plan/plans.json carries (tools/plan.mjs writes them): if a note was
//   changed there, its translations are out of date.
// - every landmark has its name, years, card, assumptions and captions in German and Spanish (src/text/<lang>-places.js),
//   as many paragraphs, assumptions and captions as the English, made from the English as it is now (its fingerprint,
//   src/text/fingerprint.js: a translation whose English has changed since is out of date — the viewer shows the
//   English instead until it is brought up to date and stamped again with --stamp);
// - the captions in public/photos/photos.json are those of src/places/photos.js (else: npm run photos).
// Exits with 1 if anything is wrong. CONTRIBUTING.md «Languages».
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import en from '../src/text/en.js';
import de from '../src/text/de.js';
import es from '../src/text/es.js';
import { PLACES } from '../src/places/index.js';
import { PHOTOS } from '../src/places/photos.js';
import { fingerprint, cardSource } from '../src/text/fingerprint.js';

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

// the landmarks
const shown = JSON.parse(readFileSync('public/photos/photos.json', 'utf8'));
const captionsOf = (key) => (shown[key] ?? []).map((p) => p.caption);
for (const [key, list] of Object.entries(PHOTOS)) {
  if (JSON.stringify(list.map((p) => p.caption)) !== JSON.stringify(captionsOf(key))) say(`${key}: the captions in public/photos/photos.json are not those of src/places/photos.js — run npm run photos`);
}
const prints = (P) => ({ from: fingerprint(cardSource(P)), captionsFrom: captionsOf(P.key).length ? fingerprint(captionsOf(P.key)) : '' });

// --stamp <lang> [key …]: the translations named (all, if none is) are now made from the English as it is
if (process.argv[2] === '--stamp') {
  const [lang, ...keys] = process.argv.slice(3), file = `src/text/${lang}-places.js`;
  let s = readFileSync(file, 'utf8'), n = 0;
  for (const { PLACE: P } of PLACES) {
    if (keys.length && !keys.includes(P.key)) continue;
    const { from, captionsFrom } = prints(P);
    const re = new RegExp(`(\n  '${P.key}': \{\r?\n    from: ')[0-9a-f]*(', captionsFrom: ')[0-9a-f]*(')`);
    if (!re.test(s)) { console.log(`  ${P.key}: not in ${file}`); continue; }
    s = s.replace(re, `$1${from}$2${captionsFrom}$3`); n++;
  }
  writeFileSync(file, s);
  console.log(`stamped ${n} in ${file}`);
  process.exit(0);
}

for (const lang of ['de', 'es']) {
  const texts = (await import(`../src/text/${lang}-places.js`)).default;
  for (const { PLACE: P } of PLACES) {
    const tr = texts[P.key], at = `${lang}: ${P.key}:`;
    if (!tr) { say(`${at} not translated`); continue; }
    for (const f of ['name', 'years']) if (typeof tr[f] !== 'string' || !tr[f].trim()) say(`${at} no ${f}`);
    if (typeof tr.localName !== 'string') say(`${at} no localName (an empty one: none shown)`);
    if (tr.text?.length !== P.card.text.length) say(`${at} ${tr.text?.length ?? 0} paragraphs, English ${P.card.text.length}`);
    if (tr.assumptions?.length !== P.assumptions.length) say(`${at} ${tr.assumptions?.length ?? 0} assumptions, English ${P.assumptions.length}`);
    if ((tr.captions?.length ?? 0) !== captionsOf(P.key).length) say(`${at} ${tr.captions?.length ?? 0} captions, English ${captionsOf(P.key).length}`);
    for (const x of [tr.name, tr.localName, tr.years, ...(tr.text ?? []), ...(tr.assumptions ?? []), ...(tr.captions ?? [])]) if (typeof x === 'string' && /<|>/.test(x)) say(`${at} has < or > (no HTML in a card)`);
    const now = prints(P);
    if (tr.from !== now.from) say(`${at} ${tr.from ? 'the English card has changed since it was translated' : 'never stamped'} (bring it up to date, then: node tools/check-text.mjs --stamp ${lang} ${P.key})`);
    if (tr.captionsFrom !== now.captionsFrom) say(`${at} ${tr.captionsFrom ? 'the English captions have changed since they were translated' : 'captions never stamped'} (then: --stamp ${lang} ${P.key})`);
  }
  for (const key of Object.keys(texts)) if (!PLACES.some((p) => p.PLACE.key === key)) say(`${lang}: «${key}» is not a landmark`);
}

const count = Object.keys(en).length;
if (problems.length) { console.log(problems.map((p) => `  ✗ ${p}`).join('\n')); console.log(`${problems.length} problem(s) in ${count} texts.`); process.exit(1); }
console.log(`✓ ${count} texts and ${PLACES.length} landmarks, each in English, German and Spanish.`);
