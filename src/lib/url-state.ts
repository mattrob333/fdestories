// Explorer state <-> URL query string. Pure: no React, no DOM.
import ontology from '../../content/graph_ontology.json';
import { FACETS, LEVELS, SEVERITIES, SIGNALS, SORTS, defaultSort, emptyState,
  type ExplorerState, type FacetKey, type Sort } from './filter';

export type KnownSlugs = Partial<Record<FacetKey, ReadonlySet<string>>>;

export const EXPLORER_PARAMS = ['q', 'sort', 'show', ...FACETS, 'cluster'] as const;
const causalSlugs: KnownSlugs = {
  cause: new Set(ontology.root_causes.map(c => c.id)),
  fix: new Set(ontology.solution_patterns.map(f => f.id)),
  detect: new Set(ontology.detection_phases),
  level: new Set(LEVELS), severity: new Set([...SEVERITIES, 'none']), signal: new Set(SIGNALS),
};

/** True when a query string carries at least one explorer parameter. */
export function hasExplorerParams(search: string): boolean {
  const p = new URLSearchParams(search);
  return EXPLORER_PARAMS.some((k) => (p.get(k) ?? '').trim() !== '');
}

/** Unknown slugs and unknown values are dropped silently. */
export function parse(search: string, known: KnownSlugs = {}): ExplorerState {
  const p = new URLSearchParams(search);
  const state = emptyState();
  // A long pasted URL can straddle a surrogate pair at the input's UTF-16 limit.
  state.q = (p.get('q') ?? '').slice(0, 200).replace(/[\uD800-\uDBFF]$/, '');
  for (const key of FACETS) {
    const allowed = known[key] ?? causalSlugs[key];
    const seen = new Set<string>();
    for (const raw of (p.get(key) ?? '').split(',')) {
      const slug = raw.trim().toLowerCase();
      if (!slug || seen.has(slug)) continue;
      if (allowed && !allowed.has(slug)) continue;
      seen.add(slug);
    }
    state[key] = [...seen].sort();
  }
  if (!state.cause.length) state.signal = state.signal.filter(v => v !== 'lead');
  if (p.get('cluster') === 'all') state.cluster = 'all';
  const sort = p.get('sort') as Sort | null;
  state.sort = sort && SORTS.includes(sort) ? sort : defaultSort(state.q);
  const show = p.get('show');
  state.show = show === 'saved' || show === 'studied' ? show : 'all';
  return state;
}

/** Sorted params, sorted values, defaults left out. Returns "" or "?a=b&c=d". */
export function serialize(state: ExplorerState): string {
  const pairs: [string, string][] = [];
  for (const key of FACETS) {
    const values = key === 'signal' && !state.cause.length ? state.signal.filter(v => v !== 'lead') : state[key];
    if (values.length) pairs.push([key, [...values].sort().join(',')]);
  }
  if (state.cluster === 'all') pairs.push(['cluster', 'all']);
  const q = state.q.trim().replace(/[\uD800-\uDFFF]/gu, '\uFFFD');
  if (q) pairs.push(['q', q]);
  if (state.sort !== defaultSort(q)) pairs.push(['sort', state.sort]);
  if (state.show !== 'all') pairs.push(['show', state.show]);
  if (!pairs.length) return '';
  pairs.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  // Commas stay readable; everything else is percent-encoded.
  return `?${pairs.map(([k, v]) => `${k}=${encodeURIComponent(v).replace(/%2C/g, ',')}`).join('&')}`;
}

/** Link to the explorer with one filter applied, for hubs and story rails. */
export const explorerHref = (key: FacetKey, slug: string) => `/?${key}=${slug}#explorer`;
