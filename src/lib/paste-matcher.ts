import { READINESS_CHECKS, READINESS_INDUSTRIES, READINESS_PATTERNS } from '../data/readiness';
import { analysis, type ExplorerStory } from './filter';
import { CAUSE_LABELS, canonicalPlatforms, detectCauses, stackSignals } from './stack-resolver';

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
const DYNAMIC_SLUG_DENYLIST = new Set(['linear', 'harvey']);
const UBIQUITOUS_LLM_FAMILIES = new Set(['claude', 'openai', 'google-gemini']);
const TOKEN_PLATFORM_NOISE = new Set(['studio', 'microsoft', 'google', 'amazon']);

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

const CONFIRMED_SAFEGUARD_TO_CAUSES: Record<string, string[]> = {
  'golden-eval': ['missing-offline-evals'],
  'charter-baseline': ['missing-sponsor-or-kill-criteria'],
  'sme-hours': ['missing-sme-feedback-loop'],
  'acl-retrieval': ['post-retrieval-acl-leak'],
  'data-freshness': ['stale-or-unversioned-knowledge'],
  'tool-verification': ['ungrounded-action-confirmation'],
  'spend-latency': ['unbounded-agent-loops-or-routing'],
  'handoff-owner': ['missing-day2-ownership-and-rollback'],
};

const CHECK_TO_CAUSES: Record<string, string[]> = {
  'golden-eval': ['missing-offline-evals', 'llm-judge-or-eval-bias'],
  'charter-baseline': ['missing-sponsor-or-kill-criteria', 'missing-workflow-discovery'],
  'sme-hours': ['missing-sme-feedback-loop'],
  'acl-retrieval': ['post-retrieval-acl-leak', 'over-broad-agent-permissions', 'prompt-injection-or-untrusted-input'],
  'data-freshness': ['stale-or-unversioned-knowledge', 'unstructured-layout-loss', 'undefined-business-semantics'],
  'tool-verification': ['ungrounded-action-confirmation', 'missing-deterministic-validation'],
  'spend-latency': ['unbounded-agent-loops-or-routing', 'wrong-latency-or-metric-instrumentation'],
  'handoff-owner': ['missing-day2-ownership-and-rollback', 'silent-production-drift', 'fragile-legacy-integration'],
};

const NEGATION_RE = /\b(no|not|never|none|missing|lack|lacks|lacking|without|need|needs|worried|concern|concerns|haven't|havent|don't|dont|skip|skipped|todo|tbd|yet|absent|unverified|zero)\b/i;

const PROBLEM_RULES: { slug: string; re: RegExp }[] = [
  { slug: 'evaluation-measurement', re: /\b(eval\w*|baseline|benchmark|regress\w*|grade|grading|metric|accuracy|golden set|test cases?)\b/i },
  { slug: 'security-compliance-rbac', re: /\b(rbac|acl|permission|tenant|leak\w*|security|infosec|hipaa|soc ?2|pii|compliance|role filter|access control|saviynt|sailpoint|okta|sox\b|segregation of duties|non-human identit\w*|nhi\b|offboarding|iam\b|purview|shadow ai)\b/i },
  { slug: 'data-quality-silos', re: /\b(stale|outdated|202[0-4]|silo\w*|dirty data|duplicate|superseded|version\w*|spreadsheet|nulls?|schema|data hygiene)\b/i },
  { slug: 'semantic-business-logic', re: /\b(semantic layer|data definition\w*|margin calculation\w*|metric definition\w*|business logic|tribal knowledge|inconsistent metrics?|kpi definition\w*)\b/i },
  { slug: 'hallucination-reliability', re: /\b(hallucinat\w*|invent\w*|wrong answer|false confirm\w*|ungrounded|fabricat\w*|unreliable|made up|citation)\b/i },
  { slug: 'latency-cost', re: /\b(latenc\w*|slow|pause\w*|timeout|spend|cost|budget|token|bill\w*|expensive|loop\w*|chargeback|finops)\b/i },
  { slug: 'agent-excessive-agency', re: /\b(delete\w*|write[- ]?back|unverified write|double[- ]?write|mutat\w*|production data|approval|hitl|rollback|kill switch|rogue)\b/i },
  { slug: 'unstructured-documents', re: /\b(pdf|ocr|scanned|multi[- ]column|tables?|layout|invoices?|forms?|handwrit\w*)\b/i },
  { slug: 'handoff-maintainability', re: /\b(handoff|day[- ]?2|owner|runbook|maintain\w*|roll[- ]?off|bus factor|after launch)\b/i },
  { slug: 'production-monitoring-drift', re: /\b(drift|monitor\w*|observ\w*|alarm|alert|override|dashboard|silent fail\w*)\b/i },
  { slug: 'stakeholder-alignment', re: /\b(sponsor|stakeholder|scope|charter|alignment|executive|buyer|roi|adoption)\b/i },
  { slug: 'pilot-scoping-pricing', re: /\b(pilot scop\w*|ai maturity|ai readiness|maturity assessment|post-?merger|post-?m&a|roll-?up|pricing)\b/i },
  { slug: 'audit-evidence-governance', re: /\b(audit evidence|sox\b|segregation of duties|access review\w*|offboarding|governance)\b/i },
  { slug: 'enterprise-search-permissions', re: /\b(search permission\w*|pre-?retrieval|tenant isolation|row-?level security)\b/i },
  { slug: 'runaway-cost-loops', re: /\b(runaway|retry loop\w*|loop breaker\w*|spend cap\w*|budget cap\w*)\b/i },
  { slug: 'model-routing-cost', re: /\b(model routing|departmental attribution|chargeback|showback|cost attribution|finops)\b/i },
];

