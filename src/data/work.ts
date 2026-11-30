// Products shipped at employers: shown in "Shipped at work" on the home page.
// Facts only, confirmed by Golan. No screenshots of employer software, no internal
// names, ticket keys, internal tools or process details. Belong.life has no link:
// its app and site are no longer online.

export interface WorkItem {
  company: string;
  years: string;
  role: string;
  name: string;
  summary: string;
  points: string[];
  appStore?: string;
  /** Wide card across both columns (the current job). */
  wide?: boolean;
}

export const work: WorkItem[] = [
  {
    company: 'Genesys',
    years: '2022 to now',
    role: 'Mobile engineer, iOS and Android',
    name: 'Mobile Messenger SDK',
    wide: true,
    summary:
      'I build the **Genesys Mobile Messenger SDK** for iOS and Android, the chat SDK that Genesys customers put inside their own apps.',
    points: [
      '**Quality Champion** for the team since October 2026: I own the nightly iOS and Android end-to-end test signal and triage it every working day.',
      '**94 pull requests merged** in the past year, across iOS and Android.',
      'Owned a chat feature from design to release: **62 tickets across iOS and Android**, shipped in one release on both platforms.',
      '**Technical owner and sole developer, on both iOS and Android,** of a feature that is also the team’s pilot for an AI-assisted SDLC.',
      'I lead the team’s **AI-assisted workflows with Claude Code**, with a person approving everything that goes out.',
    ],
  },
  {
    company: 'Belong.life',
    years: '2020 to 2022',
    role: 'iOS developer',
    name: 'Unit tests from scratch',
    summary: 'The app had no unit tests when I joined. **I introduced unit testing** and built features on an MVVM architecture.',
    points: ['Co-designed key features from concept to code, delivered on schedule.', 'Maintained and improved legacy code.'],
  },
  {
    company: 'Bank Hapoalim',
    years: '2018 to 2020',
    role: 'iOS developer',
    name: 'Account Management app',
    summary: '**Co-created and designed the new Account Management app**, built on the MVP architecture.',
    points: [
      'Ongoing development of new features, plus regular maintenance.',
      'Owned all analytics features (Firebase, Facebook Analytics).',
      'Helped build a test-driven environment.',
    ],
    appStore:
      'https://apps.apple.com/il/app/%D7%A0%D7%99%D7%94%D7%95%D7%9C-%D7%94%D7%97%D7%A9%D7%91%D7%95%D7%9F-%D7%91%D7%A0%D7%A7-%D7%94%D7%A4%D7%95%D7%A2%D7%9C%D7%99%D7%9D/id362123205',
  },
];
