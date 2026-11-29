# Starter brief: Golan's personal site

Drop this file into a new, empty repo (as `BRIEF.md`) and give a fresh Claude Code session the prompt at the bottom.

It is based on a sibling portfolio site Golan already built and runs (Astro, Cloudflare Pages). The stack, file layout and lessons below come from that project. None of its content, branding or editor setup belongs here.

## Who and why

- **Golan Shoval Gil**, mobile developer.
- The site is a lean personal portfolio for job hunting and freelance leads: who I am, a few apps I built, and my CV.
- Golan is technical. He edits the site in code and ships by pushing to `main`. **No CMS.**

> Fill in before building (leave visible `[TODO]` placeholders where unknown, never invent facts):
> - One-line headline and 2–3 sentence intro
> - Platforms and main stack (e.g. iOS / Android / Flutter / React Native, Swift, Kotlin…)
> - 3–5 apps/projects: name, one-liner, my role, stack, year, App Store / Google Play / GitHub links, 2–4 phone screenshots each
> - CV: experience, education, skills, languages
> - Contact: email, GitHub, LinkedIn (no phone number on the site)
> - Domain (optional; launch on `*.pages.dev` first)

## Decisions

| Area | Decision |
| --- | --- |
| Framework | Astro (latest), static output, TypeScript strict, Tailwind v4 via `@tailwindcss/vite` |
| Scaffold | `npm create astro@latest` (minimal/empty). Don't fork a theme |
| Pages | **One page** (`/`) with sections, plus `/cv/` (printable) and a `404` |
| Content | Typed data files in code (`src/data/*.ts`). No content collections or CMS needed for this size |
| Images | App screenshots in `src/assets/apps/<app>/`, rendered with `astro:assets` `<Image>`/`<Picture>` (AVIF/WebP, sized, lazy) |
| Hosting | Cloudflare Pages, Git integration, auto-deploy on push to `main`, previews on branches |
| Domain | Not hard-coded. `site: process.env.SITE_URL ?? 'https://<project>.pages.dev'` in `astro.config.mjs` |
| Language | English. Use logical CSS properties (`ps-`, `ms-`, `inset-inline-*`, `margin-inline`) so a Hebrew RTL version can be added later without rework |
| Analytics | Cloudflare Web Analytics (cookie-free), optional |
| Contact | `mailto:` link, GitHub, LinkedIn, Download CV. No contact form |

## Page structure (`/`)

