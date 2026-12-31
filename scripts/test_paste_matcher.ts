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

console.log('test_paste_matcher: all assertions passed');
