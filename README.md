# Golan Shoval Gil: personal site

Lean portfolio: who I am, a few apps I built, and my CV.
Astro (static) + Tailwind v4, typed data in `src/data/`, hosted on Cloudflare Pages. No CMS.
The original brief is in [`golan-site-starter.md`](golan-site-starter.md).

## Run it

```sh
npm install          # Node 22
npm run dev          # http://localhost:4321
npm run check        # type-check (a missing app field fails here, not on the live site)
npm run build        # static output in dist/
```

Unknown facts are written as `[TODO …]`. They render highlighted on the page so nothing looks finished by accident. Search the repo for `[TODO` to find what is left.

## Edit the content

| What | Where |
| --- | --- |
| Name, headline, intro, email, GitHub, LinkedIn, about + skills | `src/data/site.ts` |
| Apps | `src/data/apps.ts` + screenshots in `src/assets/apps/<slug>/` |
| CV (page and PDF) | `src/data/cv.ts` |
| Colours, fonts, radii, shadows | `@theme` block in `src/styles/global.css` |

### Add an app

1. Put 2–4 phone screenshots in `src/assets/apps/<slug>/` (PNG/JPG, full-height portrait, same device size for all of them).
2. In `src/data/apps.ts`, import them and add an entry to `apps` (display order = array order). `alt` is required for each screenshot.
3. Leave `appStore`, `googlePlay`, `github` or `demoVideo` out (or empty) and that link is hidden.
4. `npm run check && npm run build`.

**Store badges:** download the official artwork (Apple's App Store marketing tools and Google Play's badge generator) and save it as `src/assets/badges/app-store.svg` and `src/assets/badges/google-play.svg` (`.png` works too). Until those files exist a plain labelled button is shown.

### Update the CV

Edit `src/data/cv.ts`. Both `/cv/` and the PDF come from it.
After merging to `main`, the **CV PDF** Action rebuilds `public/golan-shoval-gil-cv.pdf` and commits it. To regenerate locally: `npm run cv:pdf` (needs `npx playwright install chromium` once).

### Company pages (private)

A short landing page per company you apply to, at `/for/<name>-<random>/`: a "Hello, Acme." hero with why you fit, the 1–3 most relevant work and app cards, and a CV download (a tailored one if you add it). They are not linked from anywhere, carry `noindex` (meta tag and `X-Robots-Tag`), and there is no sitemap, so only people you send the link to find them.

1. `npm run company -- "Acme"` creates `src/content/companies/acme-<random>.json`. The file name is the address; keep the random tail (the build refuses a file without one).
2. Fill in `company`, `role` (or delete it), `intro`, up to five `fit` points, and pin `work` (by company: Genesys, Belong.life, Bank Hapoalim) and `apps` (by slug: sous, havenwood, plopi).
3. Optional tailored CV: save it as `public/for/acme-<random>/cv.pdf`. Without it the page offers the main CV.
4. `npm run check && npm run build`, push to `main`, and send `https://<site>/for/acme-<random>/`.

`src/content/companies/example-co-q7m4xd.json` is a sample to copy from; delete it when you have a real one.

**Visit log.** `functions/_middleware.js` (a Cloudflare Pages Function, run only on the paths in `public/_routes.json`) logs each time a company page is opened, its tailored CV is downloaded, or the main CV is downloaded (credited to the company page it was clicked on, or to "main site"): time, page, city and country, browser, and the site the visitor came from. No IP addresses; records expire after a year. Link previews (Slack, LinkedIn, WhatsApp, mail scanners) are logged as "previews", separately from people. See it at `/visits?key=<VISITS_KEY>`. Opening that page once marks the browser as yours, so your own checks are not logged; on another device, add `?me` to a company page once.

#### Setting up the visit log in Cloudflare (one time)

