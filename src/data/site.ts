// Everything about "who I am" that appears on more than one page.
// Unknown facts stay as visible [TODO] placeholders. Never invent them.

export interface SiteLinks {
  github?: string;
  linkedin?: string;
}

export const site = {
  name: 'Golan Shoval Gil',
  role: 'Mobile developer',
  headline: '[TODO one-line headline, e.g. “I build fast, polished mobile apps.”]',
  intro:
    '[TODO 2–3 sentence intro: what you build, for whom, and what you care about.]',
  platforms: ['[TODO platforms, e.g. iOS / Android]'],
  email: '', // [TODO email] Empty hides the email link.
  links: {
    github: '', // [TODO https://github.com/…]
    linkedin: '', // [TODO https://www.linkedin.com/in/…]
  } satisfies SiteLinks,
  cvPdf: '/golan-shoval-gil-cv.pdf',
  lang: 'en',
  dir: 'ltr' as 'ltr' | 'rtl',
};

export const about = {
  paragraph:
    '[TODO short about paragraph: background, how you work, what you are looking for.]',
  skills: [
    { group: 'Languages', items: ['[TODO]'] },
    { group: 'Frameworks', items: ['[TODO]'] },
    { group: 'Tooling', items: ['[TODO]'] },
  ] as { group: string; items: string[] }[],
};
