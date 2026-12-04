// Sources: Martin's LinkedIn experience section and his 2025 CV (both 2026-12-03). Newest first.
// Titles and dates follow LinkedIn; descriptions add detail from the 2025 CV.
// Kept to roles that matter today: student jobs and an overlapping research post were dropped on purpose.
export type Role = { when: string; role: string; org: string; text?: string; now?: boolean };

export const experience: Role[] = [
  {
    when: 'Feb 2025 – today',
    role: 'Engineering Manager, IAM & Platform Architecture',
    org: 'Europace AG, Berlin',
    text: 'Leading strategy, architecture and implementation of a company-wide identity and access management platform with complex organizational and user management. Owning authentication, access control and organizational modeling in a highly regulated fintech environment. People lead across several teams and seniority levels, in engineering and product roles.',
    now: true,
  },
  {
    when: 'Jan 2023 – Mar 2025',
    role: 'Team Lead, Core Platform & Team Enablement',
    org: 'Europace AG, Berlin',
    text: 'Led the modernization and modularization of core platform components, from a grown legacy system towards a microservice architecture, and the migration to AWS, with a focus on scalability, observability and cost awareness. Shaped platform architecture and engineering culture during a company-wide reorganization. Workshops on GitHub, observability, tracing and hackathons. People lead for a team of five, up to tech lead.',
  },
  {
    when: 'Nov 2019 – Jan 2023',
    role: 'Senior Software Engineer',
    org: 'Europace AG, Berlin',
    text: 'Full-stack development and refactoring in a large legacy codebase. Built platform-wide API documentation for external partners. Architecture decisions, code reviews and mentoring.',
  },
  {
    when: 'Jun 2016 – Oct 2019',
    role: 'Software Architect / IT Consultant',
    org: 'itemis AG, Berlin',
    text: 'Lead software architect and agile coach for international teams. Modernized and modularized large legacy systems (more than 1.4 million lines of code), from a big ball of mud towards microservices, and led architecture work across distributed teams of 25+ developers. Coaching on test-driven development and architecture patterns, mostly for automotive clients.',
  },
  {
    when: 'Jul 2013 – May 2016',
    role: 'Research Assistant, PhD student',
    org: 'Humboldt-Universität zu Berlin',
    text: 'Research on how domain-specific languages and the models built with them evolve together. Taught computer science courses.',
  },
  {
    when: 'Nov 2011 – May 2013',
    role: 'Co-founder, managing director and engineer',
    org: 'Qyotta',
    text: 'Started a software consultancy with one partner and grew it to six to ten people. Ran the company and engineered alongside the team: project acquisition, architecture and coaching.',
  },
];
