// Starts a private page for one company.
//   npm run company -- "Acme Corp"
// Creates src/content/companies/acme-corp-<random>.json (the file name is the page's
// address) and public/for/acme-corp-<random>/ for an optional tailored cv.pdf.
import { randomBytes } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const name = process.argv.slice(2).join(' ').trim();
if (!name) {
  console.error('Usage: npm run company -- "Company name"');
  process.exit(1);
}
const base = name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'company';
// 8 characters from a 32-letter alphabet: about a trillion possible addresses per name.
const abc = 'abcdefghjkmnpqrstuvwxyz23456789';
const tail = [...randomBytes(8)].map((b) => abc[b % abc.length]).join('');
const slug = `${base}-${tail}`;
const file = `src/content/companies/${slug}.json`;
if (existsSync(file)) throw new Error(`${file} already exists`);

const data = {
  company: name,
  role: '[TODO role you applied for, or delete this line]',
  intro: '[TODO two to four sentences: why I fit ' + name + ']',
  fit: ['[TODO a point from the job ad, and how I match it]'],
  work: ['Genesys'],
  apps: [],
};
await writeFile(file, JSON.stringify(data, null, 2) + '\n');
await mkdir(`public/for/${slug}`, { recursive: true });
console.log(`Created ${file}
Tailored CV (optional): public/for/${slug}/cv.pdf
Pin apps by slug: sous, havenwood, plopi. Pin work by company: Genesys, Belong.life, Bank Hapoalim.
After pushing to main, send: /for/${slug}/`);
