import assert from 'node:assert/strict';
import type { ExplorerStory } from '../src/lib/filter';
import { PASTE_EXAMPLES, parsePastedContext } from '../src/lib/paste-matcher';

const SAMPLE_STORIES: ExplorerStory[] = [
  {
    id: 'clinic-stale-rag',
    title: 'Dental clinic replaced stale RAG with versioned wiki',
    org: 'AcciDentalAI',
    author: 'AcciDentalAI',
    date: '2026-12-20',
    summary: 'Served a 2021 rule for a 2024 clinical policy question in SharePoint RAG.',
    tier: 2,
    source: 'x-post',
    industries: ['healthcare'],
    problems: ['data-quality-silos', 'hallucination-reliability'],
    software: ['sharepoint', 'rag-enterprise-search'],
    phases: ['production-rollout'],
  },
  {
    id: 'netsuite-close',
    title: 'Controller caught broken checks in NetSuite close agent',
    org: 'BooksAndBotsAI',
    author: 'BooksAndBotsAI',
    date: '2026-12-18',
    summary: 'Month-end close automation using Claude skills and NetSuite audit verification.',
    tier: 2,
    source: 'x-post',
    industries: ['financial-services'],
    problems: ['evaluation-measurement', 'agent-excessive-agency'],
    software: ['netsuite', 'claude', 'agentic-workflow'],
    phases: ['evaluation-hardening'],
  },
  {
    id: 'voice-claims',
    title: 'Voice AI latency dropped from 2.1s to 900ms',
    org: 'VoiceOps',
    author: 'VoiceOps',
    date: '2026-12-15',
    summary: 'Inbound support calls creating Zendesk tickets with stereo latency tracing.',
    tier: 2,
    source: 'x-post',
    industries: ['insurance'],
    problems: ['latency-cost', 'hallucination-reliability'],
    software: ['zendesk', 'voice-ai', 'customer-support-automation'],
    phases: ['production-rollout'],
  },
];

// 1. Empty input
const empty = parsePastedContext('   ', SAMPLE_STORIES);
assert.equal(empty.matchedStories.length, 0);
assert.equal(empty.totalMatches, 0);
assert.equal(empty.industry, 'horizontal-enterprise');

// 2. Healthcare RAG with negated safeguards
const hc = parsePastedContext(PASTE_EXAMPLES[0]!.text, SAMPLE_STORIES);
assert.equal(hc.industry, 'healthcare');
assert.equal(hc.pattern, 'rag-enterprise-search');
assert.ok(hc.platforms.some((p) => p.slug === 'sharepoint'), 'Expected SharePoint platform');
assert.ok(!hc.presentCheckIds.includes('golden-eval'), 'Negated golden eval must NOT count as present');
assert.ok(!hc.presentCheckIds.includes('sme-hours'), 'Negated SME hours must NOT count as present');
assert.ok(hc.gapCheckIds.includes('golden-eval'), 'Negated golden eval should be flagged as a gap');
assert.ok(hc.gapCheckIds.includes('sme-hours'), 'Negated SME hours should be flagged as a gap');
assert.ok(!hc.gapCheckIds.includes('spend-latency'), 'Unmentioned safeguard must remain unverified');
assert.ok(hc.riskProblems.includes('security-compliance-rbac'), 'Expected RBAC risk');
assert.equal(hc.matchedStories[0]?.id, 'clinic-stale-rag', 'Healthcare SharePoint RAG should rank first');

// 3. Confirmed safeguards DO count when not negated
const confirmed = parsePastedContext(
  'We already have a golden eval set running in CI. Signed charter with baseline metrics and kill criteria. RBAC enforced inside retrieval before ranking. Named Day-2 owner handles rollback drills.',
  SAMPLE_STORIES,
);
assert.ok(confirmed.presentCheckIds.includes('golden-eval'));
assert.ok(confirmed.presentCheckIds.includes('charter-baseline'));
assert.ok(confirmed.presentCheckIds.includes('acl-retrieval'));
assert.ok(confirmed.presentCheckIds.includes('handoff-owner'));
assert.ok(!confirmed.presentCheckIds.includes('spend-latency'));