Everything is in the Cloudflare dashboard (https://dash.cloudflare.com), signed in to the account that owns the `golanshovalgil-site` Pages project. Nothing goes in the repo.

1. **Create the storage.** Left menu **Storage & databases → Workers KV → Create instance** (older dashboards: **Create a namespace**). Name it `golan-site-visits` and press **Create**.
2. **Bind it to the site.** Left menu **Workers & Pages** → `golanshovalgil-site` → **Settings → Bindings → Add → KV namespace**. Variable name `VISITS` (exactly), KV namespace `golan-site-visits`, **Save**. Do it for **Production**; also for **Preview** if you want PR previews to log (the environment switch is at the top of the Settings page).
3. **Make a key for the visits page.** On your Mac run `openssl rand -hex 24` and copy the result. Keep it somewhere safe (your password manager); it is the only way into `/visits`.
4. **Add it as a secret.** Same project → **Settings → Variables and Secrets → Add**. Type **Secret**, name `VISITS_KEY`, value: the key from step 3. **Save**.
5. **Optional phone notifications.** Install the ntfy app, subscribe to a long random topic (e.g. `golan-visits-` plus `openssl rand -hex 6`), then add another variable: type **Text**, name `NOTIFY_URL`, value `https://ntfy.sh/<that topic>`. Anyone who knows the topic can read it, so keep it random. Previews never notify.
6. **Redeploy.** Bindings and variables only apply to new deployments: **Deployments** tab → the latest production deployment → **⋯ → Retry deployment** (or push anything to `main`).
7. **Check it.** Open `https://golanshovalgil-site.pages.dev/visits?key=<your key>`. You should see "Company page visits". If it says "Visit logging is not set up", step 2 or 6 is missing; a 404 means the key does not match step 4 (or step 6 is missing). Opening this page marks the browser as yours, so open a company page in a private window to test a real visit, then reload `/visits`.

Without `VISITS` the pages work normally and nothing is logged; without `VISITS_KEY`, `/visits` is a 404.

To change the key later, edit `VISITS_KEY` in step 4 and redeploy (step 6). To wipe the log, delete and recreate the KV namespace (or its keys) in step 1.

Try it locally: `npm run build && npx wrangler@4 pages dev dist --kv VISITS --binding VISITS_KEY=test`, then open http://localhost:8788/visits?key=test.

## Check before shipping

```sh
npm run build && npm run shots          # add -- --dark for dark mode too
```

Full-page screenshots of every page at 360/375/768/1280 px land in `screenshots/` (git-ignored). The script exits non-zero and lists the offending elements if any page scrolls sideways.

## Deploy

Cloudflare Pages project `golanshovalgil-site` (https://golanshovalgil-site.pages.dev), Git integration:

- Framework preset **Astro**, build command `npm run build`, output `dist`.
- Environment variables: `NODE_VERSION=22`; later `SITE_URL=https://<your-domain>`.
- Every push to `main` deploys production; other branches get preview URLs.
- The **Build** Action runs `check` + `build` on every PR. A broken build on Cloudflare is silent (the old version keeps serving), so look at the deploy status after merging.
- Custom domain: Pages project → **Custom domains → Set up a domain**, then set `SITE_URL` and redeploy. Only `astro.config.mjs` reads the address.
- Moved a URL? Add a `301` line to `public/_redirects`.

## Layout

```
src/data/        site.ts, apps.ts, cv.ts      content
src/components/  AppCard, WorkCard, PhoneFrame, StoreBadges, Text (highlights [TODO])
src/layouts/     Layout.astro                 <html lang dir>, meta, canonical, skip link, header, footer
src/pages/       index.astro, cv.astro, 404.astro, for/[slug].astro (company pages)
src/content/     companies/*.json             one file per company page
functions/       Cloudflare Pages Functions: visit log for /for/* and the main CV, /visits
scripts/         cv-pdf.mjs, screenshots.mjs, serve.mjs, new-company.mjs
```

Use logical CSS properties (`ps-`, `ms-`, `start-`, `margin-inline`) so a Hebrew RTL version can be added later by flipping `dir` in `site.ts`.
