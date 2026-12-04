// Projects and tools. Status lines are honest about what is public.
export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  detail: string[];
  stack: string[];
  status: string;
  links: { href: string; label: string }[];
  mark?: 'factory' | 'card' | 'flow';
  /** Drafts show in `astro dev` only, never in the published build. */
  draft?: boolean;
};

const allProjects: Project[] = [
  {
    slug: 'arcc',
    name: 'ARCC toolbox',
    kind: 'Thinking tool',
    summary:
      'The Agent Responsibility and Collaboration Card: a printable card and a workshop format for designing systems of agents with a team.',
    detail: [
      'One card per agent: purpose, owner, responsibilities with an autonomy level each, the tools, systems and data it uses, and who it works with.',
      'Played through a story, card in hand, the cards show gaps before anyone writes code: missing owners, unclear handoffs, too much autonomy in the wrong place.',
      'The repository holds the definition, a usage guide, a plain-text template and a worked example. The card builder on this site checks a card against the fill-in guide and exports it as text, Markdown, a share link or a printout.',
    ],
    stack: ['Markdown', 'Workshop format', 'TypeScript', 'CC BY 4.0'],
    status: 'Open source, CC BY 4.0, v0.2 draft',
    links: [
      { href: '/tools/arcc/', label: 'Build a card in your browser' },
      { href: '/articles/arcc/', label: 'Read the article' },
      { href: 'https://github.com/schmidthappens/ai-agentic-architecture/tree/main/arcc', label: 'Template and guide on GitHub' },
    ],
    mark: 'card',
  },
  {
    slug: 'software-factory',
    name: 'Software Factory',
    kind: 'Personal tooling',
    summary:
      'My personal software factory: coding agents take a task through spec, human approval, build, independent reviews and a final gate.',
    detail: [
      'Every task starts as a written spec. Nothing gets built until I approve it.',
      'After the build, separate reviewers check security, user experience, interface and code, and an auditor checks that every change traces back to the spec.',
      'A file-based board and a small dashboard show where each job stands. The factory runs on my own machine, for my own projects.',
    ],
    stack: ['Claude Code', 'Agents and skills', 'Markdown board'],
    status: 'In daily use, write-up planned',
    links: [],
    mark: 'factory',
    draft: true,
  },
  {
    slug: 'this-site',
    name: 'schmidthappens.de',
    kind: 'This website',
    summary:
      'A static site built on my own small design system: no tracking, no cookies, no third-party requests, light and dark themes.',
    detail: [
      'Astro and MDX, self-hosted fonts, a few hundred lines of CSS, and very little JavaScript.',
      'The logo, colours, type and icons come from the schmidthappens. design system.',
    ],
    stack: ['Astro', 'MDX', 'GitHub Pages'],
    status: 'Live soon',
    links: [],
    mark: 'flow',
    draft: true,
  },
];

export const projects = allProjects.filter((p) => import.meta.env.DEV || !p.draft);
