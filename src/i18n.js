// The viewer's languages: English (the source of every text), German and Spanish. Which one is shown is decided once,
// before anything else, by the small script at the top of index.html — the address (?lang=de), else the visitor's
// last choice (localStorage «lang»), else the browser's languages, else English — and written into <html lang>.
// This module reads it from there. Picking another language (the «?» panel) reloads the page with ?lang=: every part
// of the page writes its words once, so a reload is the one way all of them change together.
// The words themselves are in src/text/<lang>.js; `node tools/check-text.mjs` checks them. CONTRIBUTING.md «Languages».
import en from './text/en.js';
import de from './text/de.js';
import es from './text/es.js';
import { fingerprint, cardSource } from './text/fingerprint.js';

/** each language under its own name, as the choice shows it */
export const LANGUAGES = { en: 'English', de: 'Deutsch', es: 'Español' };
const TEXTS = { en, de, es };

export const LANG = TEXTS[globalThis.document?.documentElement.lang] ? document.documentElement.lang : 'en';

/** the text of `key` in the language shown (English if the translation lacks it), each {name} filled from `vars` */
export function t(key, vars = {}) {
  const text = TEXTS[LANG][key] ?? en[key];
  if (text == null) { console.warn(`no text for «${key}»`); return key; }
  return text.replace(/\{(\w+)\}/g, (all, name) => (name in vars ? String(vars[name]) : all));
}
/** whether `key` has a text (for the texts that may be missing: a plan added later) */
export const has = (key) => key in en;

/** a number as the language writes it (6,900 · 6.900 · 6900) */
export const num = (v, digits = 0) => v.toLocaleString(LANG, { minimumFractionDigits: digits, maximumFractionDigits: digits });
/** the first letter in capitals: for a filled-in piece that opens a sentence */
export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * The words written in index.html, in the language shown: an element's text (data-t), its HTML (data-t-html, for the
 * texts with links or bold keys), and its title, aria-label and placeholder (data-t-title, data-t-label,
 * data-t-placeholder). The English in the file itself is what shows before this runs, and if it never does.
 */
export function translatePage(root = document) {
  document.title = t('page.title');
  for (const el of root.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  for (const el of root.querySelectorAll('[data-t-html]')) el.innerHTML = t(el.dataset.tHtml);
  for (const [data, attr] of [['tTitle', 'title'], ['tLabel', 'aria-label'], ['tPlaceholder', 'placeholder']]) {
    const sel = `[data-${data.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}]`;
    for (const el of root.querySelectorAll(sel)) el.setAttribute(attr, t(el.dataset[data]));
  }
}

/** the choice of language: the button shows the one in use (EN, DE, ES) and opens the list, each named in itself */
export function languageChoice(button, el) {
  button.textContent = LANG.toUpperCase();
  el.innerHTML = Object.entries(LANGUAGES).map(([k, name]) => `<button type="button" lang="${k}" data-lang="${k}" aria-pressed="${k === LANG}">${name}</button>`).join('');
  const show = (on) => { el.hidden = !on; button.setAttribute('aria-expanded', String(on)); };
  button.addEventListener('click', () => show(el.hidden));
  addEventListener('pointerdown', (ev) => { if (!el.hidden && !el.contains(ev.target) && ev.target !== button) show(false); });
  addEventListener('keydown', (ev) => { if (ev.key === 'Escape') show(false); });
  el.addEventListener('click', (ev) => {
    const k = ev.target.closest('button[data-lang]')?.dataset.lang;
    if (!k || k === LANG) return;
    try { localStorage.setItem('lang', k); } catch { /* no storage: the address still says it */ }
    const url = new URL(location.href); url.searchParams.set('lang', k);
    location.assign(url);
  });
}

// ------------------------------------------------------------------------------------------- the landmarks' texts
// A landmark's name, subtitle, years, card and assumptions, and its photos' captions, in src/text/<lang>-places.js
// (only the language shown is loaded). A translation is used only while it matches the English it was made from
// (src/text/fingerprint.js); otherwise that place shows its English, and the console says so.
const PLACE_TEXTS = { de: () => import('./text/de-places.js'), es: () => import('./text/es-places.js') };
let placeTexts = {};

/** puts the landmarks' translated words in place of the English, in each PLACE itself, before anything shows them */
export async function translatePlaces(places) {
  if (!PLACE_TEXTS[LANG]) return;
  placeTexts = (await PLACE_TEXTS[LANG]()).default;
  for (const { PLACE: P } of places) {
    const tr = placeTexts[P.key];
    if (!tr) { console.warn(`${P.key}: no ${LANG} translation of its card`); continue; }
    if (tr.from !== fingerprint(cardSource(P))) { console.warn(`${P.key}: the ${LANG} card is older than the English one, which is shown instead`); continue; }
    P.name = tr.name;
    P.localName = tr.localName;
    P.card = { title: tr.name, years: tr.years, text: tr.text };
    P.assumptions = tr.assumptions;
  }
}

/** a place's photos (public/photos/photos.json) with their captions in the language shown, if translated from these */
export function translateCaptions(key, photos) {
  const tr = placeTexts[key];
  if (!tr?.captions || !photos.length) return photos;
  if (tr.captionsFrom !== fingerprint(photos.map((p) => p.caption))) { console.warn(`${key}: the ${LANG} captions are older than the English ones, which are shown instead`); return photos; }
  return photos.map((p, i) => ({ ...p, caption: tr.captions[i] }));
}
