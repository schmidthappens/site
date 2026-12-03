// Source: Martin's LinkedIn experience section (2026-12-03). Newest first.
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
    text: 'Led the modernization of core platform components and the migration to AWS, with a focus on scalability, observability and cost awareness. Shaped platform architecture and engineering culture during a company-wide reorganization. Workshops on GitHub, observability, tracing and hackathons. People lead for a team of five, up to tech lead.',
  },
  { when: 'Nov 2019 – Jan 2023', role: 'Senior Software Engineer', org: 'Europace AG, Berlin' },
  {
    when: 'Jun 2016 – Oct 2019',
    role: 'Software Architect / IT Consultant',
    org: 'itemis AG, Berlin',
    text: 'Lead software architect and agile coach for international teams. Turned tangled monoliths into modular, maintainable software. Transformation chains in the automotive industry (AUTOSAR).',
  },
  { when: 'Jul 2013 – May 2016', role: 'Research Assistant, PhD student', org: 'Humboldt-Universität zu Berlin' },
  { when: 'Jan 2012 – Jun 2013', role: 'Research Assistant, PhD student', org: 'Beuth Hochschule für Technik Berlin' },
  { when: 'Nov 2011 – May 2013', role: 'CEO', org: 'Qyotta GmbH' },
  { when: 'Feb 2011 – Dec 2011', role: 'Student Research Assistant', org: 'Graduiertenkolleg METRIK, Humboldt-Universität zu Berlin' },
  { when: 'Apr 2009 – Jan 2011', role: 'Student Research Assistant', org: 'Fraunhofer Institute for Production Systems and Design Technology IPK' },
];
