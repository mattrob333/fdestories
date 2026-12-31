import { READINESS_CHECKS, READINESS_INDUSTRIES, READINESS_PATTERNS } from '../data/readiness';
import type { ExplorerStory } from './filter';
import { canonicalPlatform, stackSignals } from './stack-resolver';

export interface PasteExample {
  label: string;
  text: string;
}

export const PASTE_EXAMPLES: PasteExample[] = [
  {
    label: 'Healthcare RAG',
    text: 'Hospital clinic internal RAG over 2,000 policy PDFs and clinical notes in SharePoint. Nurses ask about current dosing and intake policies. Need tenant RBAC and no stale 2021 rules leaking; we do not have a golden eval set or contracted SME hours yet.',
  },
  {
    label: 'NetSuite close agent',
    text: 'Finance month-end close automation agent touching NetSuite and Slack for a mid-market CFO team. Should reconcile invoices and draft journal entries. Worried about hallucinated numbers, unverified writes, and missing spend caps; no named Day-2 owner yet.',
  },
  {
    label: 'Voice claims bot',
    text: 'Insurance claims intake voice AI agent answering inbound calls and creating Zendesk tickets. Customers report long pauses and false ticket confirmations. Have a basic sandbox but no latency alarms, rollback drill, or kill switch.',
  },
];

const PATTERN_SLUGS = new Set(READINESS_PATTERNS.map((p) => p.value));

const SAFEGUARD_RULES: Record<string, RegExp> = {
  'golden-eval': /\b(golden (?:eval|set|dataset)|eval(?:uation)? harness|ci evals?|regression suite|30\+? (?:cases|tickets|examples)|benchmark set)\b/i,
  'charter-baseline': /\b(signed charter|pilot charter|go\/(?:no[- ]?go|kill)|kill criteria|baseline metric|baseline measured|sponsor signed)\b/i,
  'sme-hours': /\b(sme (?:hours|booked|committed|review)|subject matter expert.{0,20}(?:hour|week|booked|assigned)|ops lead.{0,20}review)\b/i,
  'acl-retrieval': /\b(acl(?:s)? enforced|rbac enforced|pre[- ]retrieval filter|tenant isolation|row[- ]level security|permissions? (?:inside|before) retrieval)\b/i,
  'data-freshness': /\b(version(?:ed|ing) (?:polic|doc|wiki)|effective[_ ]date|superseded.{0,15}filtered|layout[- ]aware|freshness pipeline)\b/i,
  'tool-verification': /\b(idempotenc|tool[- ]return guard|verify.{0,15}api return|human[- ]in[- ]the[- ]loop|hitl approval|draft[- ]approve|l2 approval)\b/i,
  'spend-latency': /\b(spend cap|budget cap|rate limit|loop breaker|max[- ]steps?|p95 latency|latency alarm|cost alert)\b/i,
  'handoff-owner': /\b(day[- ]?2 owner|named owner|internal owner|kill switch|rollback drill|runbook.{0,15}(?:ready|tested|live))\b/i,
};

const NEGATION_RE = /\b(no|not|never|none|missing|lack|lacks|lacking|without|need|needs|worried|concern|concerns|haven't|havent|don't|dont|skip|skipped|todo|tbd|yet|absent|unverified|zero)\b/i;

const PROBLEM_RULES: { slug: string; re: RegExp }[] = [
  { slug: 'evaluation-measurement', re: /\b(eval\w*|baseline|benchmark|regress\w*|grade|grading|metric|accuracy|golden set|test cases?)\b/i },
  { slug: 'security-compliance-rbac', re: /\b(rbac|acl|permission|tenant|leak\w*|security|infosec|hipaa|soc ?2|pii|compliance|role filter|access control)\b/i },
  { slug: 'data-quality-silos', re: /\b(stale|outdated|202[0-4]|silo\w*|dirty data|duplicate|superseded|version\w*|spreadsheet|nulls?|schema|data hygiene)\b/i },
  { slug: 'hallucination-reliability', re: /\b(hallucinat\w*|invent\w*|wrong answer|false confirm\w*|ungrounded|fabricat\w*|unreliable|made up|citation)\b/i },
  { slug: 'latency-cost', re: /\b(latenc\w*|slow|pause\w*|timeout|spend|cost|budget|token|bill\w*|expensive|loop\w*)\b/i },
  { slug: 'agent-excessive-agency', re: /\b(delete\w*|write[- ]?back|unverified write|double[- ]?write|mutat\w*|production data|approval|hitl|rollback|kill switch|rogue)\b/i },
  { slug: 'unstructured-documents', re: /\b(pdf|ocr|scanned|multi[- ]column|tables?|layout|invoices?|forms?|handwrit\w*)\b/i },
  { slug: 'handoff-maintainability', re: /\b(handoff|day[- ]?2|owner|runbook|maintain\w*|roll[- ]?off|bus factor|after launch)\b/i },
  { slug: 'production-monitoring-drift', re: /\b(drift|monitor\w*|observ\w*|alarm|alert|override|dashboard|silent fail\w*)\b/i },
  { slug: 'stakeholder-alignment', re: /\b(sponsor|stakeholder|scope|charter|alignment|executive|buyer|roi|adoption)\b/i },
];

