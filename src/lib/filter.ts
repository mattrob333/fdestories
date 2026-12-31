// Pure story filters shared by the browser, server rows and worker.
export const LEVELS = ['deterministic', 'architecture', 'bounded-ai', 'process'] as const;
export const SEVERITIES = ['critical', 'high', 'medium'] as const;
export const SIGNALS = ['fixed', 'reported', 'glue', 'lead'] as const;
export type Level = (typeof LEVELS)[number];
export type Severity = (typeof SEVERITIES)[number];
export type Analysis = {
  status: 'extracted'; cluster: string; severity: Severity; detect: string;
  causes: { id: string; reported: boolean }[];
  fixes: { id: string; level: Level; implemented: boolean }[];
  evals: number; glue: number;
};
export type StoryGraph = Analysis | { status: 'skipped' | 'unextracted' };
export interface ExplorerStory {
  id: string; title: string; org: string; author: string;
  date: string;               // "" when unknown
  summary: string;            // cut to 240 characters at a word boundary
  tier: 0 | 1 | 2 | 3 | 4 | 5; // 0 = unrated
  source: string; industries: string[]; problems: string[];
  software: string[];         // platforms_used first, then software_types
  phases: string[];
  g?: StoryGraph;
}
export interface ExplorerData { v: 1; stories: ExplorerStory[] }
export interface FacetOption { slug: string; label: string; count: number }

export type Sort = 'evidence' | 'newest' | 'oldest' | 'relevance' | 'fixes' | 'severity';
export type Show = 'all' | 'saved' | 'studied';
export const BASE_FACETS = ['industry', 'problem', 'software', 'phase', 'source', 'tier'] as const;
export const CAUSAL_FACETS = ['cause', 'fix', 'level', 'severity', 'detect', 'signal'] as const;
export const FACETS = [...BASE_FACETS, ...CAUSAL_FACETS] as const;
export type FacetKey = (typeof FACETS)[number];
export type BaseFacet = (typeof BASE_FACETS)[number];
export type CausalFacet = (typeof CAUSAL_FACETS)[number];
export type ExplorerState = Record<FacetKey, string[]> & {
  q: string; sort: Sort; show: Show; cluster: 'grouped' | 'all';
};
export type FacetCounts = Record<FacetKey, Record<string, number>>;
export const SORTS: Sort[] = ['evidence', 'fixes', 'severity', 'newest', 'oldest', 'relevance'];
export const defaultSort = (q: string): Sort => (q.trim() ? 'relevance' : 'evidence');

export const emptyState = (): ExplorerState => ({
  q: '', industry: [], problem: [], software: [], phase: [], source: [], tier: [],
  cause: [], fix: [], level: [], severity: [], detect: [], signal: [],
  sort: 'evidence', show: 'all', cluster: 'grouped',
});

export const activeCount = (s: ExplorerState): number =>
  FACETS.reduce((n, k) => n + s[k].length, 0) + (s.show === 'all' ? 0 : 1);

export const isDefault = (s: ExplorerState): boolean =>
  !s.q.trim() && activeCount(s) === 0 && s.sort === 'evidence' && s.cluster === 'grouped';

export const tierSlugOf = (tier: number): string => (tier >= 1 && tier <= 5 ? `t${tier}` : 'unrated');
export const analysis = (s: ExplorerStory) => s.g?.status === 'extracted' ? s.g : undefined;

export function facetValues(story: ExplorerStory, key: FacetKey): string[] {
  const g = analysis(story);
  switch (key) {
    case 'industry': return story.industries;
    case 'problem': return story.problems;
    case 'software': return story.software;
    case 'phase': return story.phases;
    case 'source': return [story.source];
    case 'tier': return [tierSlugOf(story.tier)];
    case 'severity': return [g?.severity ?? 'none'];
    case 'detect': return g ? [g.detect] : [];
    case 'cause': return g?.causes.map((v) => v.id) ?? [];
    case 'fix': return g?.fixes.map((v) => v.id) ?? [];
    case 'level': return [...new Set(g?.fixes.map((v) => v.level))];
    case 'signal': return !g ? [] : [
      ...(g.fixes.some((v) => v.implemented) ? ['fixed'] : []),
      ...(g.causes.some((v) => v.reported) ? ['reported'] : []),
      ...(g.glue ? ['glue'] : []), 'lead',
    ];
  }
}

export interface FilterContext {
  /** Search scores by story ID. Null means "no search applied". */
  scores?: Map<string, number> | null;
  /** IDs allowed by the Saved or Studied view. Null means "no restriction". */
  marked?: Set<string> | null;
}

const tierRank = (t: number) => (t >= 1 && t <= 5 ? t : 9);
const cmpId = (a: ExplorerStory, b: ExplorerStory) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

function cmpDate(a: ExplorerStory, b: ExplorerStory, newestFirst: boolean): number {
  if (!a.date || !b.date) return a.date ? -1 : b.date ? 1 : 0;
  if (a.date === b.date) return 0;
  return (a.date < b.date ? -1 : 1) * (newestFirst ? -1 : 1);
}

