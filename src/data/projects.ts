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
    description: "An AI-powered assistant for Gmail, built with a Vue frontend and an Express REST API.",
    highlights: ["Gmail assistance powered by AI", "Separate Vue frontend and Express REST API"],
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
