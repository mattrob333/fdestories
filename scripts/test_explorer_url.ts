import assert from 'node:assert/strict';
import ontology from '../content/graph_ontology.json';
import { LENSES, pressed, toggleLens } from '../src/lib/explorer-lenses';
import { vocabulary } from '../src/lib/explorer-graph';
import { CAUSAL_FACETS, LEVELS, SEVERITIES, SIGNALS, defaultSort, emptyState,
  type ExplorerState, type Sort } from '../src/lib/filter';
import { EXPLORER_PARAMS, hasExplorerParams, parse, serialize, type KnownSlugs } from '../src/lib/url-state';

// Reference parser and serializer from 85b9de3. Keep these option lists frozen.
const FACETS = ['industry', 'problem', 'software', 'phase', 'source', 'tier'] as const;
const SORTS: Sort[] = ['evidence', 'newest', 'oldest', 'relevance'];
/** Unknown slugs and unknown values are dropped silently. */
function oldParse(search: string, known: KnownSlugs = {}): ExplorerState {
  const p = new URLSearchParams(search);
  const state = emptyState();
  state.q = (p.get('q') ?? '').slice(0, 200);
  for (const key of FACETS) {
    const allowed = known[key];
    const seen = new Set<string>();
    for (const raw of (p.get(key) ?? '').split(',')) {
      const slug = raw.trim().toLowerCase();
      if (!slug || seen.has(slug)) continue;
      if (allowed && !allowed.has(slug)) continue;
      seen.add(slug);
    }
    state[key] = [...seen].sort();
  }
  const sort = p.get('sort') as Sort | null;
  state.sort = sort && SORTS.includes(sort) ? sort : defaultSort(state.q);
  const show = p.get('show');
  state.show = show === 'saved' || show === 'studied' ? show : 'all';
  return state;
}

/** Sorted params, sorted values, defaults left out. Returns "" or "?a=b&c=d". */
function oldSerialize(state: ExplorerState): string {
  const pairs: [string, string][] = [];
  for (const key of FACETS) {
    if (state[key].length) pairs.push([key, [...state[key]].sort().join(',')]);
  }
  const q = state.q.trim();
  if (q) pairs.push(['q', q]);
  if (state.sort !== defaultSort(q)) pairs.push(['sort', state.sort]);
  if (state.show !== 'all') pairs.push(['show', state.show]);
  if (!pairs.length) return '';
  pairs.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  // Commas stay readable; everything else is percent-encoded.
  return `?${pairs.map(([k, v]) => `${k}=${encodeURIComponent(v).replace(/%2C/g, ',')}`).join('&')}`;
}

const known: KnownSlugs = {
  industry: new Set(['healthcare', 'defense-gov']), problem: new Set(['data-quality-silos']),
  software: new Set(['github', 'mcp']), phase: new Set(['prototype-poc']),
  source: new Set(['case-study']), tier: new Set(['t1', 't3']),
};
let checked = 0;
for (const q of ['', 'MCP evaluation', 'AI & data = naïve', '  content  ', 'a'.repeat(201)]) {
  for (const sort of ['', ...SORTS, 'unknown']) for (const show of ['', 'all', 'saved', 'studied', 'other']) {
    for (let mask = 0; mask < 1 << FACETS.length; mask++) {
      const p = new URLSearchParams({ q, sort, show });
      FACETS.forEach((k, i) => {
        if (mask & (1 << i)) p.set(k, [...known[k]!, 'invalid', ...known[k]!].reverse().join(', ').toUpperCase());
      });
      const search = '?' + p.toString();
      assert.equal(serialize(parse(search, known)), oldSerialize(oldParse(search, known)));
      checked++;
    }
  }
}
// Never throw when a URL is truncated mid-emoji. Complete pairs round-trip as before.
const emoji = String.fromCodePoint(0x1f600);
for (const n of [198, 199]) {
  const prefix = 'a'.repeat(n);
  const link = serialize(parse('?q=' + encodeURIComponent(prefix + emoji)));
  assert.equal(parse(link).q, n === 198 ? prefix + emoji : prefix);
}
assert.equal(serialize({ ...emptyState(), q: 'bad\uD800', sort: 'relevance' }), '?q=bad%EF%BF%BD');
for (const key of [...CAUSAL_FACETS, 'cluster']) {
  assert.ok(hasExplorerParams('?' + key + '=foo'));
  assert.equal(serialize(parse('?' + key + '=foo')), '');
}
assert.equal(EXPLORER_PARAMS.length, 16);
assert.equal(serialize(parse('?signal=lead&cluster=grouped&lens=custom-glue&group=x&bucket=y')), '');
assert.equal(serialize(parse('?cause=unknown&signal=lead,reported,fixed,maybe,reported')), '?signal=fixed,reported');
assert.equal(serialize(parse('?software=claude,sharepoint,teams,mcp', known)), '?software=mcp');
const all: ExplorerState = {
  ...emptyState(), q: 'lenses', sort: 'severity', cluster: 'all', show: 'studied',
  cause: [...vocabulary.causes].sort(), fix: vocabulary.fixes.map(f => f.id).sort(), level: [...LEVELS].sort(),
  severity: [...SEVERITIES, 'none'].sort(), signal: [...SIGNALS].sort(),
  detect: [...ontology.detection_phases].sort(),
};
assert.deepEqual(parse(serialize(all)), all);
for (const lens of LENSES) {
  for (const q of ['', 'evaluation']) {
    const initial = { ...all, q };
    const selected = toggleLens(initial, lens);
    assert.equal(selected.q, q);
    assert.equal(selected.show, initial.show);
    assert.equal(selected.cluster, 'grouped');
    assert.deepEqual(parse(serialize(selected)), selected);
    assert.ok(pressed(parse(serialize(selected)), lens));
    assert.equal(pressed({ ...selected, software: ['mcp'] }, lens), false);
    assert.equal(pressed({ ...selected, cluster: 'all' }, lens), false);
    assert.deepEqual(toggleLens(selected, lens), { ...emptyState(), q, show: initial.show, sort: defaultSort(q) });
  }
}
console.log(`${checked} legacy states, every causal value, grouping, invalid slugs and five lens round-trips passed.`);
