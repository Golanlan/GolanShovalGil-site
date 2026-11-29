// The "AI" section of the home page. Facts only: unknowns stay as [TODO].

export const aiIntro =
  'AI is now how I build. At work I run **Claude Code as a teammate** for engineering operations; at home I run **my own models on my own hardware** and build services around them.';

export const aiTools = ['Claude Code', 'Cursor', 'Kiro', 'MCP servers', 'Ollama', 'llama.cpp', 'whisper.cpp', 'MLX', 'Open WebUI', 'OpenCode'];

export interface AiBlock {
  title: string;
  lead: string;
  points: string[];
}

export const aiBlocks: AiBlock[] = [
  {
    title: 'At work: Claude Code as an engineering teammate',
    lead: 'Daily AI-assisted workflows on a mobile SDK team, with a human approving everything that goes out.',
    points: [
      '**Nightly CI triage:** Claude reads the build results, diagnoses flaky tests and drafts tickets and team updates for me to approve.',
      '**AI-SDLC compliance audits** across the iOS and Android repos, published as review pages.',
      '**PR review loops** taken to merge: parallel reviews, fixes for reviewer feedback, and new UI tests proven with a negative control.',
      '**Custom skills and MCP tools** (messaging, Jira and Confluence) that I keep refining, so each correction carries into the next run.',
    ],
  },
  {
    title: 'At home: a private AI lab',
    lead: 'An always-on Apple Silicon Mac (M2 Pro, 32 GB) running local models, reachable only over Tailscale.',
    points: [
      '**Ollama** serving open-weight Qwen models fully on the GPU, including a mixture-of-experts model at **~47 tokens/s**, with Open WebUI as a private chat.',
      'A **knowledge base for saved Instagram reels:** a Telegram bot downloads, transcribes (Whisper), reads on-screen text (Apple Vision) and extracts structure with a local LLM; full-text search, RAG Q&A and an MCP server on top.',
      'A **Hebrew text-to-speech API** (Chatterbox Multilingual with DictaBERT vowel pointing) that voices a game I made for my son.',
      'Small LLM-powered helpers: Telegram bots with JSON-schema extraction, and a local coding agent wired to the local models.',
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
  {
    name: 'Hebrew TTS',
    summary:
      'Self-hosted Hebrew text-to-speech on the Mac’s GPU, with automatic vowel pointing so names and words are pronounced right.',
    stack: ['Python', 'PyTorch (MPS)', 'Chatterbox', 'DictaBERT'],
  },
];
