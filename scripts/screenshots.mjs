// Full-page screenshots of every page at phone/tablet/desktop widths, plus a
// horizontal-overflow check (phone layout bugs were the most common issue).
//   npm run build && npm run shots
// Output: screenshots/<page>-<width>.png (git-ignored). Exits 1 on overflow.
import { mkdir, readdir } from 'node:fs/promises';
import { serveDist, launchBrowser } from './serve.mjs';

const widths = [360, 375, 768, 1280];
const pages = [
  ['home', '/'],
  ['cv', '/cv/'],
  ['404', '/404.html'],
  // Private company pages (src/content/companies/).
  ...(await readdir('dist/for').catch(() => [])).map((slug) => [`for-${slug}`, `/for/${slug}/`]),
];
const schemes = process.argv.includes('--dark') ? ['light', 'dark'] : ['light'];

await mkdir('screenshots', { recursive: true });
const server = await serveDist();
const browser = await launchBrowser();
let problems = 0;

try {
  for (const scheme of schemes) {
    for (const width of widths) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
      const page = await ctx.newPage();
      for (const [name, path] of pages) {
        await page.goto(server.url + path, { waitUntil: 'networkidle' });
        // Trigger lazy images before the full-page shot.
        await page.evaluate(async () => {
          for (const img of document.querySelectorAll('img[loading="lazy"]')) img.loading = 'eager';
          for (let y = 0; y < document.body.scrollHeight; y += 600) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 30));
          }
          window.scrollTo(0, 0);
          await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
          await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
        });
        const overflow = await page.evaluate(() => {
          const docW = document.documentElement.clientWidth;
          const out = [];
          for (const el of document.querySelectorAll('body *')) {
            if (el.closest('.shot-strip') && !el.classList.contains('shot-strip')) continue; // scrolls on purpose
            const r = el.getBoundingClientRect();
            if (r.width && (r.right > docW + 1 || r.left < -1)) {
              out.push(`${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${[...el.classList].slice(0, 3).join('.')} (${Math.round(r.left)}→${Math.round(r.right)})`);
            }
          }
          return { scrollW: document.documentElement.scrollWidth, docW, offenders: out.slice(0, 8) };
        });
        const suffix = scheme === 'dark' ? '-dark' : '';
        await page.screenshot({ path: `screenshots/${name}-${width}${suffix}.png`, fullPage: true });
        if (overflow.scrollW > overflow.docW) {
          problems++;
          console.log(`✗ ${name} @${width}${suffix}: page scrolls sideways (${overflow.scrollW} > ${overflow.docW})`);
          overflow.offenders.forEach((o) => console.log(`    ${o}`));
        } else {
          console.log(`✓ ${name} @${width}${suffix}`);
        }
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  await server.close();
}

process.exit(problems ? 1 : 0);
