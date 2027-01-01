import { analysis, type ExplorerStory } from '../lib/filter';

export type SafeguardState = 'confirmed' | 'unverified' | 'gap';

export interface ReadinessOption {
  value: string;
  label: string;
}

export interface ReadinessCheck {
  id: string;
  short: string;
  question: string;
  why: string;
  discoveryQuestion: string;
  askWho: string;
  weight: number;
  problems: string[];
  templateSlug: string;
  templateTitle: string;
  mondayAction: string;
  fallbackIds: string[];
}

export interface VerticalEvalItem {
  id: string;
  category: string;
  rootCauseId: string;
  rootCauseLabel: string;
  test: string;
  storyId: string;
  storyTitle: string;
  tier: number;
}

export const READINESS_PATTERNS: ReadinessOption[] = [
  { value: 'agentic-workflow', label: 'Agentic workflow / automation' },
  { value: 'rag-enterprise-search', label: 'RAG / enterprise search / policy Q&A' },
  { value: 'customer-support-automation', label: 'Customer support bot / copilot' },
  { value: 'document-extraction-idp', label: 'Document extraction / IDP (PDFs, invoices)' },
  { value: 'text-to-sql-analytics', label: 'Text-to-SQL / analytics agent' },
  { value: 'legacy-code-modernization', label: 'Legacy code migration / engineering AI' },
];

export const READINESS_INDUSTRIES: ReadinessOption[] = [
  { value: 'horizontal-enterprise', label: 'Cross-industry / general enterprise' },
  { value: 'financial-services', label: 'Financial services' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'life-sciences', label: 'Life sciences & pharma' },
  { value: 'retail-ecommerce', label: 'Retail & e-commerce' },
  { value: 'insurance', label: 'Insurance' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'logistics-supply-chain', label: 'Logistics & supply chain' },
  { value: 'telecom', label: 'Telecom' },
  { value: 'defense-gov', label: 'Defense & government' },
  { value: 'legal', label: 'Legal' },
];

