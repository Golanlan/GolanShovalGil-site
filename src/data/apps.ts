import type { ImageMetadata } from 'astro';

import sous1 from '../assets/apps/sous/1.png';
import sous2 from '../assets/apps/sous/2.png';
import sous3 from '../assets/apps/sous/3.png';
import havenwoodGlade from '../assets/apps/havenwood/glade.jpg';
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
  /** A short muted clip shown in the first frame instead of the first screenshot (files in public/demos/). */
  clip?: { src: string; poster: string; label: string };
  /** Highlight this app with the animated accent border around its screenshot. */
  featured?: boolean;
  description?: string; // 2–4 sentences: problem, what I built, result
  /** Where it stands, shown as a small label: "In development", "Private playtest"… */
  status?: string;
}

// In display order. Empty/missing links are hidden on the page.
export const apps: App[] = [
  {
    slug: 'sous',
    status: 'In development',
    name: 'Sous',
    tagline: 'A recipe app for home cooks: import any recipe, then cook it step by step.',
    role: 'Solo developer',
    stack: ['Swift', 'SwiftUI', 'SwiftData', 'Firebase', 'Sentry'],
    builtWith: ['Cursor', 'Kiro'],
    platforms: ['ios'],
    clip: {
      src: '/demos/sous.mp4',
      poster: '/demos/sous.jpg',
      label: 'Sous demo: the recipe grid, a chickpea curry recipe, then cooking mode with a 5-minute timer counting down',
    },
    screenshots: [
      { src: sous1, alt: 'Sous home screen: a Favorites row and a grid of recipe cards with food photos, under a search bar' },
      { src: sous2, alt: 'Sous recipe page for Classic Roasted Chicken: hero photo, prep, cook and total time, servings, and ingredients with an Add to Shopping List button' },
      { src: sous3, alt: 'Sous cooking mode on step 8 of 10, with the roasting time highlighted in the text and a running 75-minute timer' },
    ],
    description:
      'Imports recipes from any website (including straight from the Safari share sheet) or from a photo via OCR, into a structured model: ingredient sections, steps linked to the ingredients they use, timings and nutrition. A **guided cooking mode** with timers, search and filters, **cloud sync** across devices, and a Community tab for publishing and discovering recipes. Parsing is backed by **my own scraping service** with an LLM fallback for sites that resist structured parsing.',
  },
  {
    slug: 'havenwood',
    status: 'Private playtest',
    name: 'Havenwood',
    tagline: 'A cozy 3D exploration game in the browser: befriend forest animals and bring them home.',
    role: 'Solo developer, art by my wife',
    stack: ['JavaScript', 'Three.js', 'WebGL', 'Cloudflare Workers', 'Playwright'],
    builtWith: ['Claude Code'],
    platforms: ['web'],
    media: 'browser',
    featured: true,
    screenshots: [
      {
        src: havenwoodGlade,
        alt: 'Havenwood at golden hour: the player on a forest path with two creature friends, Drabit and Pomicorn, hearts, fireflies and storybook trees',
      },
    ],
    description:
      'My wife designs the creatures and plants in 3D; I bring them to life in the browser, on Mac, iPhone and iPad. **Built almost entirely with Claude Code** as a **no-build Three.js game**: instanced grass, shader-driven creature motion and seeded procedural forests. Playtesters press N in game to send a note with a screenshot; **a Cloudflare Worker turns it into a GitHub issue**, or a comment on the PR whose preview they are playing. 3D models the artist uploads are checked automatically in CI.',
  },
  {
    slug: 'plopi',
    status: 'Used at home',
    name: 'Plopi',
    tagline: 'A Hebrew reward game for iPad and iPhone, made for my son.',
    role: 'Solo developer',
    stack: ['JavaScript', 'GSAP', 'Web Audio', 'Service Worker', 'Cloudflare Workers', 'D1'],
    builtWith: ['Claude Code'],
    platforms: ['web'],
    media: 'tablet',
    clip: {
      src: '/demos/plopi.mp4',
      poster: '/demos/plopi.jpg',
      label: 'Plopi demo on an iPad: tapping the monster, throwing a creature, marking all five steps, feeding the cake, and hatching a new creature at level 38',
    },
    screenshots: [
      {
        src: plopiHome,
        alt: 'Plopi on an iPad in landscape: a big red monster with a crown in a cosy room, a row of small collected creatures, and a tray of golden reward buttons in Hebrew',
      },
    ],
    description:
      'A single-file game that **works offline** from the home screen, with a parent mode and family sync across phones through a small Cloudflare Worker and D1 database. Every spoken line is recorded ahead of time by the **Hebrew text-to-speech service I run on my home server**.',
  },
];
