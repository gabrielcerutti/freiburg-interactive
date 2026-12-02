// While the page starts: the line in the middle (#status) says what it is doing, with a bar under it — the map's files
// as they arrive, the ground, the landmarks, then the buildings in sight — and the controls wait. They are marked
// `inert` in index.html and hidden (body.loading, src/style.css): before the city is there, a year or a search has
// nothing to work on, and over the plan of 1838 they only covered it. The labels stay hidden too until the city stands.

export function createLoading(el) {
  el.innerHTML = '<span class="what"></span><span class="bar"><i></i></span>';
  const what = el.querySelector('.what'), bar = el.querySelector('.bar'), fill = bar.firstElementChild;
  return {
    /** what is being done, and how far along (0–1; none: a piece of bar goes to and fro — src/style.css — as the page may be too busy to say more) */
    say(text, fraction) {
      if (el.classList.contains('failed')) return; // (a failure, once said, stays: index.html)
      what.textContent = text; bar.classList.toggle('busy', fraction == null);
      fill.style.width = fraction == null ? '' : `${(Math.min(1, Math.max(0, fraction)) * 100).toFixed(1)}%`;
    },
    /** everything is there: the line goes, the controls wake, the labels fade in */
    done() {
      el.hidden = true; document.body.classList.remove('loading');
      for (const c of document.querySelectorAll('[data-wait]')) c.inert = false;
    },
  };
}

/** a file's bytes, read as they arrive: onBytes(n) after each piece (n: bytes of the file itself, after any compression is undone) */
export async function readCounted(response, onBytes) {
  if (!response.ok) throw new Error(`${response.url}: HTTP ${response.status}`);
  const reader = response.body.getReader(), pieces = [];
  let n = 0;
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    pieces.push(value); n += value.length; onBytes(value.length);
  }
  const out = new Uint8Array(n); let at = 0;
  for (const p of pieces) { out.set(p, at); at += p.length; }
  return out.buffer;
}

/**
 * A tile of the city as it was written: compressed (tools/tiles.mjs gzips each one — a server will not compress a
 * file it does not know the kind of). Read back with the browser's own gzip; if a server already undid it on the
 * way (some do, for a name ending in .gz), the bytes are taken as they are.
 */
export async function gunzipped(buffer) {
  const b = new Uint8Array(buffer, 0, Math.min(2, buffer.byteLength));
  if (b[0] !== 0x1f || b[1] !== 0x8b) return buffer;
  return new Response(new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
