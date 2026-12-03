export const site = {
  name: 'Martin Schmidt',
  brand: 'schmidthappens',
  url: 'https://schmidthappens.de',
  github: 'https://github.com/schmidthappens',
};

export type Article = { slug: string; title: string; summary: string; date: string; status?: string };

// Newest first. Each slug is a page under src/pages/articles/.
export const articles: Article[] = [
  {
    slug: 'arcc',
    title: 'A thinking tool for designing agents',
    summary:
      'ARCC, the Agent Responsibility and Collaboration Card: one card per agent, played through a story with your team, to find out who does what, how much it may decide alone, and who it hands work to.',
    date: '2026-12',
    status: 'Draft v0.2',
  },
];
