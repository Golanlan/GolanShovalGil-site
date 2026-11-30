// The "AI" section of the home page. Facts only: unknowns stay as [TODO].

export const aiIntro =
  'AI is how I build now. At work I use **Claude Code as a teammate** for testing, triage and code review. At home I run **my own models on my own hardware** and build small services around them.';

export const aiTools = ['Claude Code', 'Cursor', 'Kiro', 'MCP servers', 'Ollama', 'Whisper'];

export interface AiBlock {
  title: string;
  lead: string;
  points: string[];
}

export const aiBlocks: AiBlock[] = [
  {
    title: 'At work: Claude Code as a teammate',
    lead: 'AI-assisted workflows on a mobile SDK team, with a person approving everything that goes out.',
    points: [
      '**Nightly test triage:** Claude reads the iOS and Android end-to-end results, finds flaky tests and drafts the tickets and the team update for me to approve.',
      '**An AI-assisted SDLC** on a real feature, from ticket to merged PR, with the same reviews and tests as any other code.',
      '**PR review loops** taken to merge: parallel reviews, fixes for reviewer feedback, and new UI tests checked against a negative control.',
      '**Custom skills and MCP tools** that I keep refining, so each correction carries into the next run.',
    ],
  },
  {
    title: 'At home: a small AI lab',
    lead: 'A spare Mac that runs open-weight models locally, so I can try ideas without sending data anywhere.',
    points: [
      '**Local models with Ollama**, used by my own tools and by a coding agent.',
      'A **Hebrew text-to-speech service** that voices every line in Plopi, and the recipe service behind Sous.',
    ],
  },
];

export interface SideProject {
  name: string;
  summary: string;
  stack: string[];
  url?: string;
}

export const sideProjects: SideProject[] = [
  {
    name: 'Recipe scraper',
    summary:
      'FastAPI service that turns any recipe page into structured data: JSON-LD first, then a scraper library, then a provider-agnostic LLM fallback with SSRF guards, input redaction and respect for “noai”. Powers recipe import in Sous.',
    stack: ['Python', 'FastAPI', 'OpenAI / Anthropic APIs', 'Docker'],
  },
  {
    name: 'Reels library',
    summary:
      'Turns 500+ saved Instagram reels into a searchable, askable library: transcription, OCR, local-LLM extraction, SQLite FTS5 search, RAG answers and an MCP server so Claude can use it too.',
    stack: ['Python', 'mlx-whisper', 'Apple Vision', 'Ollama', 'SQLite FTS5', 'MCP'],
  },
];