function fixRank(s: ExplorerStory) {
  const g = analysis(s);
  return g ? -g.fixes.reduce((n, f) => n + Number(f.implemented), 0) : 1;
}
function severityRank(s: ExplorerStory) {
  const g = analysis(s);
  return g ? 2 * SEVERITIES.indexOf(g.severity) - Number(g.causes.some((c) => c.reported)) : 6;
}

export function comparator(sort: Sort, scores?: Map<string, number> | null) {
  const evidence = (a: ExplorerStory, b: ExplorerStory) =>
    tierRank(a.tier) - tierRank(b.tier) || cmpDate(a, b, true) || cmpId(a, b);
  switch (sort) {
    case 'newest': return (a: ExplorerStory, b: ExplorerStory) => cmpDate(a, b, true) || cmpId(a, b);
    case 'oldest': return (a: ExplorerStory, b: ExplorerStory) => cmpDate(a, b, false) || cmpId(a, b);
    case 'fixes': return (a: ExplorerStory, b: ExplorerStory) => fixRank(a) - fixRank(b) || evidence(a, b);
    case 'severity': return (a: ExplorerStory, b: ExplorerStory) => severityRank(a) - severityRank(b) || evidence(a, b);
    case 'relevance':
      if (!scores) return evidence;
      return (a: ExplorerStory, b: ExplorerStory) =>
        (scores.get(b.id) ?? 0) - (scores.get(a.id) ?? 0) || evidence(a, b);
    default: return evidence;
  }
}

export function toggleFacet(state: ExplorerState, key: FacetKey, slug: string): ExplorerState {
  const values = state[key];
  const next = { ...state, [key]: values.includes(slug) ? values.filter(v => v !== slug) : [...values, slug].sort() };
  if (!next.cause.length) next.signal = next.signal.filter(v => v !== 'lead');
  return next;
}

export const hasCausal = (s: ExplorerState) => CAUSAL_FACETS.some(k => s[k].length > 0);
export const onlyUnanalyzed = (s: ExplorerState): ExplorerState =>
  ({ ...s, cause: [], fix: [], level: [], severity: ['none'], detect: [], signal: [] });

const matchesBase = (story: ExplorerStory, ctx: FilterContext): boolean =>
  (!ctx.scores || ctx.scores.has(story.id)) && (!ctx.marked || ctx.marked.has(story.id));

const bit = { industry: 1, problem: 2, software: 4, phase: 8, source: 16, tier: 32,
  severity: 64, detect: 128, cause: 256, fix: 512, level: 512, glue: 1024 };
const baseBits = bit.industry | bit.problem | bit.software | bit.phase | bit.source | bit.tier;
const overlap = (selected: string[], values: string[]) => {
  for (const v of selected) if (values.includes(v)) return true;
  return false;
};
const add = (bucket: Record<string, number>, value: string) => { bucket[value] = (bucket[value] ?? 0) + 1; };
const addAll = (bucket: Record<string, number>, values: string[]) => { for (const v of values) add(bucket, v); };

/** Compile link qualifiers once per query. A cause and its provenance (or a
 * fix, its level and status) must all match on a single link. */
