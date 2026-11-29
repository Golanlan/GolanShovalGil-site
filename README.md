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
src/components/  AppCard, PhoneFrame, StoreBadges, Text (highlights [TODO])
src/layouts/     Layout.astro                 <html lang dir>, meta, canonical, skip link, header, footer
src/pages/       index.astro, cv.astro, 404.astro
scripts/         cv-pdf.mjs, screenshots.mjs, serve.mjs
```

Use logical CSS properties (`ps-`, `ms-`, `start-`, `margin-inline`) so a Hebrew RTL version can be added later by flipping `dir` in `site.ts`.
