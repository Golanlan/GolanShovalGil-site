// Builds the site, serves dist/, and prints /cv/ to public/golan-shoval-gil-cv.pdf.
// The PDF comes from the same data as the /cv/ page, so the two never disagree.
//   npm run cv:pdf            (build + print)
//   npm run cv:pdf -- --no-build
import { execSync } from 'node:child_process';
import { serveDist, launchBrowser } from './serve.mjs';

const OUT = 'public/golan-shoval-gil-cv.pdf';

if (!process.argv.includes('--no-build')) {
  execSync('npm run build', { stdio: 'inherit' });
}

const server = await serveDist();
const browser = await launchBrowser();
try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await page.goto(`${server.url}/cv/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log(`Wrote ${OUT}`);
} finally {
  await browser.close();
  await server.close();
}