export const READINESS_CHECKS: ReadinessCheck[] = [
  {
    id: 'golden-eval',
    short: 'Golden eval set (30+ real cases)',
    question: 'Do you have 30+ real redacted cases (including failures & edge cases) graded in CI?',
    why: 'Testing only on clean demo inputs misses stale policies, bad extractions, and silent regressions.',
    discoveryQuestion: 'Where do 30+ real redacted tickets or edge cases live today, and who signs off on pass/fail criteria before prompt changes merge?',
    askWho: 'Ops lead & QA owner',
    weight: 18,
    problems: ['evaluation-measurement'],
    templateSlug: 'golden-eval-and-guardrail-kit',
    templateTitle: '30-Case Golden Eval & Guardrail Kit',
    mondayAction: 'Pull 30 real tickets (include 10 escalations) and convert them into binary pass/fail checks before tuning prompts.',
    fallbackIds: ['x-bytemenderai-2125973328511086939', 'braintrust-five-lessons-evals'],
  },
  {
    id: 'charter-baseline',
    short: 'Written charter & kill criteria',
    question: 'Are baseline volume/time/error metrics and Go/Kill thresholds signed by the sponsor?',
    why: 'Without an agreed baseline and decision bar, 40% automation looks like victory to engineering and failure to buyers.',
    discoveryQuestion: 'What is the current weekly volume, handle time, and error rate—and what specific metric stops the pilot if missed?',
    askWho: 'Executive sponsor',
    weight: 14,
    problems: ['stakeholder-alignment', 'pilot-scoping-pricing'],
    templateSlug: 'pilot-charter-and-decision-brief',
    templateTitle: '1-Page Pilot Charter & Decision Brief',
    mondayAction: 'Measure one normal week of queue volume, handling time, and rework, then sign a Go/Iterate/Kill date.',
    fallbackIds: ['abhinav-bhatia-fde-discovery', 'beckers-health-ai-didnt-scale'],
  },
  {
    id: 'sme-hours',
    short: 'Contracted SME grading hours',
    question: 'Is a named frontline Ops SME booked 3–5 hours/week to clarify rules and review outputs?',
    why: 'Without real operator feedback, engineers invent business rules and miss undocumented exceptions.',
    discoveryQuestion: 'Which named frontline operator (plus backup) is freed from normal queue work for 3–5 hours per week to grade real outputs?',
    askWho: 'Department manager',
    weight: 11,
    problems: ['user-adoption-change-mgmt', 'stakeholder-alignment'],
    templateSlug: 'fde-engagement-raci-matrix',
    templateTitle: 'FDE Engagement RACI Matrix',
    mondayAction: 'Put a recurring 60–90 minute weekly case-review block on the Ops SME calendar and name a backup SME.',
    fallbackIds: ['distyl-feedback-loop-eval-infrastructure', 'atlassian-ai-prototype-to-production'],
  },
  {
    id: 'acl-retrieval',
    short: 'ACL enforced inside retrieval',
    question: 'Are user permissions / tenant IDs enforced inside retrieval or tools before ranking?',
    why: 'Retrieve-then-filter RAG leaks restricted files (like compensation plans or cross-tenant records) into summaries.',
    discoveryQuestion: 'Which identity store controls document or ticket access, and how are user permissions filtered inside the query before retrieval ranking?',
    askWho: 'Security / platform engineer',
    weight: 14,
    problems: ['security-compliance-rbac'],
    templateSlug: 'ai-security-data-flow-brief',
    templateTitle: '1-Page AI Security & Data Flow Brief',
    mondayAction: 'Pass live user groups or tenant_id into the query filter before scoring; add 5 zero-leak ACL regression tests.',
    fallbackIds: ['x-ando_w-2075048886972907736', 'noma-forcedleak-agentforce-prompt-injection'],
  },
  {
    id: 'data-freshness',
    short: 'Version & layout hygiene',
    question: 'Are superseded policies filtered out and messy PDFs / hidden spreadsheets tested?',
    why: 'Outdated policy chunks and scrambled multi-column PDFs look fluent while giving dangerously outdated answers.',
    discoveryQuestion: 'Where do deprecated policies, seasonal rules, or scanned PDFs live, and how does the pipeline exclude superseded versions?',
    askWho: 'Knowledge base owner',
    weight: 11,
    problems: ['data-quality-silos', 'unstructured-documents'],
    templateSlug: 'day-1-access-and-data-checklist',
    templateTitle: 'Day-1 Access & Data Request Checklist',
    mondayAction: 'Attach effective_date/status metadata to every doc and test 5 real multi-column PDFs and superseded policies.',
    fallbackIds: ['x-accidentalai-2130287027786834208', 'x-deviantecho-2122730626461958265'],
  },
  {
    id: 'tool-verification',
    short: 'Verified tool returns & L2 gate',
    question: 'Do mutating actions verify API return IDs, use idempotency keys, and require approval?',
    why: 'Unguarded agents can falsely confirm tickets that were never created, double-write on retries, or delete production data.',
    discoveryQuestion: 'Which downstream APIs can this workflow mutate, what transaction ID proves success before replying, and what dollar or action cap is enforced in code?',
    askWho: 'Backend / integration lead',
    weight: 12,
    problems: ['hallucination-reliability', 'agent-excessive-agency'],
    templateSlug: 'autonomy-ladder-hitl-signoff',
    templateTitle: 'Autonomy Ladder & HITL Sign-Off Sheet',
    mondayAction: 'Block success confirmations until API returns a verified ID, add idempotency keys, and keep writes at L2 draft-approve.',
    fallbackIds: ['x-rarestomaa-2125129659926855695', 'zenity-pocketos-agent-database-deletion'],
  },
  {
    id: 'spend-latency',
    short: 'Hard spend cap & latency budget',
    question: 'Are gateway spend caps, max-step loop breakers, and end-to-end latency alarms live?',
    why: 'One stuck retry loop can burn $700+ in a day, and internal timers hide multi-second user waits.',
    discoveryQuestion: 'What hard daily spend ceiling, maximum retry/step limit, and p95 end-to-end latency threshold will trigger automatic fallback?',
    askWho: 'Infra / SRE owner',
    weight: 10,
    problems: ['latency-cost'],
    templateSlug: 'production-readiness-checklist',
    templateTitle: 'Production Readiness Checklist',
    mondayAction: 'Set a hard daily gateway budget cap, a 6–10 step loop breaker, and end-to-end p95 latency tracking.',
    fallbackIds: ['routing-and-guardrails-after-a-705-day-of-llm-spend', 'x-moeidsaleem-2124865561406427476'],
  },
  {
    id: 'handoff-owner',
    short: 'Named Day-2 owner & rollback',
    question: 'Is there a named internal owner, CI regression gate, and rehearsed kill-switch drill?',
    why: 'AI systems silently rot when prompts or upstream models change with nobody watching override rates.',
    discoveryQuestion: 'Who receives alerts and owns prompt/model updates 60 days after handoff, and how fast can operations revert to the manual queue?',
    askWho: 'IT / Ops director',
    weight: 10,
    problems: ['handoff-maintainability', 'production-monitoring-drift'],
    templateSlug: 'fde-handoff-runbook-packet',
    templateTitle: 'FDE Handoff Runbook Packet',
    mondayAction: 'Name the internal system owner now and schedule a customer-led kill-switch and rollback drill before launch.',
    fallbackIds: ['x-colintjarvis-2113264496512762130', 'epic-sepsis-model-falls-validation'],
  },
];

