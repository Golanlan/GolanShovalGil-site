// Runs only for the paths in public/_routes.json (company pages, /visits and the
// main CV); everything else is served as plain static files.
// - /for/*: keeps company pages out of search engines and logs who opened a page
//   or downloaded its tailored CV.
// - /golan-shoval-gil-cv.pdf: logs main CV downloads, credited to the company page
//   they came from (by referrer), or to "main site".
// Your own visits are skipped once this browser has the owner cookie: open
// /visits?key=... once, or any company page with ?me at the end.
import { isOwner, ownerCookie, visitOf, saveVisit, notify } from './_visits.js';

const MAIN_CV = '/golan-shoval-gil-cv.pdf';

export async function onRequest({ request, env, next, waitUntil }) {
  const url = new URL(request.url);
  const asset = await next();
  if (!url.pathname.startsWith('/for/') && url.pathname !== MAIN_CV) return asset;

  const res = new Response(asset.body, asset);
  if (url.pathname.startsWith('/for/')) {
    res.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    // Same-origin links keep the full path, so a main-CV download knows its page.
    res.headers.set('Referrer-Policy', 'same-origin');
    if (url.searchParams.has('me')) {
      res.headers.append('Set-Cookie', ownerCookie());
      return res;
    }
  }
  if (request.method !== 'GET' || res.status !== 200 || isOwner(request)) return res;

  let v = null;
  const m = url.pathname.match(/^\/for\/([a-z0-9-]+)\/(cv\.pdf)?$/);
  if (m) {
    v = visitOf(request, m[1], m[2] ? 'cv' : 'page');
  } else if (url.pathname === MAIN_CV) {
    let from = '';
    try {
      const ref = new URL(request.headers.get('referer') ?? '');
      if (ref.host === url.host) from = ref.pathname.match(/^\/for\/([a-z0-9-]+)\//)?.[1] ?? '';
    } catch {}
    v = visitOf(request, from || 'main site', 'maincv');
  }
  if (v) waitUntil(Promise.all([saveVisit(env, v), notify(env, v)]).catch((e) => console.error('visit log failed', e.message)));
  return res;
}
