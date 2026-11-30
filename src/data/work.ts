// Products shipped at employers: shown in "Shipped at work" on the home page.
// Facts only, taken from the CV. Link to the public store listing, no screenshots
// of employer software. Belong.life is not listed: its app and site are no longer online.

export interface WorkItem {
  company: string;
  years: string;
  role: string;
  name: string;
  summary: string;
  points: string[];
  appStore?: string;
}

export const work: WorkItem[] = [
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
