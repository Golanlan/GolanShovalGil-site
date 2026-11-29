// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// The only place the site's address is read. Set SITE_URL in Cloudflare Pages
// once a custom domain exists; canonical/OG URLs come from Astro.site.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://golanshovalgil-site.pages.dev',
  output: 'static',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
