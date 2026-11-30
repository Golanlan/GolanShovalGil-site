// Renders public/og.png (1200×630), the picture shown when the site is shared.
//   npm run og
// Text comes from src/data/site.ts so it stays in step with the page.
import { readFile } from 'node:fs/promises';
import { launchBrowser } from './serve.mjs';

const src = await readFile(new URL('../src/data/site.ts', import.meta.url), 'utf8');
const pick = (key) => src.match(new RegExp(`${key}:\\s*'([^']+)'`))[1].replace(/\*\*/g, '');
const name = pick('name');
const role = pick('role');
const headline = pick('headline');
const font = await readFile(
  new URL('../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2', import.meta.url),
);

const html = `<!doctype html><html><head><style>
@font-face { font-family: Manrope; src: url(data:font/woff2;base64,${font.toString('base64')}) format('woff2'); font-weight: 200 800; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; font-family: Manrope, sans-serif; color: #0d1117;
  background: radial-gradient(900px 500px at 85% 0%, #dfe6ff 0%, transparent 70%), #f5f6f8;
  display: flex; flex-direction: column; justify-content: space-between; padding: 72px 80px; }
.eyebrow { font-size: 26px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: #4b5563; }
h1 { font-size: 72px; line-height: 1.06; font-weight: 800; max-width: 22ch; letter-spacing: -0.01em; }
.bar { display: flex; align-items: center; gap: 18px; font-size: 26px; font-weight: 700; color: #1f4fff; }
.dot { width: 18px; height: 18px; border-radius: 50%; background: #1f4fff; }
</style></head><body>
<p class="eyebrow">${name} · ${role}</p>
<h1>${headline}</h1>
<p class="bar"><span class="dot"></span>iOS · Android · AI-assisted workflows</p>
</body></html>`;

const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og.png' });
await browser.close();
console.log('public/og.png');
