// Everything about "who I am" that appears on more than one page.
// Unknown facts stay as visible [TODO] placeholders. Never invent them.

export interface SiteLinks {
  github?: string;
  linkedin?: string;
}

export const site = {
  name: 'Golan Shoval Gil',
  role: 'iOS and mobile engineer',
  headline: 'I build native iOS apps, and the AI workflows that help me build them.',
  intro:
    'I’m a **mobile engineer at Genesys**, where I build the Mobile Messenger SDK for iOS and Android and own the team’s nightly end-to-end tests. Before that I shipped iOS apps at Belong.life and Bank Hapoalim. I care about clean architecture, real test coverage and owning what I ship. I build with AI every day, with **Claude Code** as part of how I plan, test and review.',
  platforms: ['iOS', 'Swift', 'SwiftUI', 'Android', 'Kotlin', 'Claude Code'],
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
    'I came to software from psychology and claims management, and it shows in how I work: **close to product and UX**, focused on what users actually need, and happy to **own a component end to end**, from design through tests to production support. I’m open to **senior iOS and mobile roles**, and to selected freelance projects.',
  personal:
    'I live in Israel with my wife and son. Outside work I cook, build small tools that make everyday life easier, and play games with my son, video games included.',
  skills: [
    { group: 'Languages', items: ['Swift', 'Objective-C', 'Kotlin'] },
    { group: 'Frameworks', items: ['SwiftUI', 'Auto Layout', 'RxSwift', 'Firebase'] },
    { group: 'AI', items: ['Claude Code', 'Cursor', 'Kiro', 'MCP', 'Ollama'] },
    { group: 'Practices', items: ['MVVM, MVP', 'Unit, UI and end-to-end testing', 'Code review', 'Agile'] },
  ] as { group: string; items: string[] }[],
};
