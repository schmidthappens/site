export const site = {
  name: 'Martin Schmidt',
  brand: 'schmidthappens',
  url: 'https://schmidthappens.de',
  github: 'https://github.com/schmidthappens',
  linkedin: 'https://www.linkedin.com/in/martin-schmidt-8560b354/',
  researchgate: 'https://www.researchgate.net/profile/Martin-Schmidt-47',
  role: 'Engineering Manager, IAM & Platform Architecture',
  employer: 'Europace',
  city: 'Berlin',
  positioning:
    'I lead platform and identity teams, and I design the architecture they build on. Lately: how agents fit into that architecture without anyone losing track of who decides what.',
  description:
    'Martin Schmidt, engineering leader and architect in Berlin. Identity and access management, platform architecture, team leadership, and agentic architecture.',
};

// Global navigation, in order.
export const mainNav: [string, string][] = [
  ['/writing/', 'Writing'],
  ['/projects/', 'Projects'],
  ['/cv/', 'CV'],
  // dev-only page, see astro.config.mjs
  ...(import.meta.env.DEV ? [['/colophon/', 'Colophon'] as [string, string]] : []),
];

export type Article = {
  slug: string;
  title: string;
  hook: string;
  summary: string;
  date: string; // ISO date of first publication (draft date while unpublished)
  minutes: number;
  topic: string;
  status?: string;
  featured?: boolean;
};

// Newest first. Each slug is a page under src/pages/articles/.
export const articles: Article[] = [
  {
    slug: 'workshop-before-factory',
    title: 'Before you build a software factory, build a workshop',
    hook: 'Sharpen the tools before you add a station.',
    summary:
      'Everyone is talking about AI software factories. But if you automate and parallelize before the simple workflow is clear, you mostly scale the mess.',
    date: '2026-12-07',
    minutes: 12,
    topic: 'Software factory',
    status: 'Draft',
  },
  {
    slug: 'arcc',
    title: 'A thinking tool for designing agents',
    hook: 'CRC cards, grown up for agents.',
    summary:
      'ARCC, the Agent Responsibility and Collaboration Card: one card per agent, played through a story with your team, to find out who does what, how much it may decide alone, and who it hands work to.',
    date: '2026-12-03',
    minutes: 11,
    topic: 'Agentic architecture',
    featured: true,
  },
];

export const fmtDate = (iso: string) =>
  new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const fmtMonth = (iso: string) =>
  new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
