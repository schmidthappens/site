// The toolbox: languages, platforms, tools and leadership practices Martin works with. Shown on home and the CV.
// Only what his CV, LinkedIn, repos or day-to-day setup back up. Tone sets the pin colour.
export type StackGroup = { title: string; tone: 'code' | 'cloud' | 'trust' | 'ai'; items: string[] };

export const stack: StackGroup[] = [
  { title: 'Languages and frameworks', tone: 'code', items: ['Java', 'Spring Boot', 'TypeScript', 'Node.js', 'Python'] },
  { title: 'Cloud and delivery', tone: 'cloud', items: ['AWS', 'AWS CDK', 'Terraform', 'Kubernetes', 'GitHub Actions', 'TeamCity'] },
  { title: 'Identity and observability', tone: 'trust', items: ['Keycloak', 'OAuth 2.0', 'OpenID Connect', 'OpenTelemetry'] },
  { title: 'Leadership', tone: 'trust', items: ['1:1s and growth talks', 'Coaching', 'Team building', 'Recruiting and hiring', 'OKRs (objectives and key results)'] },
  { title: 'AI and agents', tone: 'ai', items: ['Claude Code', 'Model Context Protocol', 'Amazon Bedrock'] },
  // industries worked in: Europace (fintech), itemis clients (automotive, insurance), Qyotta (telecommunications)
  { title: 'Industries', tone: 'trust', items: ['Fintech and mortgage lending', 'Automotive', 'Insurance', 'Telecommunications'] },
];
