export type Project = {
  id: string;
  title: string;
  tagline: string;
  category: "AI tools" | "Upcoming";
  featured: boolean;
  techStack: string[];
  description: string;
  highlights: string[];
  liveUrl: string | null;
  githubUrl: string | null;
  apiGithubUrl: string | null;
};

export const projects: Project[] = [
  {
    id: "ai-mail-butler",
    title: "AI Mail Butler",
    tagline: "AI-powered Gmail assistant",
    category: "AI tools",
    featured: true,
    techStack: ["Vue.js", "Express.js", "REST API", "Composio SDK", "Mastra", "PostgreSQL"],
    description: "An AI-powered email client that lets you search, summarize, draft, reply, forward, and send across multiple linked Gmail accounts using natural language. It pairs server-side attachment intelligence—extracting PDFs, DOCX files, and image OCR directly into model context—with bring-your-own-model support for Google Gemini and OpenRouter's catalog-driven endpoints.",
    highlights: ["Server-side attachment intelligence for PDFs, DOCX, and image OCR", "Bring-your-own-model support for Google Gemini and OpenRouter endpoints", "Multi-account Gmail integration with natural language commands"],
    liveUrl: "https://ai-mail-butler-vue-js.vercel.app",
    githubUrl: "https://github.com/yasuda00/ai-mail-butler-vuejs",
    apiGithubUrl: "https://github.com/yasuda00/ai-mail-butler-api-v2",
  },
  ...[1, 2].map((number): Project => ({
    id: `upcoming-${number}`,
    title: "Upcoming soon",
    tagline: "More work to come.",
    category: "Upcoming",
    featured: false,
    techStack: [],
    description: "Details are not yet available.",
    highlights: [],
    liveUrl: null,
    githubUrl: null,
    apiGithubUrl: null,
  })),
];
