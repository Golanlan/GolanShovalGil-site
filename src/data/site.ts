// Everything about "who I am" that appears on more than one page.
// Unknown facts stay as visible [TODO] placeholders. Never invent them.

export interface SiteLinks {
  github?: string;
  linkedin?: string;
}

export const site = {
  name: 'Golan Shoval Gil',
  role: 'iOS developer',
  headline: 'I build native iOS apps, and the AI workflows that help me build them.',
  intro:
    'I’m an **iOS engineer at Genesys**, building the next generation of its mobile UI. Before that I shipped features at Belong.life and Bank Hapoalim, where I **co-designed the new Account Management app**. I care about clean architecture, real test coverage and owning what I ship. Lately I build with AI every day: **Claude Code at work**, and **local LLMs on my own home server**.',
  platforms: ['iOS', 'Swift', 'SwiftUI', 'Claude Code', 'Local LLMs'],
  email: 'golan89@gmail.com',
  links: {
    github: 'https://github.com/Golanlan',
    linkedin: 'https://www.linkedin.com/in/golan-gil',
  } satisfies SiteLinks,
  cvPdf: '/golan-shoval-gil-cv.pdf',
  lang: 'en',
  dir: 'ltr' as 'ltr' | 'rtl',
};

export const about = {
  paragraph:
    'I came to software from psychology and claims management, and it shows in how I work: **close to product and UX**, focused on what users actually need, and happy to **own a component end to end**, from design through tests to production support. [TODO what you are looking for: roles, freelance work]',
  skills: [
    { group: 'Languages', items: ['Swift', 'Objective-C', 'Kotlin', 'Java'] },
    { group: 'Frameworks', items: ['SwiftUI', 'Auto Layout', 'RxSwift', 'Firebase'] },
    { group: 'AI', items: ['Claude Code', 'Cursor', 'Kiro', 'MCP', 'Ollama'] },
    { group: 'Practices', items: ['MVVM, MVP', 'Unit & component testing', 'Agile', 'Code review'] },
  ] as { group: string; items: string[] }[],
};