const STOP_WORDS = new Set([
  'that', 'this', 'with', 'from', 'into', 'over', 'about', 'have', 'does', 'need', 'needs', 'want', 'wants',
  'will', 'would', 'should', 'could', 'they', 'them', 'their', 'team', 'teams', 'using', 'used', 'build',
  'building', 'like', 'some', 'more', 'most', 'very', 'just', 'also', 'when', 'where', 'what', 'which',
  'without', 'before', 'after', 'still', 'haven', 'havent', 'dont', 'never', 'none', 'missing', 'worried',
  'internal', 'company', 'client', 'project', 'system', 'systems', 'data', 'enterprise', 'users', 'customers',
]);

export interface MatchedPlatform {
  slug: string;
  label: string;
}

export interface ParsedPasteContext {
  projectLabel: string;
  industry: string;
  industryLabel: string;
  pattern: string;
  patternLabel: string;
  platforms: MatchedPlatform[];
  confirmedCheckIds: string[];
  gapCheckIds: string[];
  /** Backward-compatible alias for confirmedCheckIds. */
  presentCheckIds: string[];
  riskProblems: string[];
  matchedStories: ExplorerStory[];
  totalMatches: number;
  recommendedTemplates: { slug: string; title: string; reason: string }[];
}

function industryLabelOf(slug: string): string {
  return READINESS_INDUSTRIES.find((i) => i.value === slug)?.label ?? 'Cross-industry / general enterprise';
}

function patternLabelOf(slug: string): string {
  return READINESS_PATTERNS.find((p) => p.value === slug)?.label ?? 'Agentic workflow / automation';
}

