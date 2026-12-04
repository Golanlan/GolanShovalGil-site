// /visits?key=<VISITS_KEY>: who opened which company page, newest first.
// Without the right key (or with no VISITS_KEY set) it is a plain 404.
// Opening it also marks this browser as yours, so your own visits are not logged.
import { listVisits, ownerCookie } from './_visits.js';

const notFound = () => new Response('Not found', { status: 404 });

function same(a, b) {
  const x = new TextEncoder().encode(a);
  const y = new TextEncoder().encode(b);
  if (x.length !== y.length) return false;
  let d = 0;
  for (let i = 0; i < x.length; i++) d |= x[i] ^ y[i];
  return d === 0;
}

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const key = url.searchParams.get('key') ?? '';
  if (!env.VISITS_KEY || !same(key, env.VISITS_KEY)) return notFound();

  const headers = {
    'Cache-Control': 'no-store',
    'X-Robots-Tag': 'noindex, nofollow',
    'Referrer-Policy': 'no-referrer',
    'Set-Cookie': ownerCookie(),
  };
  if (!env.VISITS) {
    return new Response('Visit logging is not set up: bind a KV namespace as VISITS in the Pages project (see README).', {
      headers: { ...headers, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  const visits = await listVisits(env);
  if (url.searchParams.get('format') === 'json') {
    return Response.json(visits, { headers });
  }

  const tz = url.searchParams.get('tz') || 'Asia/Jerusalem';
  const when = (t) =>
    new Date(t).toLocaleString('en-GB', { timeZone: tz, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

  // One summary row per company: first and last real visit, page views, CV downloads.
  const by = new Map();
  for (const v of visits) {
    const s = by.get(v.slug) ?? { slug: v.slug, page: 0, cv: 0, maincv: 0, preview: 0, first: Infinity, last: 0 };
    s[v.kind] = (s[v.kind] ?? 0) + 1;
    if (v.kind !== 'preview') {
      s.first = Math.min(s.first, v.t);
      s.last = Math.max(s.last, v.t);
    }
    by.set(v.slug, s);
  }
  // Company pages first (most recent on top), the main site last.
  const summary = [...by.values()].sort((a, b) => (a.slug === 'main site') - (b.slug === 'main site') || b.last - a.last);
  const pageCell = (slug) => (slug === 'main site' ? 'Main site (not from a company page)' : `<a href="/for/${esc(slug)}/">${esc(slug)}</a>`);
  const WHAT = { page: 'Opened page', cv: 'Downloaded tailored CV', maincv: 'Downloaded main CV', preview: 'Link preview' };

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Company page visits</title>
<style>
  body{font:15px/1.45 system-ui,sans-serif;margin:0;padding:24px;color:#11141a;background:#f5f6f8}
  h1{font-size:22px;margin:0 0 4px} h2{font-size:17px;margin:28px 0 8px} p{color:#5a6170;margin:0}
  .scroll{overflow-x:auto;background:#fff;border:1px solid #e2e5ea;border-radius:12px}
  table{border-collapse:collapse;width:100%;min-width:560px} th,td{padding:8px 12px;text-align:left;border-bottom:1px solid #eef0f3;white-space:nowrap}
  th{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#5a6170} tr:last-child td{border-bottom:0}
  .preview td{color:#9aa1ad} .cv,.maincv{font-weight:600}
  @media (prefers-color-scheme:dark){body{background:#0b0d12;color:#e8eaee}.scroll{background:#151821;border-color:#262b36}td,th{border-color:#20242e}p,th{color:#9aa1ad}}
</style></head><body>
<h1>Company page visits</h1>
<p>${visits.length} logged. Grey rows are link previews (the link was pasted into email or chat), not people. Your own visits are not logged in this browser.</p>
<h2>By company</h2>
<div class="scroll"><table><tr><th>Page</th><th>Last opened</th><th>First opened</th><th>Page views</th><th>Tailored CV</th><th>Main CV</th><th>Previews</th></tr>
${summary.map((s) => `<tr><td>${pageCell(s.slug)}</td><td>${s.last ? when(s.last) : 'not yet'}</td><td>${s.last ? when(s.first) : ''}</td><td>${s.page}</td><td>${s.cv}</td><td>${s.maincv}</td><td>${s.preview}</td></tr>`).join('') || '<tr><td colspan="7">No visits yet.</td></tr>'}
</table></div>
<h2>Every visit</h2>
<div class="scroll"><table><tr><th>When (${esc(tz)})</th><th>Page</th><th>What</th><th>Where</th><th>Browser</th><th>Came from</th></tr>
${visits.map((v) => `<tr class="${v.kind}"><td>${when(v.t)}</td><td>${esc(v.slug)}</td><td>${WHAT[v.kind] ?? v.kind}</td><td>${esc(v.place)}</td><td>${esc(v.who)}</td><td>${esc(v.ref)}</td></tr>`).join('')}
</table></div>
</body></html>`;
  return new Response(html, { headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' } });
}
