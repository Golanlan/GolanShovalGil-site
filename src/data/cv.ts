// Single source for both /cv/ and the generated PDF, so they never disagree.
// Optional sections may be empty arrays; the page hides them.
// Source: Golan's English CV (Nov 2026). No phone number or address on the site.

export interface Experience {
  company: string;
  title: string;
  location?: string;
  start: string; // "2021" or "Mar 2021"
  end?: string; // omit for "Present"
  bullets: string[];
}

export interface Education {
  school: string;
  degree: string;
  start?: string;
  end?: string;
  note?: string;
}

export interface Cv {
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: { group: string; items: string[] }[];
  languages: { name: string; level: string }[];
}

export const cv: Cv = {
  summary:
    'iOS developer with strong problem-solving skills and proven experience creating and designing native iOS applications in a test-driven environment. Takes ownership of the code and systems I am in charge of, communicates well, and has a history of helping and inspiring others. Eager to keep learning and stay one step ahead of the market; today that means building with AI every day, from Claude Code workflows at work to local LLM services at home.',
  experience: [
    {
      company: 'Genesys',
      title: 'Mobile Software Engineer, iOS and Android',
      start: '2022',
      bullets: [
        'Building the Genesys Mobile Messenger SDK for iOS and Android, the chat SDK that Genesys customers put inside their own apps.',
        '**Quality Champion** since October 2026: own the nightly iOS and Android end-to-end test signal and triage every failure.',
        'Owned a chat feature from design to release and built its iOS side: 62 tickets across iOS and Android, shipped in one release.',
        'Now **technical owner and sole iOS and Android developer** for the team’s AI-assisted SDLC pilot.',
        '94 pull requests merged in the past year.',
        'Working with product and UX teams to field requests and build generic solutions that benefit all customers and stakeholders.',
        'Designing, developing and testing features that are secure, reliable, highly scalable and available.',
        'Owning code components, their tests and maintenance; taking part in code reviews.',
        'Troubleshooting production issues after deployment and delivering fixes.',
        'Leading the team’s **AI-assisted workflows with Claude Code**: nightly test triage, PR review loops, and custom skills and MCP tools.',
      ],
    },
    {
      company: 'Belong.life',
      title: 'iOS Developer',
      start: '2020',
      end: '2022',
      bullets: [
        'Developed new features on an MVVM architecture.',
        'Maintained and improved legacy code.',
        '**Introduced unit testing from scratch.**',
        'Co-designed key features from concept to code, delivered on schedule.',
      ],
    },
    {
      company: 'Bank Hapoalim',
      title: 'iOS Developer',
      start: '2018',
      end: '2020',
      bullets: [
        '**Co-created and designed the new Account Management app** using the MVP architecture.',
        'Regular maintenance and ongoing development of new features.',
        'Responsible for all analytics features (Firebase, Facebook Analytics).',
        'Helped build a test-driven environment.',
      ],
    },
    {
      company: 'Harel Insurance Company',
      title: 'Claims Manager',
      start: '2015',
      end: '2018',
      bullets: [],
    },
  ],
  education: [
    {
      school: 'Tel-Hai College',
      degree: 'B.A. Psychology & Human Resources',
      start: '2012',
      end: '2014',
    },
    {
      school: 'Mobile development courses',
      degree: 'iOS development (2018), Android development (2016–2017), Automation in-job course (2020)',
    },
  ],
  skills: [
    { group: 'Languages', items: ['Swift', 'Objective-C', 'Kotlin', 'Java', 'JavaScript'] },
    { group: 'Frameworks', items: ['SwiftUI', 'RxSwift', 'Firebase', 'Facebook Analytics'] },
    {
      group: 'AI',
      items: ['Claude Code (skills, MCP tools, CI and review workflows)', 'Cursor', 'Kiro', 'Local LLMs (Ollama, llama.cpp, Whisper)'],
    },
    { group: 'Tools', items: ['Xcode', 'Android Studio', 'IntelliJ', 'Git', 'GitHub'] },
    {
      group: 'Practices',
      items: ['Object-oriented programming', 'Agile', 'End-to-end and component testing', 'UI design, Auto Layout'],
    },
  ],
  languages: [
    { name: 'Hebrew', level: 'Native' },
    { name: 'English', level: 'Fluent' },
  ],
};
