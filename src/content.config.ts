import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One JSON file per company in src/content/companies/. The file name is the page's
// address: acme-k3x9q2.json becomes /for/acme-k3x9q2/. Keep the random tail so the
// page cannot be guessed (`npm run company -- "Acme"` makes one).
// Text fields accept the same **highlight** and [TODO …] markup as the rest of the site.
const companies = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/companies' }),
  schema: z.object({
    /** Company name, shown in the hero: "Hello, Acme." */
    company: z.string().min(1),
    /** The role you applied for, if any: "Senior iOS Engineer". */
    role: z.string().optional(),
    /** Two to four sentences: why you fit this company. */
    intro: z.string().min(1),
    /** Up to five short points that map you to the job ad. */
    fit: z.array(z.string()).max(5).default([]),
    /** Work cards to pin, by company name from src/data/work.ts ("Genesys"). */
    work: z.array(z.string()).max(3).default([]),
    /** Apps to pin, by slug from src/data/apps.ts ("havenwood"). */
    apps: z.array(z.string()).max(3).default([]),
  }),
});

export const collections = { companies };