const STOP_WORDS = new Set([
  'that', 'this', 'with', 'from', 'into', 'over', 'about', 'have', 'does', 'need', 'needs', 'want', 'wants',
  'will', 'would', 'should', 'could', 'they', 'them', 'their', 'team', 'teams', 'using', 'used', 'build',
  'building', 'like', 'some', 'more', 'most', 'very', 'just', 'also', 'when', 'where', 'what', 'which',
  'without', 'before', 'after', 'still', 'haven', 'havent', 'dont', 'never', 'none', 'missing', 'worried',
  'internal', 'company', 'client', 'project', 'system', 'systems', 'data', 'enterprise', 'users', 'customers',
  'yeah', 'know', 'going', 'think', 'really', 'right', 'okay', 'sure', 'kind', 'sort', 'things', 'thing',
]);

export interface MatchedPlatform {
  slug: string;
  label: string;
}

export interface DetectedCause {
  id: string;
  label: string;
}

export interface ParsedPasteContext {
  projectLabel: string;
  industry: string;
  industryLabel: string;
  pattern: string;
  patternLabel: string;
  platforms: MatchedPlatform[];
  detectedCauses: DetectedCause[];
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

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function expandedForFamily(slug: string): string[] {
  return [
    slug,
    ...canonicalPlatforms(slug),
    ...(slug === 'aws-bedrock' ? ['aws-bedrock-agents', 'aws-bedrock-agentcore'] : []),
  ];
}

function extractProjectLabel(rawText: string): string {
  const firstLine = rawText
    .slice(0, 500)
    .split(/\r?\n/)
    .map((line) => line.replace(/^[\s>#*\-•"']+/, '').trim())
    .map((line) => {
      let end = line.length;
      while (end > 0 && (line[end - 1] === '"' || line[end - 1] === "'")) end--;
      return line.slice(0, end).trim();
    })
    .find(Boolean);
  if (!firstLine) return '';
  return firstLine.length <= 72 ? firstLine : `${firstLine.slice(0, 69).trimEnd()}…`;
}

const tierRank = (t: number) => (t >= 1 && t <= 5 ? t : 9);
const tierBoostOf = (t: number) => (t === 1 ? 4.0 : t === 2 ? 3.2 : t === 3 ? 1.6 : t === 4 ? 0 : t === 5 ? -3.0 : 0);

/**
 * Build a /evals link guaranteed to match >0 eval tests when the loaded corpus allows.
 * Relaxes facets in priority order before widening evidence tiers.
 */
export function buildEvalsHref(
  parsed: Pick<ParsedPasteContext, 'platforms' | 'industry' | 'detectedCauses'>,
  stories: ExplorerStory[],
  basePath = '/evals',
): string {
  const withEvals = stories.filter((s) => {
    const g = analysis(s);
    return Boolean(g && g.evals > 0);
  });

  const rawSw = [...new Set(parsed.platforms.flatMap((p) => canonicalPlatforms(p.slug)))].sort();
  const rawInd = parsed.industry !== 'horizontal-enterprise' ? parsed.industry : '';
  const rawCauses = [...new Set(parsed.detectedCauses.slice(0, 3).map((c) => c.id))].sort();

  const formatUrl = (sw: string[], ind: string, cs: string[], tier: 'strong' | 'all') => {
    const params = new URLSearchParams();
    if (sw.length > 0) params.set('software', sw.join(','));
    if (ind) params.set('industry', ind);
    if (cs.length > 0) params.set('cause', cs.join(','));
    if (tier === 'all') params.set('tier', 'all');
    const qs = params.toString().replace(/%2C/g, ',');
    return qs ? `${basePath}?${qs}` : basePath;
  };

  if (withEvals.length === 0) {
    return formatUrl(rawSw, '', rawCauses, 'strong');
  }

  const knownSw = new Set<string>();
  const knownInd = new Set<string>();
  const knownCause = new Set<string>();
  for (const s of withEvals) {
    for (const sw of s.software) knownSw.add(sw);
    for (const ind of s.industries) knownInd.add(ind);
    for (const c of analysis(s)!.causes) knownCause.add(c.id);
  }

  const sw = rawSw.filter((x) => knownSw.has(x));
  const ind = rawInd && knownInd.has(rawInd) ? rawInd : '';
  const cs = rawCauses.filter((x) => knownCause.has(x));

  const hasMatch = (fSw: string[], fInd: string, fCs: string[], tier: 'strong' | 'all') =>
    withEvals.some((s) => {
      if (tier === 'strong' && (s.tier === 0 || s.tier > 2)) return false;
      if (fSw.length > 0 && !fSw.some((slug) => s.software.includes(slug))) return false;
      if (fInd && !s.industries.includes(fInd)) return false;
      if (fCs.length > 0) {
        const g = analysis(s)!;
        if (!fCs.some((id) => g.causes.some((c) => c.id === id))) return false;
      }
      return true;
    });

  const candidates: [string[], string, string[], 'strong' | 'all'][] = [
    [sw, ind, cs, 'strong'],
    [sw, '', cs, 'strong'],
    [sw, ind, [], 'strong'],
    [[], ind, cs, 'strong'],
    [sw, '', [], 'strong'],
    [[], '', cs, 'strong'],
    [sw, '', cs, 'all'],
    [sw, '', [], 'all'],
    [[], '', cs, 'all'],
    [[], ind, [], 'strong'],
    [[], ind, [], 'all'],
  ];

  for (const [cSw, cInd, cCs, tier] of candidates) {
    if (cSw.length === 0 && !cInd && cCs.length === 0) continue;
    if (hasMatch(cSw, cInd, cCs, tier)) return formatUrl(cSw, cInd, cCs, tier);
  }
  return basePath;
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
      detectedCauses: [],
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

  // Platform matching (frequency-ranked aliases, umbrella-overlap safe + bounded dynamic slugs)
  const platforms: MatchedPlatform[] = [];
  const seenPlat = new Set<string>();
  const seenCanonical = new Set<string>();
  const recordPlat = (slug: string, label: string) => {
    seenPlat.add(slug);
    for (const c of canonicalPlatforms(slug)) seenCanonical.add(c);
    platforms.push({ slug, label });
  };
  for (const alias of signals.platforms) {
    const expanded = canonicalPlatforms(alias.slug);
    if (!seenPlat.has(alias.slug) && !expanded.some((c) => seenCanonical.has(c))) {
      recordPlat(alias.slug, alias.label);
    }
    if (platforms.length >= 6) break;
  }
  if (platforms.length < 6 && stories.length > 0) {
    const dynamicSlugs = new Set<string>();
    for (const s of stories) {
      for (const sw of s.software) {
        if (
          !PATTERN_SLUGS.has(sw) &&
          !DYNAMIC_SLUG_DENYLIST.has(sw) &&
          !seenPlat.has(sw) &&
          !seenCanonical.has(sw) &&
          sw.length >= 4
        ) {
          dynamicSlugs.add(sw);
        }
      }
    }
    const sampleForDyn = text.slice(0, 250_000);
    for (const slug of dynamicSlugs) {
      if (seenCanonical.has(slug)) continue;
      const phrase = slug.replace(/-/g, ' ');
      const phraseRe = new RegExp(`\\b${escapeRegExp(phrase)}\\b`, 'i');
      const slugRe = slug.length >= 5 ? new RegExp(`\\b${escapeRegExp(slug)}\\b`, 'i') : null;
      if (phraseRe.test(sampleForDyn) || (slugRe && slugRe.test(sampleForDyn))) {
        recordPlat(slug, phrase.replace(/\b\w/g, (ch) => ch.toUpperCase()));
      }
      if (platforms.length >= 6) break;
    }
  }

  // Negation-aware safeguard detection per sentence/clause: confirmed vs gap vs unverified
  const clauses = text.slice(0, 250_000).split(/[.!?\n;]+/).map((c) => c.trim()).filter(Boolean);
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

  // Suppress causes whose corresponding safeguard is explicitly confirmed in the notes.
  const suppressedCauses = new Set<string>();
  for (const id of confirmedCheckIds) {
    for (const causeId of CONFIRMED_SAFEGUARD_TO_CAUSES[id] ?? []) {
      suppressedCauses.add(causeId);
    }
  }
  const rawCauseIds = signals.causes ?? detectCauses(text);
  const detectedCauseIds = rawCauseIds.filter((id) => !suppressedCauses.has(id));
  const detectedCauses: DetectedCause[] = detectedCauseIds.map((id) => ({
    id,
    label: CAUSE_LABELS[id] ?? id,
  }));

  // Risk problem mapping
  const riskProblems: string[] = [];
  for (const rule of PROBLEM_RULES) {
    if (rule.re.test(text)) riskProblems.push(rule.slug);
  }

  // Exclude already-matched platform names/words so aliases aren't triple-counted via token overlap.
  const platformTokenExclusions = new Set<string>(TOKEN_PLATFORM_NOISE);
  for (const p of platforms) {
    for (const part of `${p.slug} ${p.label}`.toLowerCase().split(/[^a-z0-9]+/)) {
      if (part.length >= 3) platformTokenExclusions.add(part);
    }
  }

  // Rank top-20 most frequent domain tokens across the text (not just the first 20 words).
  const tokenFreq = new Map<string, number>();
  const rawTokens = lower
    .slice(0, 250_000)
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/);
  for (const w of rawTokens) {
    if (w.length < 4 || STOP_WORDS.has(w) || platformTokenExclusions.has(w)) continue;
    tokenFreq.set(w, (tokenFreq.get(w) ?? 0) + 1);
  }
  const tokens = [...tokenFreq.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .slice(0, 20)
    .map(([w]) => w);

  // Map every canonical expanded SKU back to its single input platform family (prevents double-counting).
  const familyOf = new Map<string, { family: string; weight: number }>();
  for (const { slug } of platforms) {
    const weight = UBIQUITOUS_LLM_FAMILIES.has(slug) ? 4.0 : 5.0;
    for (const c of expandedForFamily(slug)) {
      if (!familyOf.has(c)) familyOf.set(c, { family: slug, weight });
    }
  }

  const useCorpusStats = stories.length >= 20;
  const causeDf = new Map<string, number>();
  if (useCorpusStats) {
    for (const s of stories) {
      const g = analysis(s);
      if (!g) continue;
      const seenC = new Set<string>();
      for (const c of g.causes) {
        if (!seenC.has(c.id)) {
          seenC.add(c.id);
          causeDf.set(c.id, (causeDf.get(c.id) ?? 0) + 1);
        }
      }
    }
  }

  const riskSet = new Set(riskProblems);
  const causeSet = new Set(detectedCauseIds);
  const hasAnyGraph = stories.some((s) => Boolean(analysis(s)));
  const minBasePts = hasAnyGraph ? (text.length > 1500 ? 7.0 : 4.0) : 3.0;

  const scored = stories
    .map((story) => {
      const hitFamilies = new Map<string, number>();
      for (const sw of story.software) {
        const entry = familyOf.get(sw);
        if (entry && !hitFamilies.has(entry.family)) {
          hitFamilies.set(entry.family, entry.weight);
        }
      }
      let platPts = 0;
      for (const w of hitFamilies.values()) platPts += w;
      platPts = Math.min(12, platPts);
      if (useCorpusStats && story.software.length > 7) platPts *= 0.75;

      const g = analysis(story);
      let causePts = 0;
      if (g && causeSet.size > 0) {
        for (const c of g.causes) {
          if (!causeSet.has(c.id)) continue;
          const base = c.reported ? 5.5 : 3.5;
          const idf = useCorpusStats
            ? 0.75 + 0.5 * Math.min(1, Math.log((stories.length + 1) / ((causeDf.get(c.id) ?? 0) + 1)) / 4)
            : 1;
          causePts += base * idf;
        }
        causePts = Math.min(15, causePts);
      }

      let indPts = 0;
      if (bestIndustry !== 'horizontal-enterprise') {
        if (story.industries.includes(bestIndustry)) indPts = 4.5;
        else if (
          (bestIndustry === 'life-sciences' && story.industries.includes('healthcare')) ||
          (bestIndustry === 'healthcare' && story.industries.includes('life-sciences'))
        ) indPts = 1.5;
        if (useCorpusStats && story.industries.length > 2) indPts *= 0.6;
      }

      let basePts = platPts + causePts + indPts;
      if (story.software.includes(bestPattern)) basePts += 3.0;

      let probPts = 0;
      for (const p of story.problems) {
        if (riskSet.has(p)) probPts += 1.5;
        if (probPts >= 4.5) {
          probPts = 4.5;
          break;
        }
      }
      basePts += probPts;

      if (tokens.length > 0) {
        const hay = `${story.title} ${story.summary} ${story.org}`.toLowerCase();
        let overlap = 0;
        for (const tok of tokens) {
          if (hay.includes(tok)) overlap += 1.5;
          if (overlap >= 4.5) {
            overlap = 4.5;
            break;
          }
        }
        basePts += overlap;
      }

      if (basePts < minBasePts) return null;

      const hasImplementedFix = Boolean(g?.fixes.some((f) => f.implemented));
      const fixBoost = hasImplementedFix
        ? (story.tier === 1 || story.tier === 2 ? 2.6 : story.tier === 3 ? 1.4 : story.tier === 4 ? 0.4 : 0)
        : 0;
      return {
        story,
        pts: basePts + tierBoostOf(story.tier) + fixBoost,
        cluster: g?.cluster ?? story.id,
      };
    })
    .filter((x): x is { story: ExplorerStory; pts: number; cluster: string } => x !== null)
    .sort((a, b) =>
      b.pts - a.pts ||
      tierRank(a.story.tier) - tierRank(b.story.tier) ||
      (a.story.id < b.story.id ? -1 : a.story.id > b.story.id ? 1 : 0),
    );

  const seenClusters = new Set<string>();
  const matchedStories: ExplorerStory[] = [];
  for (const item of scored) {
    if (seenClusters.has(item.cluster)) continue;
    seenClusters.add(item.cluster);
    matchedStories.push(item.story);
    if (matchedStories.length >= 6) break;
  }
  const totalMatches = new Set(scored.map((x) => x.cluster)).size;

  // Recommend up to 3 templates ranked by matching cause + problem hit count, then safeguard weight.
  const seenTpl = new Set<string>();
  const recommendedTemplates: { slug: string; title: string; reason: string }[] = [];
  const presentSet = new Set(presentCheckIds);
  const candidateChecks = READINESS_CHECKS
    .filter((c) => !presentSet.has(c.id))
    .map((check) => {
      const causeHits = (CHECK_TO_CAUSES[check.id] ?? []).filter((id) => causeSet.has(id)).length;
      const problemHits = check.problems.filter((p) => riskSet.has(p)).length;
      return { check, relevance: causeHits * 3 + problemHits * 2 };
    })
    .sort((a, b) => b.relevance - a.relevance || b.check.weight - a.check.weight);

  for (const { check } of candidateChecks) {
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
    detectedCauses,
    confirmedCheckIds,
    gapCheckIds,
    presentCheckIds,
    riskProblems,
    matchedStories,
    totalMatches,
    recommendedTemplates,
  };
}
