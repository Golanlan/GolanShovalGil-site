import type { ImageMetadata } from 'astro';

import sous1 from '../assets/apps/sous/1.png';
import sous2 from '../assets/apps/sous/2.png';
import sous3 from '../assets/apps/sous/3.png';
import havenwoodGlade from '../assets/apps/havenwood/glade.jpg';
import havenwoodSunset from '../assets/apps/havenwood/sunset.jpg';
import plopiHome from '../assets/apps/plopi/home.png';

export type Platform = 'ios' | 'android' | 'web';

export interface App {
  slug: string;
  name: string;
  tagline: string; // one line
  role: string; // "Solo developer", "Lead iOS engineer"…
  stack: string[]; // ["Swift", "SwiftUI", "Firebase"]
  builtWith?: string[]; // AI tools used to build it, e.g. ["Claude Code"]
  year?: number;
  platforms: Platform[];
  /** How screenshots are framed: phone (portrait, default), browser or tablet (landscape, first screenshot only). */
  media?: 'phone' | 'browser' | 'tablet';
  appStore?: string;
  googlePlay?: string;
  github?: string;
  url?: string; // public web link, if any
  screenshots: { src: ImageMetadata; alt: string }[]; // alt is required
  demoVideo?: string; // YouTube/Vimeo URL, optional
  /** Highlight this app with the animated accent border around its screenshot. */
  featured?: boolean;
  description?: string; // 2–4 sentences: problem, what I built, result
}

// In display order. Empty/missing links are hidden on the page.
export const apps: App[] = [
  {
    slug: 'sous',
    name: 'Sous',
    tagline: 'A recipe app for home cooks: import any recipe, then cook it step by step.',
    role: 'Solo developer',
    stack: ['Swift', 'SwiftUI', 'SwiftData', 'Firebase', 'Sentry'],
    builtWith: ['Cursor', 'Kiro'],
    platforms: ['ios'],
    screenshots: [
      { src: sous1, alt: '[TODO] Sous, screenshot 1' },
      { src: sous2, alt: '[TODO] Sous, screenshot 2' },
      { src: sous3, alt: '[TODO] Sous, screenshot 3' },
    ],
    description:
      'Imports recipes from websites, shared text and photos (OCR) into a structured model: ingredient sections, steps linked to the ingredients they use, timings and nutrition. A guided cooking mode, search and filters, and a share extension. Recipe parsing is backed by my own scraping service with an LLM fallback for sites that resist structured parsing.',
  },
  {
    slug: 'havenwood',
    name: 'Havenwood',
    tagline: 'A cozy 3D exploration game in the browser: befriend forest animals and bring them home.',
    role: 'Solo developer, art by my wife',
    stack: ['JavaScript', 'Three.js', 'WebGL', 'Cloudflare Workers', 'Playwright'],
    builtWith: ['Claude Code'],
    platforms: ['web'],
    media: 'browser',
    featured: true,
    screenshots: [
      { src: havenwoodGlade, alt: 'Havenwood: the player in a red gnome hat on a flowery forest path under storybook trees' },
      { src: havenwoodSunset, alt: 'Havenwood: a sunset glade with purple and green trees, fireflies and floating bubbles' },
    ],
    description:
      'Built almost entirely with Claude Code as a no-build Three.js game: instanced grass, shader-driven creature motion, seeded procedural forests, save migrations and touch controls. Playtesters press N in game to send a note with a screenshot; a Cloudflare Worker turns it into a GitHub issue, or a comment on the PR whose preview they are playing. 3D models uploaded by the artist are checked automatically in CI.',
  },
  {
    slug: 'plopi',
    name: 'Plopi',
    tagline: 'A Hebrew reward game for iPad and iPhone, made for my son.',
    role: 'Solo developer',
    stack: ['JavaScript', 'GSAP', 'Web Audio', 'Service Worker', 'Cloudflare Workers', 'D1'],
    builtWith: ['Claude Code'],
    platforms: ['web'],
    media: 'tablet',
    screenshots: [
      {
        src: plopiHome,
        alt: 'Plopi on an iPad in landscape: a big red monster with a crown in a cosy room, a row of small collected creatures, and a tray of golden reward buttons in Hebrew',
      },
    ],
    description:
      'A single-file game that works offline from the home screen, with a parent mode and family sync across phones through a small Cloudflare Worker and D1 database. Every spoken line is recorded ahead of time by the Hebrew text-to-speech service I run on my home server.',
  },
];
