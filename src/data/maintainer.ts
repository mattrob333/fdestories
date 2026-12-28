export const SITE = {
  name: 'FDE Stories',
  url: 'https://fdestories.com',
  repo: 'https://github.com/mattrob333/fdestories',
  issues: 'https://github.com/mattrob333/fdestories/issues/new',
  maintainer: 'Matt Roberson',
  tier4: 'https://tier4intelligence.com',
  dutygraph: 'https://dutygraph.com',
  description:
    'Accounts from forward-deployed engineers and the teams around them. Every story links to its source and shows how strong the evidence is. Free and open source.',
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
