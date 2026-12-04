// Runs for every request under /for/: serves the static page as usual, keeps it out
// of search engines, and logs who opened a company page or its CV.
// Your own visits are skipped once this browser has the owner cookie: open
// /visits?key=... once, or any company page with ?me at the end.
import { isOwner, ownerCookie, visitOf, saveVisit, notify } from '../_visits.js';

export async function onRequest({ request, env, next, waitUntil }) {
  const url = new URL(request.url);
  const asset = await next();
  const res = new Response(asset.body, asset);
  res.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.headers.set('Referrer-Policy', 'same-origin');

  if (url.searchParams.has('me')) {
    res.headers.append('Set-Cookie', ownerCookie());
    return res;
  }

  // /for/<slug>/ (the page) or /for/<slug>/cv.pdf (a tailored CV).
  const m = url.pathname.match(/^\/for\/([a-z0-9-]+)\/(cv\.pdf)?$/);
  if (m && request.method === 'GET' && res.status === 200 && !isOwner(request)) {
    const v = visitOf(request, m[1], m[2] ? 'cv' : 'page');
    waitUntil(Promise.all([saveVisit(env, v), notify(env, v)]).catch((e) => console.error('visit log failed', e.message)));
  }
  return res;
}