// 4. NetSuite close agent
const ns = parsePastedContext(PASTE_EXAMPLES[1]!.text, SAMPLE_STORIES);
assert.equal(ns.industry, 'financial-services');
assert.equal(ns.pattern, 'agentic-workflow');
assert.ok(ns.platforms.some((p) => p.slug === 'netsuite'));
assert.ok(ns.platforms.some((p) => p.slug === 'slack'));
assert.equal(ns.matchedStories[0]?.id, 'netsuite-close');

// 5. Voice claims bot
const vc = parsePastedContext(PASTE_EXAMPLES[2]!.text, SAMPLE_STORIES);
assert.equal(vc.industry, 'insurance');
assert.equal(vc.pattern, 'customer-support-automation');
assert.ok(vc.platforms.some((p) => p.slug === 'zendesk'));
assert.equal(vc.matchedStories[0]?.id, 'voice-claims');
assert.ok(vc.recommendedTemplates.length === 3);

// 6. Causal graph ranking: T1/T2 with reported cause + implemented fix beats keyword-rich T5
const causalCorpus: ExplorerStory[] = [
  {
    id: 't5-noise',
    title: 'SharePoint Copilot leak leak leak RBAC permissions',
    org: 'RandomBlog',
    author: 'RandomBlog',
    date: '2026-12-28',
    summary: 'Speculative SharePoint Copilot permissions RBAC leak post.',
    tier: 5,
    source: 'x-post',
    industries: ['horizontal-enterprise'],
    problems: ['security-compliance-rbac'],
    software: ['microsoft-sharepoint', 'microsoft-copilot-studio', 'microsoft-365-copilot', 'rag-enterprise-search'],
    phases: ['prototype-poc'],
  },
  {
    id: 't1-real-a',
    title: 'Pre-retrieval ACL gate for enterprise search',
    org: 'EnterpriseA',
    author: 'EnterpriseA',
    date: '2026-12-20',
    summary: 'Fixed SharePoint permission leaks with pre-retrieval filtering.',
    tier: 1,
    source: 'paper',
    industries: ['horizontal-enterprise'],
    problems: ['security-compliance-rbac'],
    software: ['microsoft-sharepoint', 'microsoft-copilot-studio', 'rag-enterprise-search'],
    phases: ['production-rollout'],
    g: {
      status: 'extracted',
      cluster: 'shared-cluster-1',
      severity: 'critical',
      detect: 'security-governance',
      causes: [{ id: 'post-retrieval-acl-leak', reported: true }],
      fixes: [{ id: 'pre-retrieval-acl-filtering', level: 'deterministic', implemented: true }],
      evals: 2,
      glue: 1,
    },
  },
  {
    id: 't1-real-a-dup',
    title: 'Follow-up writeup of the same ACL gate',
    org: 'EnterpriseA',
    author: 'EnterpriseA',
    date: '2026-12-21',
    summary: 'Duplicate report for the same deployment.',
    tier: 2,
    source: 'case-study',
    industries: ['horizontal-enterprise'],
    problems: ['security-compliance-rbac'],
    software: ['microsoft-sharepoint', 'microsoft-copilot-studio', 'rag-enterprise-search'],
    phases: ['production-rollout'],
    g: {
      status: 'extracted',
      cluster: 'shared-cluster-1',
      severity: 'critical',
      detect: 'security-governance',
      causes: [{ id: 'post-retrieval-acl-leak', reported: true }],
      fixes: [{ id: 'pre-retrieval-acl-filtering', level: 'deterministic', implemented: true }],
      evals: 2,
      glue: 0,
    },
  },
  {
    id: 't2-real-b',
    title: 'Least-privilege scoping for Copilot agents',
    org: 'EnterpriseB',
    author: 'EnterpriseB',
    date: '2026-12-19',
    summary: 'Enforced RBAC and Purview sensitivity labels before retrieval.',
    tier: 2,
    source: 'engineering-blog',
    industries: ['horizontal-enterprise'],
    problems: ['security-compliance-rbac'],
    software: ['microsoft-sharepoint', 'microsoft-purview', 'rag-enterprise-search'],
    phases: ['security-governance'],
    g: {
      status: 'extracted',
      cluster: 'cluster-b',
      severity: 'high',
      detect: 'security-governance',
      causes: [{ id: 'post-retrieval-acl-leak', reported: true }],
      fixes: [{ id: 'pre-retrieval-acl-filtering', level: 'deterministic', implemented: true }],
      evals: 1,
      glue: 0,
    },
  },
];