function criteria(s: ExplorerState) {
  const lead = s.cause.length > 0 && s.signal.includes('lead');
  const reported = s.signal.includes('reported');
  const fixed = s.signal.includes('fixed');
  const glue = s.signal.includes('glue');
  const wantCause = s.cause.length > 0 || reported;
  const wantFix = s.fix.length > 0 || s.level.length > 0 || fixed;
  const causes = (g: Analysis | undefined, requireLead = lead, requireReported = reported) =>
    g && g.causes.some((c, i) => (!requireLead || !i) && (!requireReported || c.reported)
      && (!s.cause.length || s.cause.includes(c.id)));
  const fixes = (g: Analysis | undefined, implemented = fixed) =>
    g && g.fixes.some(f => (!implemented || f.implemented) && (!s.fix.length || s.fix.includes(f.id))
      && (!s.level.length || s.level.includes(f.level)));

  function failures(story: ExplorerStory, g: Analysis | undefined) {
    let mask = 0;
    if (s.industry.length && !overlap(s.industry, story.industries)) mask |= bit.industry;
    if (s.problem.length && !overlap(s.problem, story.problems)) mask |= bit.problem;
    if (s.software.length && !overlap(s.software, story.software)) mask |= bit.software;
    if (s.phase.length && !overlap(s.phase, story.phases)) mask |= bit.phase;
    if (s.source.length && !s.source.includes(story.source)) mask |= bit.source;
    if (s.tier.length && !s.tier.includes(tierSlugOf(story.tier))) mask |= bit.tier;
    if (s.severity.length && !s.severity.includes(g?.severity ?? 'none')) mask |= bit.severity;
    if (s.detect.length && (!g || !s.detect.includes(g.detect))) mask |= bit.detect;
    if (wantCause && !causes(g)) mask |= bit.cause;
    if (wantFix && !fixes(g)) mask |= bit.fix;
    if (glue && !g?.glue) mask |= bit.glue;
    return mask;
  }

  function count(story: ExplorerStory, g: Analysis | undefined, mask: number, c: FacetCounts) {
    // A passing story contributes to every bucket. A single failure can
    // contribute only to that facet's alternatives. Two failures contribute nowhere.
    if (mask & (mask - 1)) return;
    if (!mask || mask === bit.industry) addAll(c.industry, story.industries);
    if (!mask || mask === bit.problem) addAll(c.problem, story.problems);
    if (!mask || mask === bit.software) addAll(c.software, story.software);
    if (!mask || mask === bit.phase) addAll(c.phase, story.phases);
    if (!mask || mask === bit.source) add(c.source, story.source);
    if (!mask || mask === bit.tier) add(c.tier, tierSlugOf(story.tier));
    if (!mask || mask === bit.severity) add(c.severity, g?.severity ?? 'none');
    if (!g) return;
    if (!mask || mask === bit.detect) add(c.detect, g.detect);
    if (!mask || mask === bit.cause) {
      for (const cause of g.causes) {
        if (!reported || cause.reported) add(c.cause, cause.id);
        if (lead) break;
      }
    }
    if (!mask || mask === bit.fix) {
      let levels = 0;
      for (const f of g.fixes) {
        if (fixed && !f.implemented) continue;
        if (!s.level.length || s.level.includes(f.level)) add(c.fix, f.id);
        if (!s.fix.length || s.fix.includes(f.id)) {
          const flag = 1 << LEVELS.indexOf(f.level);
          if (!(levels & flag)) add(c.level, f.level);
          levels |= flag;
        }
      }
    }
    if (!mask) {
      if (s.cause.length && causes(g, true)) add(c.signal, 'lead');
      if (causes(g, lead, true)) add(c.signal, 'reported');
      if (fixes(g, true)) add(c.signal, 'fixed');
      if (g.glue) add(c.signal, 'glue');
    }
  }
  return { failures, count };
}

export function matches(story: ExplorerStory, state: ExplorerState, ctx: FilterContext, skip?: FacetKey): boolean {
  const check = criteria(skip ? { ...state, [skip]: [] } : state);
  return matchesBase(story, ctx) && !check.failures(story, analysis(story));
}

/** Scan a pre-sorted list without changing its order. */
export function scan(stories: ExplorerStory[], state: ExplorerState, ctx: FilterContext, withCounts = true) {
  const check = criteria(state);
  const results: ExplorerStory[] = [];
  const counts = Object.fromEntries(FACETS.map(k => [k, Object.create(null)])) as FacetCounts;
  const notice = hasCausal(state) && !state.severity.includes('none');
  let unanalyzed = 0;
  let excluded = 0;
  for (const story of stories) {
    if (!matchesBase(story, ctx)) continue;
    const g = analysis(story);
    const mask = check.failures(story, g);
    if (!mask) {
      results.push(story);
      if (!g) unanalyzed++;
    }
    if (!g && notice && !(mask & baseBits)) excluded++;
    if (withCounts) check.count(story, g, mask, counts);
  }
  return { results, counts, unanalyzed, excluded };
}

export function filterStories(stories: ExplorerStory[], state: ExplorerState, ctx: FilterContext = {}): ExplorerStory[] {
  return scan(stories, state, ctx, false).results.sort(comparator(state.sort, ctx.scores));
}

export function facetCounts(stories: ExplorerStory[], state: ExplorerState, ctx: FilterContext = {}): FacetCounts {
  return scan(stories, state, ctx).counts;
}

export interface Removal { kind: FacetKey | 'q' | 'show'; value: string; count: number }

/** The single filter whose removal returns the most stories. Used only at zero results. */
export function bestRemoval(stories: ExplorerStory[], state: ExplorerState, ctx: FilterContext = {}): Removal | null {
  let best: Removal | null = null;
  const consider = (kind: Removal['kind'], value: string, next: ExplorerState, nextCtx: FilterContext) => {
    const check = criteria(next);
    let count = 0;
    for (const s of stories) if (matchesBase(s, nextCtx) && !check.failures(s, analysis(s))) count++;
    if (count > 0 && (!best || count > best.count)) best = { kind, value, count };
  };
  for (const key of FACETS) {
    // Removing one of several OR values can only narrow an already empty result.
    if (state[key].length > 1 && key !== 'signal') continue;
    for (const value of state[key]) consider(key, value, toggleFacet(state, key, value), ctx);
  }
  if (state.q.trim()) consider('q', state.q, state, { ...ctx, scores: null });
  if (state.show !== 'all') consider('show', state.show, state, { ...ctx, marked: null });
  return best;
}
