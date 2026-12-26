export type Project = {
  id: string;
  title: string;
  techStack: string[];
  description: string;
  highlights: string[];
  thumbnail: string | null;
  liveUrl: string | null;
  githubUrl: string | null;
  apiGithubUrl: string | null;
};

export const projects: Project[] = [
  {
    id: "social-media-blaster",
    title: "Threads Studio",
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "Drizzle ORM", "Gemini", "TipTap"],
    description: "A private workspace for drafting, scheduling, and publishing Meta Threads chains. A card-by-card composer autosaves every edit locally and then to the server, Gemini drafts notes into a sequence or polishes a selected post, and a scheduler publishes chains through the Threads API with container reuse so an uncertain retry never reposts a card.",
    highlights: ["Card-based Threads composer with local-first draft autosave", "Gemini-assisted drafting and per-post polish", "Scheduled publishing through the Threads API with safe retries"],
    thumbnail: "/social-media-blaster.png",
    liveUrl: "https://social-media-blaster.vercel.app",
    githubUrl: "https://github.com/yasuda00/social-media-blaster",
    apiGithubUrl: null,
  },
  {
    id: "snap-split",
    title: "SnapSplit",
    techStack: ["Nuxt 4", "Vue 3", "TypeScript", "Tailwind CSS", "PostgreSQL", "Drizzle ORM", "Gemini", "Liveblocks"],
    description: "A Malaysian makan bill splitter. Snap a receipt and Gemini transcribes it into an editable draft, then the host opens a live split room where diners claim their own dishes. Shares recalculate in real time, foreign bills keep their original currency alongside a MYR estimate, and guests can settle by DuitNow QR with Gemini-verified transfer receipts.",
    highlights: ["Receipt photo to itemized draft via Gemini transcription", "Real-time dish claiming rooms synced with Liveblocks", "Host settlement with DuitNow QR and duplicate-checked transfer verification"],
    thumbnail: "/snap-split.png",
    liveUrl: "https://snap-split-pearl.vercel.app",
    githubUrl: "https://github.com/yasuda00/snap-split",
    apiGithubUrl: null,
  },
  {
    id: "ai-mail-butler",
    title: "AI Mail Butler",
    techStack: ["Vue.js", "Express.js", "REST API", "Composio SDK", "Mastra", "PostgreSQL"],
    description: "An AI-powered email client that lets you search, summarize, draft, reply, forward, and send across multiple linked Gmail accounts using natural language. It pairs server-side attachment intelligence—extracting PDFs, DOCX files, and image OCR directly into model context—with bring-your-own-model support for Google Gemini and OpenRouter's catalog-driven endpoints.",
    highlights: ["Server-side attachment intelligence for PDFs, DOCX, and image OCR", "Bring-your-own-model support for Google Gemini and OpenRouter endpoints", "Multi-account Gmail integration with natural language commands"],
    thumbnail: "/ai-mail-butler.png",
    liveUrl: "https://ai-mail-butler-vue-js.vercel.app",
    githubUrl: "https://github.com/yasuda00/ai-mail-butler-vuejs",
    apiGithubUrl: "https://github.com/yasuda00/ai-mail-butler-api-v2",
  },
  ...[1, 2].map((number): Project => ({
    id: `upcoming-${number}`,
    title: "Upcoming soon",
    techStack: [],
    description: "Details are not yet available.",
    highlights: [],
    thumbnail: null,
    liveUrl: null,
    githubUrl: null,
    apiGithubUrl: null,
  })),
];