const causalMatch = parsePastedContext(
  'Internal RAG over SharePoint using Copilot and Microsoft Purview sensitivity labels; worried about ACL leaks and RBAC permissions.',
  causalCorpus,
);
assert.ok(causalMatch.detectedCauses.some((c) => c.id === 'post-retrieval-acl-leak'));
assert.deepEqual(
  causalMatch.matchedStories.slice(0, 2).map((s) => s.id).sort(),
  ['t1-real-a', 't2-real-b'],
  'T1/T2 reported+implemented must outrank dual-tagged T5 noise',
);
assert.ok(!causalMatch.matchedStories.some((s) => s.id === 't1-real-a-dup'), 'Second copy in same cluster excluded');
assert.equal(causalMatch.totalMatches, 3, 'totalMatches must count unique clusters');
const t5Idx = causalMatch.matchedStories.findIndex((s) => s.id === 't5-noise');
assert.ok(t5Idx === -1 || t5Idx >= 2, 'T5 noise must rank below T1/T2 matches');

// 7. Non-hijack industry checks (SOX / invoice reconciliation must NOT force financial-services)
const ls = parsePastedContext(
  'Global pharma supply chain track-and-trace team reconciling invoices across SAP and FDA serialization workflows.',
  SAMPLE_STORIES,
);
assert.equal(ls.industry, 'life-sciences');
assert.ok(ls.platforms.some((p) => p.slug === 'sap'));

const mfg = parsePastedContext(
  'Industrial manufacturing plant distributor auditing SOX segregation of duties and non-human identity offboarding in Saviynt and Copilot Studio.',
  SAMPLE_STORIES,
);
assert.equal(mfg.industry, 'manufacturing');
assert.ok(mfg.detectedCauses.some((c) => c.id === 'over-broad-agent-permissions'));
assert.ok(mfg.platforms.some((p) => p.slug === 'microsoft-copilot-studio'));
assert.ok(!mfg.platforms.some((p) => p.slug === 'copilot'), 'Specific Copilot Studio must suppress umbrella copilot');

// 8. M2: Confirmed safeguards suppress matching negative causes
const negatedCauses = parsePastedContext(
  'We have RBAC enforced inside retrieval, a golden eval set running in CI, kill switch tested, rollback drilled, and a named Day-2 owner.',
  SAMPLE_STORIES,
);
assert.ok(!negatedCauses.detectedCauses.some((c) => c.id === 'missing-offline-evals'));
assert.ok(!negatedCauses.detectedCauses.some((c) => c.id === 'missing-day2-ownership-and-rollback'));
assert.ok(!negatedCauses.detectedCauses.some((c) => c.id === 'post-retrieval-acl-leak'));

// 9. L6: Dynamic slug word boundary & denylist
const lin = parsePastedContext('Linear progression of model steps', [
  { ...SAMPLE_STORIES[0]!, id: 'lin-story', software: ['linear', 'agentic-workflow'] },
]);
assert.ok(!lin.platforms.some((p) => p.slug === 'linear'), 'Denylisted linear must not match prose');

// 10. H3: Jira + Atlassian does not double-record umbrella
const atl = parsePastedContext('Atlassian Jira workflow rollout', SAMPLE_STORIES);
assert.ok(atl.platforms.some((p) => p.slug === 'jira'));
assert.ok(!atl.platforms.some((p) => p.slug === 'atlassian'), 'Jira must suppress Atlassian umbrella');

console.log('test_paste_matcher: all assertions passed');
