// The toolbox: languages, platforms and tools Martin works with. Shown on home and the CV.
// Only what his CV, LinkedIn, repos or day-to-day setup back up. Tone sets the pin colour.
export type StackGroup = { title: string; tone: 'code' | 'cloud' | 'trust' | 'ai'; items: string[] };

export const stack: StackGroup[] = [
  { title: 'Languages', tone: 'code', items: ['Java', 'TypeScript', 'Python', 'JavaScript'] },
  { title: 'Frameworks and build', tone: 'code', items: ['Spring Boot', 'Maven', 'Node.js', 'Astro'] },
  { title: 'Cloud and platform', tone: 'cloud', items: ['AWS', 'AWS CDK', 'Terraform', 'Kubernetes'] },
  { title: 'Delivery', tone: 'cloud', items: ['GitHub Actions', 'TeamCity', 'Git'] },
  { title: 'Identity and observability', tone: 'trust', items: ['Keycloak', 'OAuth 2.0', 'OpenID Connect', 'OpenTelemetry'] },
  { title: 'AI and agents', tone: 'ai', items: ['Claude Code', 'Model Context Protocol', 'Agent skills', 'Amazon Bedrock'] },
  // industries worked in: Europace (fintech), itemis clients (automotive, insurance), Qyotta (telecommunications)
  { title: 'Industries', tone: 'trust', items: ['Fintech and mortgage lending', 'Automotive', 'Insurance', 'Telecommunications'] },
];