1. **Header**: name + small nav (Apps, CV, Contact). Sticky is optional.
2. **Hero**: who I am in one line, a short intro, primary links (GitHub, LinkedIn, Download CV). Optional round portrait.
3. **Apps** (3–5): one block per app, alternating sides on desktop, stacked on phones.
   - Phone-frame screenshots (2–4) in a horizontal scroll-snap strip on mobile.
   - Name, one-liner, my role, stack chips, year.
   - Store badges (official App Store / Google Play badge artwork, following each store's badge guidelines) and a GitHub link. Hide any link that is empty.
   - Optional: short demo video (click-to-load facade, see "Optional" below).
4. **About / skills**: short paragraph + grouped skills (languages, frameworks, tooling).
5. **Contact footer**: email as a large link, GitHub, LinkedIn, Download CV.

`/cv/`: the CV as HTML from `src/data/cv.ts`, with a print stylesheet, and a "Download PDF" button pointing to `/golan-shoval-gil-cv.pdf`.

## File layout

```
astro.config.mjs        # site from SITE_URL, tailwind vite plugin
package.json            # scripts below; Node 22
tsconfig.json           # extends astro/tsconfigs/strict
public/
  _redirects            # Cloudflare Pages redirects (from to 301) when URLs move
  favicon.svg
  golan-shoval-gil-cv.pdf   # generated, committed
src/
  data/
    site.ts             # name, headline, intro, email, links
    apps.ts             # typed array of apps (see model below)
    cv.ts               # summary, experience[], education[], skills[], languages[]
  assets/apps/<slug>/   # screenshots, imported by apps.ts
  components/
    AppCard.astro
    PhoneFrame.astro
    StoreBadges.astro
  layouts/Layout.astro  # <html lang dir>, meta/OG, canonical from Astro.site, skip link, header, footer
  pages/
    index.astro
    cv.astro
    404.astro
  styles/global.css     # @import "tailwindcss"; @theme tokens; base + component layers
scripts/
  cv-pdf.mjs            # build, serve dist/, print /cv/ to the PDF with Playwright
  screenshots.mjs       # full-page shots at 375/768/1280 + horizontal-overflow check
.github/workflows/
  build.yml             # npm ci && npm run build on every PR (catches broken builds before main)
  cv-pdf.yml            # regenerate + commit the PDF when src/data/cv.ts changes
```

### Data model (`src/data/apps.ts`)

```ts
import type { ImageMetadata } from 'astro';

export interface App {
  slug: string;
  name: string;
  tagline: string;          // one line
  role: string;             // "Solo developer", "Lead iOS engineer"…
  stack: string[];          // ["Swift", "SwiftUI", "Firebase"]
  year?: number;
  platforms: ('ios' | 'android' | 'web')[];
  appStore?: string;
  googlePlay?: string;
  github?: string;
  screenshots: { src: ImageMetadata; alt: string }[];  // alt is required
  demoVideo?: string;       // YouTube/Vimeo URL, optional
  description?: string;     // 2–4 sentences: problem, what I built, result
}

export const apps: App[] = [ /* 3–5 entries, in display order */ ];
```

Keep it typed so a missing field fails `astro check`, not the live site.

### Scripts

```json
"scripts": {
  "dev": "astro dev",
  "build": "astro build",
  "preview": "astro preview",
  "check": "astro check",
  "cv:pdf": "node scripts/cv-pdf.mjs",
  "shots": "node scripts/screenshots.mjs"
}
```

Dependencies: `astro`, `tailwindcss`, `@tailwindcss/vite`, `sharp`; dev: `@astrojs/check`, `typescript`, `playwright`. Self-host fonts with `@fontsource/*` packages.

## Design

Pick your own direction; don't reuse the sibling site's palette, fonts or illustrated style. Suggested approach:

- Use the `frontend-design` skill and generate 2–3 directions first, pick one, then build.
- Define every colour and font as a token in `@theme` in `global.css` (one place to retheme).
- Phone screenshots are the hero of the page: give them a consistent device frame, rounded corners, and a soft shadow; never crop the status bar inconsistently.
- Mobile first. Recruiters open links on phones. Tap targets ≥ 44 px, nav fits one line at 360 px, no horizontal scroll.
- Light/dark: follow `prefers-color-scheme` if the chosen direction supports it.

## Deploy (Cloudflare Pages)

1. Push the repo to GitHub.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
3. Framework preset Astro. Build command `npm run build`, output directory `dist`.
4. Environment variables: `NODE_VERSION=22`, and later `SITE_URL=https://<your-domain>`.
5. Every push to `main` deploys to production; other branches get preview URLs.
6. Custom domain (later): **Custom domains → Set up a domain**, then set `SITE_URL` and redeploy. Nothing else should hard-code the address.

## Lessons from the sibling site (carry these over)

- **A failed build is silent.** On the sibling site one data file was deleted, every deploy after that failed, and Cloudflare kept serving the old version, so later edits never went live and nobody noticed for a while. Here: run `npm run build` in a GitHub Action on every PR (`build.yml`), and glance at the Cloudflare deploy status after merging. Make optional data tolerant (empty arrays, optional fields) rather than crashing the build.
- **CV PDF from the same data as the CV page**, so the two never disagree. A GitHub Action builds the site, prints `/cv/` with Playwright to `public/…-cv.pdf` and commits it if it changed. The PDF is not in the trigger paths, so it can't loop. Don't rely on Cloudflare's build image having Chromium. Give the Action `permissions: contents: write`.
- **Screenshot check before every ship**: `scripts/screenshots.mjs` takes full-page shots at 375/768/1280 and logs any horizontal overflow. Phone layout bugs were the most common issue.
- **Don't hard-code the domain.** Only `astro.config.mjs` reads `SITE_URL`; canonical and OG URLs come from `Astro.site`.
- **Logical CSS properties** from day one keep a later RTL/Hebrew version cheap.
- **Renamed a URL? Add a 301** in `public/_redirects`.
- **Never invent facts.** Unknown details stay as visible `[TODO …]` placeholders until filled.
- **Accessibility basics**: every image has alt text, body contrast ≥ 4.5:1, keyboard-navigable, focus ring visible, a "Skip to content" link, video facades are real `<button>`s.

## Copy vs. don't copy

**Reuse (pattern, not content):**
- Astro + Tailwind v4 static setup, `astro.config.mjs` shape with `SITE_URL`
- `Layout.astro` structure (lang/dir, meta, canonical, skip link, header/footer)
- `@theme` token approach in `global.css`, `.wrap` container, pill buttons, print stylesheet with `.no-print`
- `scripts/cv-pdf.mjs`, `scripts/screenshots.mjs`, the CV PDF GitHub Action
- `.claude/launch.json` for the dev server, `.gitignore` (node_modules, dist, .astro, .env*, screenshots)

**Do NOT carry over:**
- Any of the sibling site's content: text, CV, projects, images, logos, PDF, email or links
- Its brand: palette, fonts, handwritten notes, illustrations, portrait styling
- Pages CMS (`.pages.yml`) and all the CMS-tolerance code (empty-string/null preprocessors, `check:cms`)
- Content collections for this size of site (plain typed TS data is simpler)
- The video logic (Drive/R2/Vimeo detection, poster fetching) and the company-logo measuring with `sharp`
- Multi-page work/project/illustration/workflow pages and category filters
- The section on/off switches

## Optional, only if needed

- **Demo videos**: a click-to-load YouTube/Vimeo facade (poster image + play button that swaps in the iframe) so the page stays fast.
- **Per-app pages** (`/apps/[slug]/`) if one app needs a longer case study; generate them from `apps.ts` with `getStaticPaths`.
- **Hebrew**: Astro i18n with `en` default and `he` under `src/pages/he/`, `dir="rtl"` from the layout.

## Skills to install first

- `frontend-design` (Anthropic): `/plugin marketplace add anthropics/skills`, then install `frontend-design`.
- `web-design-guidelines` (Vercel Labs): `npx -y skills add vercel-labs/agent-skills --skill web-design-guidelines --agent claude-code`, run as a review pass before launch.
- A Playwright / `webapp-testing` skill for screenshot checks.

Read each third-party skill repo before installing.

## Definition of done

- Lighthouse (mobile) ≥ 90 for performance and accessibility.
- No layout breaks or horizontal scroll at 360, 375, 768, 1280 px; screenshots checked.
- All screenshots served via `astro:assets` with alt text; store/GitHub links hidden when empty.
- `/cv/` prints cleanly; the PDF downloads and matches the page.
- `build.yml` runs on PRs; Cloudflare Pages deploys `main` to `*.pages.dev`.
- `README.md` explains: how to add an app, how to update the CV, how deploy works.

## First prompt to paste

> Read BRIEF.md. Install the skills it lists. Ask me for the content in "Fill in before building" in one message, and use `[TODO]` placeholders for anything I don't give you. Scaffold a minimal Astro + Tailwind v4 site with the file layout in the brief: a single home page (hero, 3–5 apps with phone screenshots and store/GitHub links, about/skills, contact) and a printable /cv page with a generated PDF. Use the frontend-design skill to propose 2–3 design directions before building, and build the one I pick. Work in small commits. When it runs locally, take screenshots at 375, 768 and 1280 px and fix what you see. Add the PR build check and the CV PDF Action. Ask me before connecting Cloudflare Pages.
