// Shared by the visit logger (for/_middleware.js) and the visits page (visits.js).
// Pages Functions do not treat files starting with "_" as routes, except _middleware.
//
// Storage: the Workers KV namespace bound as VISITS. Each visit is one key whose
// metadata holds the whole record, so a list call reads everything at once.
// No IP addresses are stored. Records expire after a year.

export const OWNER_COOKIE = 'gsg_owner';
const YEAR = 60 * 60 * 24 * 365;

// Link previews and crawlers: logged as "preview" (the link was pasted somewhere),
// never notified.
// Kept to bot names, so a person reading in the LinkedIn or Teams app still counts.
const BOT = /bot\b|bot\/|crawl|spider|preview|facebookexternalhit|whatsapp|googleimageproxy|ms-office|microsoft office|curl|wget|python|headless|lighthouse|embedly/i;

export function isOwner(request) {
  return /(?:^|;\s*)gsg_owner=1(?:;|$)/.test(request.headers.get('cookie') ?? '');
}

export function ownerCookie() {
  return `${OWNER_COOKIE}=1; Path=/; Max-Age=${YEAR}; Secure; HttpOnly; SameSite=Lax`;
}

function browserOf(ua) {
  const os = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android'
    : /Mac OS X/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : '';
  const br = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox'
    : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : '';
  return [br, os].filter(Boolean).join(' on ') || ua.slice(0, 60);
}

/** One visit record from a request. kind: "page", "cv" (tailored CV) or "maincv" (main CV). */
export function visitOf(request, slug, kind) {
  const ua = request.headers.get('user-agent') ?? '';
  const bot = !ua || BOT.test(ua);
  let ref = '';
  try {
    const r = request.headers.get('referer');
    if (r) ref = new URL(r).hostname;
  } catch {}
  const cf = request.cf ?? {};
  return {
    t: Date.now(),
    slug,
    kind: bot ? 'preview' : kind,
    who: bot ? ua.slice(0, 60) : browserOf(ua),
    place: [cf.city, cf.country].filter(Boolean).join(', '),
    ref,
  };
}

export async function saveVisit(env, v) {
  if (!env.VISITS) return;
  // Newest first: KV lists keys in ascending order.
  const key = `v:${String(1e13 - v.t).padStart(13, '0')}:${v.slug}:${Math.random().toString(36).slice(2, 8)}`;
  await env.VISITS.put(key, '', { metadata: v, expirationTtl: YEAR });
}

/** Optional push notification: set NOTIFY_URL to an ntfy.sh topic URL (or any URL that takes a text POST). */
export async function notify(env, v) {
  if (!env.NOTIFY_URL || v.kind === 'preview') return;
  const what = { page: 'opened its page', cv: 'downloaded its tailored CV', maincv: 'downloaded the main CV' }[v.kind];
  const body = `${v.slug === 'main site' ? 'Someone on the main site' : v.slug} ${what}${v.place ? ` from ${v.place}` : ''} (${v.who})`;
  await fetch(env.NOTIFY_URL, { method: 'POST', body, headers: { Title: 'Company page visit', Tags: 'eyes' } });
}

export async function listVisits(env, max = 2000) {
  const out = [];
  let cursor;
  do {
    const page = await env.VISITS.list({ prefix: 'v:', cursor, limit: 1000 });
    for (const k of page.keys) if (k.metadata) out.push(k.metadata);
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor && out.length < max);
  return out;
}