export interface ReadinessResult {
  /** Null when more than 2 safeguards remain unverified (prevents misleading 0/100 scores). */
  score: number | null;
  band:
    | 'Needs discovery before scoring'
    | 'Ready for phased rollout'
    | 'Fix gaps before shadow-to-live'
    | 'High failure risk — pause writes';
  bandHint: string;
  confirmed: ReadinessCheck[];
  unverified: ReadinessCheck[];
  gaps: ReadinessCheck[];
  /** Gaps first, then unverified — used for template & story matching. */
  missing: ReadinessCheck[];
  /** Alias for confirmed (backward compatibility). */
  passed: ReadinessCheck[];
  resolvedCount: number;
  matchedStories: ExplorerStory[];
  totalLibraryMatches: number;
  recommendedTemplates: { slug: string; title: string; reason: string }[];
}

export function statesFromCheckedSet(checkedIds: Set<string>): Record<string, SafeguardState> {
  const out: Record<string, SafeguardState> = {};
  for (const c of READINESS_CHECKS) {
    out[c.id] = checkedIds.has(c.id) ? 'confirmed' : 'unverified';
  }
  return out;
}

export function scoreReadiness(
  pattern: string,
  industry: string,
  stateInput: Record<string, SafeguardState> | Set<string>,
  stories: ExplorerStory[],
  fallbackStories: Record<string, { title: string; org: string; tier: number }>,
): ReadinessResult {
  const states: Record<string, SafeguardState> = stateInput instanceof Set
    ? statesFromCheckedSet(stateInput)
    : stateInput;

  const confirmed = READINESS_CHECKS.filter((c) => states[c.id] === 'confirmed');
  const gaps = READINESS_CHECKS.filter((c) => states[c.id] === 'gap').sort((a, b) => b.weight - a.weight);
  const unverified = READINESS_CHECKS.filter((c) => !states[c.id] || states[c.id] === 'unverified').sort((a, b) => b.weight - a.weight);
  const missing = [...gaps, ...unverified];
  const resolvedCount = confirmed.length + gaps.length;

  let score: number | null = null;
  let band: ReadinessResult['band'] = 'Needs discovery before scoring';
  let bandHint = `Not enough evidence to score yet. ${unverified.length} safeguard${unverified.length === 1 ? ' needs' : 's need'} discovery${gaps.length > 0 ? ` and ${gaps.length} gap${gaps.length === 1 ? ' is' : 's are'} flagged` : ''}.`;

  if (unverified.length <= 2 && resolvedCount > 0) {
    const resolvedWeight = [...confirmed, ...gaps].reduce((sum, c) => sum + c.weight, 0);
    const confirmedWeight = confirmed.reduce((sum, c) => sum + c.weight, 0);
    score = resolvedWeight > 0 ? Math.round((confirmedWeight / resolvedWeight) * 100) : 0;

    if (score >= 80 && gaps.length === 0) {
      band = 'Ready for phased rollout';
      bandHint = 'Strong confirmed coverage. Start with a 10% rollout, watch override rate and daily spend, and keep the kill switch ready.';
    } else if (score >= 50) {
      band = 'Fix gaps before shadow-to-live';
      bandHint = gaps.length > 0
        ? `Close the ${gaps.length} flagged gap${gaps.length === 1 ? '' : 's'} and confirm any remaining unverified items before exposing live users.`
        : 'Core safeguards look confirmed; verify the remaining items before launch.';
    } else {
      band = 'High failure risk — pause writes';
      bandHint = 'Stay at L0 read-only or L1 shadow mode. Close the flagged gaps below before exposing real users or write tools.';
    }
  } else if (gaps.length > 0) {
    bandHint = `${gaps.length} gap${gaps.length === 1 ? '' : 's'} flagged and ${unverified.length} safeguard${unverified.length === 1 ? '' : 's'} still unverified. Answer the discovery questions below before scoring.`;
  }

  const missingProblems = new Set(missing.flatMap((c) => c.problems));
  const tierBoostOf = (t: number) => (t === 1 ? 2.4 : t === 2 ? 2.0 : t === 3 ? 1.0 : t === 4 ? 0.2 : t === 5 ? -1.5 : 0);
  const tierRank = (t: number) => (t >= 1 && t <= 5 ? t : 9);

  const ranked = stories
    .map((story) => {
      let pts = 0;
      if (story.software.includes(pattern)) pts += 4;
      if (industry !== 'horizontal-enterprise') {
        if (story.industries.includes(industry)) pts += 3;
        else if (
          (industry === 'life-sciences' && story.industries.includes('healthcare')) ||
          (industry === 'healthcare' && story.industries.includes('life-sciences'))
        ) pts += 1.5;
      }
      for (const p of story.problems) {
        if (missingProblems.has(p)) pts += 2;
      }
      if (pts === 0) return null;
      const g = analysis(story);
      const fixBoost = g?.fixes.some((f) => f.implemented)
        ? (story.tier === 1 || story.tier === 2 ? 1.2 : story.tier === 3 ? 0.6 : story.tier === 4 ? 0.2 : 0)
        : 0;
      return { story, pts: pts + tierBoostOf(story.tier) + fixBoost, cluster: g?.cluster ?? story.id };
    })
    .filter((x): x is { story: ExplorerStory; pts: number; cluster: string } => x !== null)
    .sort((a, b) =>
      b.pts - a.pts ||
      tierRank(a.story.tier) - tierRank(b.story.tier) ||
      (a.story.id < b.story.id ? -1 : a.story.id > b.story.id ? 1 : 0),
    );

  const seenClusters = new Set<string>();
  let matchedStories: ExplorerStory[] = [];
  for (const r of ranked) {
    if (seenClusters.has(r.cluster)) continue;
    seenClusters.add(r.cluster);
    matchedStories.push(r.story);
    if (matchedStories.length >= 6) break;
  }
  if (matchedStories.length === 0 && missing.length > 0) {
    const seen = new Set<string>();
    const out: ExplorerStory[] = [];
    for (const check of missing) {
      for (const id of check.fallbackIds) {
        if (seen.has(id) || out.length >= 6) continue;
        const meta = fallbackStories[id];
        if (!meta) continue;
        seen.add(id);
        out.push({
          id,
          title: meta.title,
          org: meta.org,
          author: meta.org,
          date: '',
          summary: '',
          tier: (meta.tier >= 1 && meta.tier <= 5 ? meta.tier : 0) as ExplorerStory['tier'],
          source: 'case-study',
          industries: [industry],
          problems: check.problems,
          software: [pattern],
          phases: [],
        });
      }
    }
    matchedStories = out;
  }

  const seenTemplates = new Set<string>();
  const recommendedTemplates: { slug: string; title: string; reason: string }[] = [];
  for (const check of missing) {
    if (seenTemplates.has(check.templateSlug)) continue;
    seenTemplates.add(check.templateSlug);
    recommendedTemplates.push({
      slug: check.templateSlug,
      title: check.templateTitle,
      reason: check.short,
    });
  }

  const totalLibraryMatches = stories.filter(
    (s) => s.software.includes(pattern) && (industry === 'horizontal-enterprise' || s.industries.includes(industry)),
  ).length;

  return {
    score,
    band,
    bandHint,
    confirmed,
    unverified,
    gaps,
    missing,
    passed: confirmed,
    resolvedCount,
    matchedStories,
    totalLibraryMatches,
    recommendedTemplates,
  };
}

