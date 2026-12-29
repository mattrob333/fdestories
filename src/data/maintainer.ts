export const SITE = {
  name: 'FDE Stories',
  url: 'https://fdestories.com',
  repo: 'https://github.com/mattrob333/fdestories',
  issues: 'https://github.com/mattrob333/fdestories/issues/new',
  maintainer: 'Matt Roberson',
  tier4: 'https://tier4intelligence.com',
  dutygraph: 'https://dutygraph.com',
  description:
    'Marketing snake oil and bullshit filtered out. Real enterprise AI deployment stories from forward-deployed engineers—source-linked and evidence-graded.',
} as const;

export type MaintainerGroup = 'ownership' | 'delivery';

const OWNERSHIP = new Set([
  'stakeholder-alignment',
  'user-adoption-change-mgmt',
  'scope-creep',
  'workflow-orchestration',
  'handoff-maintainability',
  'semantic-business-logic',
  'pilot-scoping-pricing',
  'agent-excessive-agency',
  'audit-evidence-governance',
]);

/**
 * The card follows the story's first problem type. Every problem type outside the
 * ownership group belongs to delivery, so the first tag settles it.
 */
export function maintainerGroup(problemTypes: string[]): MaintainerGroup {
  const first = problemTypes[0];
  return first && OWNERSHIP.has(first) ? 'ownership' : 'delivery';
}

export const MAINTAINER_COPY: Record<MaintainerGroup, { text: string; lead: 'dutygraph' | 'tier4' }> = {
  ownership: {
    text: 'Problems like this often start with work nobody has written down. DutyGraph maps who does what in your company, so you can see the work before you automate it.',
    lead: 'dutygraph',
  },
  delivery: {
    text: 'Tier4 Intelligence works on operational problems like this one, using AI and automation. It also publishes this library.',
    lead: 'tier4',
  },
};

export function maintainerLink(site: 'dutygraph' | 'tier4', campaign: string, content: string): string {
  const base = site === 'dutygraph' ? SITE.dutygraph : SITE.tier4;
  const q = new URLSearchParams({
    utm_source: 'fdestories',
    utm_medium: 'referral',
    utm_campaign: campaign,
    utm_content: content,
  });
  return `${base}/?${q.toString()}`;
}

export interface MaintainerTool {
  name: string;
  description: string;
  href: string;
}

const toolUrl = (url: string, content: string) => {
  const q = new URLSearchParams({
    utm_source: 'fdestories',
    utm_medium: 'referral',
    utm_campaign: 'tools_nav',
    utm_content: content,
  });
  return `${url}?${q.toString()}`;
};

export const MAINTAINER_TOOLS: MaintainerTool[] = [
  {
    name: 'DutyGraph',
    description: 'Maps who does what in your company so you see the work before you automate it.',
    href: toolUrl('https://dutygraph.com/', 'dutygraph'),
  },
  {
    name: 'Agent Operator ID',
    description: 'Company-issued license to operate AI agents, scoped to role and task.',
    href: toolUrl('https://tier4intelligence.com/agent-operator-id/', 'agent_operator_id'),
  },
  {
    name: 'DutyGraph Governed Agents',
    description: 'Named owners, identity records, and pre-launch governance for enterprise agents.',
    href: toolUrl('https://dutygraph.com/governed-agents/', 'governed_agents'),
  },
  {
    name: 'DutyGraph Agent Board',
    description: 'Track proposed agents, assign owners, and export governance rule files.',
    href: toolUrl('https://dutygraph.com/agent-board/', 'agent_board'),
  },
  {
    name: 'Tier 4 Intelligence',
    description: 'B2B AI transformation and forward-deployed delivery for operational problems.',
    href: toolUrl('https://tier4intelligence.com/', 'tier4'),
  },
];
