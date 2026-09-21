export interface Project {
  title: string;
  slug: string;
  tagline: string;
  category: string;
  status: 'Live' | 'npm' | 'WIP';
  statusLabel?: string;
  liveUrl?: string;
  githubUrl: string;
  techStack: string[];
}

export const featuredProjects: Project[] = [
  {
    title: 'DossierAI',
    slug: 'dossier-ai',
    category: 'Autonomous Outbound Engine',
    status: 'Live',
    liveUrl: 'https://dossier-ai.kamrankhan.xyz',
    githubUrl: 'https://github.com/kamran-027/dossier-ai',
    tagline: 'Autonomous B2B intelligence engine that crawls commercial domains to generate executive dossiers, verified growth triggers, and multi-channel outreach battlecards.',
    techStack: ['Next.js 15', 'LangGraph', 'Gemini / DeepSeek', 'Pydantic v2'],
  },
  {
    title: 'ProbeAI',
    slug: 'probe-ai',
    category: 'API Reliability CLI Agent',
    status: 'npm',
    liveUrl: 'https://www.npmjs.com/package/@kamrankhan027/probe-ai',
    githubUrl: 'https://github.com/kamran-027/probe-ai',
    tagline: 'CLI agent that analyzes OpenAPI specs, autonomously runs multi-scenario edge case tests, and generates ready-to-import Postman collections.',
    techStack: ['TypeScript', 'LangGraph.js', 'Node.js CLI', 'OpenAPI 3.0'],
  },
  {
    title: 'OpenDraft',
    slug: 'opendraft',
    category: 'LaTeX Resume Engine',
    status: 'Live',
    liveUrl: 'https://opendraft.kamrankhan.xyz',
    githubUrl: 'https://github.com/kamran-027/opendraft',
    tagline: 'Compiles unstructured career notes into publication-grade, 1-page Jake\'s LaTeX resumes with automated ATS keyword scoring and ligature defense.',
    techStack: ['Next.js 15', 'FastAPI', 'Google Gemini', 'LaTeX Typesetter'],
  },
  {
    title: 'Cooked',
    slug: 'cooked',
    category: 'Private Chef Marketplace',
    status: 'Live',
    liveUrl: 'https://cooked.kamrankhan.xyz',
    githubUrl: 'https://github.com/kamran-027/cooked',
    tagline: 'Culinary experience platform featuring interactive 3D chef discovery, an interactive SVG clock-face booking wizard, and simulated checkout flows.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
  },
];

export const inProgressProject: Project = {
  title: 'PulseAI',
  slug: 'pulse-ai',
  category: 'Medical Triage & Intake',
  status: 'WIP',
  githubUrl: 'https://github.com/kamran-027/pulse-ai',
  tagline: '24/7 clinical triage agent with automated WhatsApp communication, pricing RAG, and doctor calendar scheduling.',
  techStack: ['LangGraph', 'Gemini 3.6 Flash', 'FastAPI', 'Next.js 15'],
};

export const technicalArsenal = [
  {
    category: 'Agents & AI',
    skills: ['LangGraph', 'Multi-Agent DAGs', 'Gemini 3.5/3.6 Flash', 'DeepSeek', 'Pydantic v2', 'RAG', 'SSE Streaming'],
  },
  {
    category: 'Full-Stack & Systems',
    skills: ['TypeScript', 'Python', 'FastAPI', 'Next.js 15', 'Node.js / Bun', 'Astro', 'Cloudflare Workers', 'REST & OpenAPI'],
  },
  {
    category: 'Data & Cloud',
    skills: ['PostgreSQL', 'Prisma ORM', 'Redis', 'SQLite (WAL)', 'Docker', 'Git'],
  },
];
