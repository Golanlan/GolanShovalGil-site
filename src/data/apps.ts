import type { ImageMetadata } from 'astro';

import appOne1 from '../assets/apps/app-one/1.png';
import appOne2 from '../assets/apps/app-one/2.png';
import appOne3 from '../assets/apps/app-one/3.png';
import appTwo1 from '../assets/apps/app-two/1.png';
import appTwo2 from '../assets/apps/app-two/2.png';
import appTwo3 from '../assets/apps/app-two/3.png';
import appThree1 from '../assets/apps/app-three/1.png';
import appThree2 from '../assets/apps/app-three/2.png';
import appThree3 from '../assets/apps/app-three/3.png';

export type Platform = 'ios' | 'android' | 'web';

export interface App {
  slug: string;
  name: string;
  tagline: string; // one line
  role: string; // "Solo developer", "Lead iOS engineer"…
  stack: string[]; // ["Swift", "SwiftUI", "Firebase"]
  year?: number;
  platforms: Platform[];
  appStore?: string;
  googlePlay?: string;
  github?: string;
  screenshots: { src: ImageMetadata; alt: string }[]; // alt is required
  demoVideo?: string; // YouTube/Vimeo URL, optional
  description?: string; // 2–4 sentences: problem, what I built, result
}

// 3–5 entries, in display order. Empty/missing links are hidden on the page.
export const apps: App[] = [
  {
    slug: 'app-one',
    name: '[TODO App one]',
    tagline: '[TODO one-line description]',
    role: '[TODO role]',
    stack: ['[TODO stack]'],
    platforms: ['ios', 'android'],
    screenshots: [
      { src: appOne1, alt: '[TODO] App one, screenshot 1' },
      { src: appOne2, alt: '[TODO] App one, screenshot 2' },
      { src: appOne3, alt: '[TODO] App one, screenshot 3' },
    ],
    description: '[TODO 2–4 sentences: the problem, what you built, the result.]',
  },
  {
    slug: 'app-two',
    name: '[TODO App two]',
    tagline: '[TODO one-line description]',
    role: '[TODO role]',
    stack: ['[TODO stack]'],
    platforms: ['android'],
    screenshots: [
      { src: appTwo1, alt: '[TODO] App two, screenshot 1' },
      { src: appTwo2, alt: '[TODO] App two, screenshot 2' },
      { src: appTwo3, alt: '[TODO] App two, screenshot 3' },
    ],
  },
  {
    slug: 'app-three',
    name: '[TODO App three]',
    tagline: '[TODO one-line description]',
    role: '[TODO role]',
    stack: ['[TODO stack]'],
    platforms: ['ios'],
    screenshots: [
      { src: appThree1, alt: '[TODO] App three, screenshot 1' },
      { src: appThree2, alt: '[TODO] App three, screenshot 2' },
      { src: appThree3, alt: '[TODO] App three, screenshot 3' },
    ],
  },
];
