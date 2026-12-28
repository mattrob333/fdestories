// Pure filtering, counting, and sorting for the explorer. No React, no DOM.

export interface ExplorerStory {
  id: string; title: string; org: string; author: string;
  date: string;               // "" when unknown
  summary: string;            // cut to 240 characters at a word boundary
  tier: 0 | 1 | 2 | 3 | 4 | 5; // 0 = unrated
  source: string; industries: string[]; problems: string[];
  software: string[];         // platforms_used first, then software_types
  phases: string[];
}
export interface ExplorerData { v: 1; stories: ExplorerStory[] }

export interface FacetOption { slug: string; label: string; count: number }

export type Sort = 'evidence' | 'newest' | 'oldest' | 'relevance';
export type Show = 'all' | 'saved' | 'studied';

export interface ExplorerState {
  q: string; industry: string[]; problem: string[]; software: string[];
  phase: string[]; source: string[]; tier: string[];
  sort: Sort;
  show: Show;
}

export const FACETS = ['industry', 'problem', 'software', 'phase', 'source', 'tier'] as const;
export type FacetKey = (typeof FACETS)[number];

export const SORTS: Sort[] = ['evidence', 'newest', 'oldest', 'relevance'];

export const defaultSort = (q: string): Sort => (q.trim() ? 'relevance' : 'evidence');

export const emptyState = (): ExplorerState => ({
  q: '', industry: [], problem: [], software: [], phase: [], source: [], tier: [],
  sort: 'evidence', show: 'all',
});

export const activeCount = (s: ExplorerState): number =>
  FACETS.reduce((n, k) => n + s[k].length, 0) + (s.show === 'all' ? 0 : 1);

export const isDefault = (s: ExplorerState): boolean =>
  !s.q.trim() && activeCount(s) === 0 && s.sort === 'evidence';

export const tierSlugOf = (tier: number): string => (tier >= 1 && tier <= 5 ? `t${tier}` : 'unrated');

export function facetValues(story: ExplorerStory, key: FacetKey): string[] {
  switch (key) {
    case 'industry': return story.industries;
    case 'problem': return story.problems;
    case 'software': return story.software;
    case 'phase': return story.phases;
    case 'source': return [story.source];
    case 'tier': return [tierSlugOf(story.tier)];
  }
}

export interface FilterContext {
  /** Search scores by story ID. Null means "no search applied". */
  scores?: Map<string, number> | null;
  /** IDs allowed by the Saved or Studied view. Null means "no restriction". */
  marked?: Set<string> | null;
}

/** OR within a facet. */
const matchesFacet = (story: ExplorerStory, key: FacetKey, selected: string[]): boolean => {
  if (selected.length === 0) return true;
  const values = facetValues(story, key);
  for (const v of selected) if (values.includes(v)) return true;
  return false;
};

const matchesBase = (story: ExplorerStory, ctx: FilterContext): boolean =>
  (!ctx.scores || ctx.scores.has(story.id)) && (!ctx.marked || ctx.marked.has(story.id));

/** AND across facets. `skip` leaves one facet out, for counting its options. */
export function matches(story: ExplorerStory, state: ExplorerState, ctx: FilterContext, skip?: FacetKey): boolean {
  if (!matchesBase(story, ctx)) return false;
  for (const key of FACETS) {
    if (key !== skip && !matchesFacet(story, key, state[key])) return false;
  }
  return true;
}

const tierRank = (t: number) => (t >= 1 && t <= 5 ? t : 9);
const cmpId = (a: ExplorerStory, b: ExplorerStory) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);

/** Unknown dates always sort last, whichever direction is asked for. */
function cmpDate(a: ExplorerStory, b: ExplorerStory, newestFirst: boolean): number {
  if (!a.date || !b.date) return a.date ? -1 : b.date ? 1 : 0;
  if (a.date === b.date) return 0;
  return (a.date < b.date ? -1 : 1) * (newestFirst ? -1 : 1);
}

export function comparator(sort: Sort, scores?: Map<string, number> | null) {
  const evidence = (a: ExplorerStory, b: ExplorerStory) =>
    tierRank(a.tier) - tierRank(b.tier) || cmpDate(a, b, true) || cmpId(a, b);
  switch (sort) {
    case 'newest': return (a: ExplorerStory, b: ExplorerStory) => cmpDate(a, b, true) || cmpId(a, b);
    case 'oldest': return (a: ExplorerStory, b: ExplorerStory) => cmpDate(a, b, false) || cmpId(a, b);
    case 'relevance':
      if (!scores) return evidence;
      return (a: ExplorerStory, b: ExplorerStory) =>
        (scores.get(b.id) ?? 0) - (scores.get(a.id) ?? 0) || evidence(a, b);
    default: return evidence;
  }
}

export function filterStories(stories: ExplorerStory[], state: ExplorerState, ctx: FilterContext = {}): ExplorerStory[] {
  return stories.filter((s) => matches(s, state, ctx)).sort(comparator(state.sort, ctx.scores));
}

export type FacetCounts = Record<FacetKey, Record<string, number>>;

/** For every option: how many stories it would give under the other active facets. */
export function facetCounts(stories: ExplorerStory[], state: ExplorerState, ctx: FilterContext = {}): FacetCounts {
  const out = { industry: {}, problem: {}, software: {}, phase: {}, source: {}, tier: {} } as FacetCounts;
  for (const key of FACETS) {
    const bucket = out[key];
    for (const story of stories) {
      if (!matches(story, state, ctx, key)) continue;
      for (const v of facetValues(story, key)) bucket[v] = (bucket[v] ?? 0) + 1;
    }
  }
  return out;
}

export interface Removal { kind: FacetKey | 'q' | 'show'; value: string; count: number }

/** The single filter whose removal returns the most stories. Used by the empty state. */
export function bestRemoval(
  stories: ExplorerStory[],
  state: ExplorerState,
  ctx: FilterContext = {},
): Removal | null {
  let best: Removal | null = null;
  const consider = (kind: Removal['kind'], value: string, next: ExplorerState, nextCtx: FilterContext) => {
    let count = 0;
    for (const s of stories) if (matches(s, next, nextCtx)) count += 1;
    if (count > 0 && (!best || count > best.count)) best = { kind, value, count };
  };
  for (const key of FACETS) {
    for (const value of state[key]) {
      consider(key, value, { ...state, [key]: state[key].filter((v) => v !== value) }, ctx);
    }
  }
  if (state.q.trim()) consider('q', state.q, state, { ...ctx, scores: null });
  if (state.show !== 'all') consider('show', state.show, state, { ...ctx, marked: null });
  return best;
}