function extractProjectLabel(rawText: string): string {
  const firstLine = rawText
    .split(/\r?\n/)
    .map((line) => line.replace(/^[\s>#*\-•"']+/, '').replace(/["']+$/, '').trim())
    .find(Boolean);
  if (!firstLine) return '';
  return firstLine.length <= 72 ? firstLine : `${firstLine.slice(0, 69).trimEnd()}…`;
}

export function parsePastedContext(rawText: string, stories: ExplorerStory[] = []): ParsedPasteContext {
  const text = rawText.trim();
  if (!text) {
    return {
      projectLabel: '',
      industry: 'horizontal-enterprise',
      industryLabel: industryLabelOf('horizontal-enterprise'),
      pattern: 'agentic-workflow',
      patternLabel: patternLabelOf('agentic-workflow'),
      platforms: [],
      confirmedCheckIds: [],
      gapCheckIds: [],
      presentCheckIds: [],
      riskProblems: [],
      matchedStories: [],
      totalMatches: 0,
      recommendedTemplates: [],
    };
  }

  const lower = text.toLowerCase();
  const signals = stackSignals(text);
  const bestIndustry = signals.industry ?? 'horizontal-enterprise';
  const bestPattern = signals.pattern ?? 'agentic-workflow';

  // Platform matching (aliases + live corpus software slugs excluding generic pattern slugs)
  const platforms: MatchedPlatform[] = [];
  const seenPlat = new Set<string>();
  for (const alias of signals.platforms) {
    if (!seenPlat.has(alias.slug)) {
      seenPlat.add(alias.slug);
      platforms.push({ slug: alias.slug, label: alias.label });
    }
    if (platforms.length >= 6) break;
  }
  if (platforms.length < 6 && stories.length > 0) {
    const dynamicSlugs = new Set<string>();
    for (const s of stories) {
      for (const sw of s.software) {
        if (!PATTERN_SLUGS.has(sw) && !seenPlat.has(sw) && sw.length >= 4) dynamicSlugs.add(sw);
      }
    }
    for (const slug of dynamicSlugs) {
      const phrase = slug.replace(/-/g, ' ');
      if (lower.includes(phrase) || (slug.length >= 5 && lower.includes(slug))) {
        seenPlat.add(slug);
        platforms.push({
          slug,
          label: phrase.replace(/\b\w/g, (ch) => ch.toUpperCase()),
        });
      }
      if (platforms.length >= 6) break;
    }
  }

  // Negation-aware safeguard detection per sentence/clause: confirmed vs gap vs unverified
  const clauses = text.split(/[.!?\n;]+/).map((c) => c.trim()).filter(Boolean);
  const confirmedCheckIds: string[] = [];
  const gapCheckIds: string[] = [];
  for (const check of READINESS_CHECKS) {
    const rule = SAFEGUARD_RULES[check.id];
    if (!rule) continue;
    const matching = clauses.filter((clause) => rule.test(clause));
    if (matching.length === 0) continue;
    const hasConfirmed = matching.some((clause) => !NEGATION_RE.test(clause));
    if (hasConfirmed) confirmedCheckIds.push(check.id);
    else gapCheckIds.push(check.id);
  }
  const presentCheckIds = confirmedCheckIds;

  // Risk problem mapping
  const riskProblems: string[] = [];
  for (const rule of PROBLEM_RULES) {
    if (rule.re.test(text)) riskProblems.push(rule.slug);
  }

  // Significant keyword tokens for fuzzy story overlap
  const tokens = [...new Set(
    lower
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !STOP_WORDS.has(w)),
  )].slice(0, 20);

  const platSlugs = new Set(platforms.flatMap(({ slug }) => [slug, canonicalPlatform(slug)]));
  const riskSet = new Set(riskProblems);

  const scored = stories
    .map((story) => {
      let pts = 0;
      for (const sw of story.software) {
        if (platSlugs.has(sw)) pts += 5;
      }
      if (story.software.includes(bestPattern)) pts += 4;
      if (bestIndustry !== 'horizontal-enterprise' && story.industries.includes(bestIndustry)) pts += 3;
      for (const p of story.problems) {
        if (riskSet.has(p)) pts += 2.5;
      }
      if (tokens.length > 0) {
        const hay = `${story.title} ${story.summary} ${story.org}`.toLowerCase();
        let overlap = 0;
        for (const tok of tokens) {
          if (hay.includes(tok)) overlap += 1.5;
          if (overlap >= 6) break;
        }
        pts += overlap;
      }
      if (pts < 3) return null;
      const tierBoost = story.tier === 1 || story.tier === 2 ? 1.2 : story.tier === 3 ? 0.6 : 0;
      return { story, pts: pts + tierBoost };
    })
    .filter((x): x is { story: ExplorerStory; pts: number } => x !== null)
    .sort((a, b) => b.pts - a.pts);

  const matchedStories = scored.slice(0, 6).map((x) => x.story);

  // Recommend up to 3 templates prioritizing missing checks matching detected risk problems
  const seenTpl = new Set<string>();
  const recommendedTemplates: { slug: string; title: string; reason: string }[] = [];
  const presentSet = new Set(presentCheckIds);
  const candidateChecks = READINESS_CHECKS
    .filter((c) => !presentSet.has(c.id))
    .slice()
    .sort((a, b) => {
      const aHit = a.problems.some((p) => riskSet.has(p)) ? 1 : 0;
      const bHit = b.problems.some((p) => riskSet.has(p)) ? 1 : 0;
      return bHit - aHit || b.weight - a.weight;
    });

  for (const check of candidateChecks) {
    if (seenTpl.has(check.templateSlug)) continue;
    seenTpl.add(check.templateSlug);
    recommendedTemplates.push({
      slug: check.templateSlug,
      title: check.templateTitle,
      reason: check.short,
    });
    if (recommendedTemplates.length >= 3) break;
  }

  return {
    projectLabel: extractProjectLabel(text),
    industry: bestIndustry,
    industryLabel: industryLabelOf(bestIndustry),
    pattern: bestPattern,
    patternLabel: patternLabelOf(bestPattern),
    platforms,
    confirmedCheckIds,
    gapCheckIds,
    presentCheckIds,
    riskProblems,
    matchedStories,
    totalMatches: scored.length,
    recommendedTemplates,
  };
}
