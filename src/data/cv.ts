// Single source for both /cv/ and the generated PDF, so they never disagree.
// Optional sections may be empty arrays; the page hides them.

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
  summary: '[TODO 2–3 sentence professional summary.]',
  experience: [
    {
      company: '[TODO Company]',
      title: '[TODO Title]',
      start: '[TODO]',
      bullets: ['[TODO what you did and the result]'],
    },
  ],
  education: [
    {
      school: '[TODO School]',
      degree: '[TODO Degree]',
    },
  ],
  skills: [{ group: '[TODO group]', items: ['[TODO]'] }],
  languages: [{ name: '[TODO language]', level: '[TODO level]' }],
};