export function buildPremortemMarkdown(opts: {
  project: string;
  patternLabel: string;
  industryLabel: string;
  result: ReadinessResult;
  shareUrl: string;
  evalTests?: VerticalEvalItem[];
}): string {
  const { project, patternLabel, industryLabel, result, shareUrl, evalTests } = opts;
  const scoreLine = result.score !== null
    ? `${result.score}/100 (based on ${result.resolvedCount} of ${READINESS_CHECKS.length} resolved) — ${result.band}`
    : `Not scored yet (${result.confirmed.length} confirmed, ${result.unverified.length} unverified, ${result.gaps.length} gap flagged)`;

  const lines = [
    `# Deployment Review: ${project.trim() || patternLabel}`,
    '',
    `- **Pattern:** ${patternLabel}`,
    `- **Industry:** ${industryLabel}`,
    `- **Coverage:** ${scoreLine}`,
    `- **Assessment:** ${result.bandHint}`,
    `- **Interactive link:** ${shareUrl}`,
    '',
  ];
  if (result.gaps.length > 0) {
    lines.push('## Gaps flagged ([!])', '');
    for (const c of result.gaps) {
      lines.push(`- [!] **${c.short}** — ${c.mondayAction} ([Template](https://fdestories.com/templates/${c.templateSlug}.md))`);
    }
    lines.push('');
  }
  if (result.unverified.length > 0) {
    lines.push('## Unverified — discovery questions ([?])', '');
    for (const c of result.unverified) {
      lines.push(`- [?] **${c.short}** (Ask: ${c.askWho}) — ${c.discoveryQuestion}`);
    }
    lines.push('');
  }
  if (result.confirmed.length > 0) {
    lines.push('## Confirmed safeguards ([x])', '');
    for (const c of result.confirmed) {
      lines.push(`- [x] ${c.short}`);
    }
    lines.push('');
  }
  if (result.matchedStories.length > 0) {
    lines.push('## Matching war stories from FDE Stories', '');
    for (const s of result.matchedStories) {
      const tier = s.tier ? `T${s.tier}` : 'Unrated';
      lines.push(`- [${s.title}](https://fdestories.com/stories/${s.id}.md) — ${s.org} (${tier})`);
    }
    lines.push('');
  }
  if (evalTests && evalTests.length > 0) {
    lines.push('## Suggested eval starting points (public postmortems)', '');
    for (const ev of evalTests) {
      lines.push(`- [ ] **${ev.id}** (${ev.rootCauseLabel}): ${ev.test} — [source](https://fdestories.com/stories/${ev.storyId}.md)`);
    }
    lines.push('');
  }
  lines.push('---', 'Generated by https://fdestories.com/readiness (CC BY 4.0).');
  return lines.join('\n');
}
