import assert from 'node:assert/strict';
import MiniSearch from 'minisearch';
import { ExplorerEngine, processor, type Output } from '../src/lib/explorer-engine';
import { vocabulary } from '../src/lib/explorer-graph';
import { decodeExplorer, encodeExplorer } from '../src/lib/explorer-payload';
import { BASE_FACETS, CAUSAL_FACETS, FACETS, LEVELS, SEVERITIES, SIGNALS, SORTS, emptyState,
  type ExplorerState, type ExplorerStory, type FacetKey, type Removal } from '../src/lib/filter';
import { stackGroups } from '../src/lib/stack-groups';
import { fixture } from './bench_explorer_10k';

const { stories, labels, bodies } = fixture();
const payload = encodeExplorer(stories, vocabulary);
assert.deepEqual(decodeExplorer(JSON.parse(JSON.stringify(payload))), stories);
function damaged(change: (data: any, row: any[]) => void) {
  const copy = structuredClone(payload);
  change(copy, copy.rows.find(r => r[12] === 2)!);
  assert.throws(() => decodeExplorer(copy), /Invalid Explorer/);
}
damaged(data => data.v = 1);
damaged(data => data.rows.push(data.rows[0]));
damaged((_, row) => row.pop());
damaged((_, row) => row[0] = '');
damaged((_, row) => row[0] = '../path');
damaged((_, row) => row[12] = 0);
damaged((_, row) => row[13] = 1);
damaged(data => data.fixes[0][1] = 4);
damaged(data => data.dict.push(data.dict[0]));
for (const i of [6, 7, 14, 15, 18, 19]) damaged((_, row) => row[i] = -1);
for (const i of [8, 9, 10, 11, 16, 17]) {
  damaged((_, row) => row[i] = [1_000_000]);
  damaged((_, row) => row[i] = [0.5]);
}
const engine = new ExplorerEngine(stories, labels);
const graph = (s: ExplorerStory) => s.g?.status === 'extracted' ? s.g : null;
function base(s: ExplorerStory) {
  return {
    industry: s.industries, problem: s.problems, software: s.software, phase: s.phases, source: [s.source],
    tier: [s.tier ? `t${s.tier}` : 'unrated'],
  };
}
const values: Record<FacetKey, string[]> = {
  ...Object.fromEntries(BASE_FACETS.map(k => [k, [...new Set(stories.flatMap(s => base(s)[k]))]])),
  cause: vocabulary.causes, fix: vocabulary.fixes.map(f => f.id), level: [...LEVELS],
  signal: [...SIGNALS], severity: [...SEVERITIES, 'none'],
  detect: [...new Set(stories.flatMap(s => graph(s)?.detect ?? []))],
} as Record<FacetKey, string[]>;

// An independent, deliberately slow definition. Test each possible replacement
// of one facet by filtering the full corpus again (including same-link checks).
function passes(story: ExplorerStory, s: ExplorerState, marked: Set<string> | null) {
  if (marked && s.show !== 'all' && !marked.has(story.id)) return false;
  const fields = base(story);
  for (const k of BASE_FACETS) {
    if (s[k].length && !fields[k].some(v => s[k].includes(v))) return false;
  }
  const g = graph(story);
  if (s.severity.length && !s.severity.includes(g?.severity ?? 'none')) return false;
  if (s.detect.length && (!g || !s.detect.includes(g.detect))) return false;
  if (s.signal.includes('glue') && !g?.glue) return false;
  if (s.cause.length || s.signal.includes('reported')) {
    if (!g) return false;
    let links = g.causes;
    if (s.signal.includes('lead')) links = links.slice(0, 1);
    if (s.signal.includes('reported')) links = links.filter(c => c.reported);
    if (s.cause.length) links = links.filter(c => s.cause.includes(c.id));
    if (!links.length) return false;
  }
  if (s.fix.length || s.level.length || s.signal.includes('fixed')) {
    if (!g) return false;
    let links = g.fixes;
    if (s.signal.includes('fixed')) links = links.filter(c => c.implemented);
    if (s.level.length) links = links.filter(c => s.level.includes(c.level));
    if (s.fix.length) links = links.filter(c => s.fix.includes(c.id));
    if (!links.length) return false;
  }
  return true;
}

function order(state: ExplorerState, scores?: Map<string, number>) {
  function ranks(s: ExplorerStory) {
    const g = graph(s);
    const evidence = [s.tier || 9, s.date ? -Number(s.date.replaceAll('-', '')) : Infinity];
    if (state.sort === 'oldest') return [s.date ? Number(s.date.replaceAll('-', '')) : Infinity];
    if (state.sort === 'newest') return [evidence[1]!];
    if (state.sort === 'fixes') return [g ? -g.fixes.filter(f => f.implemented).length : 1, ...evidence];
    if (state.sort === 'severity') return [g ? SEVERITIES.indexOf(g.severity) : 3,
      g?.causes.some(c => c.reported) ? 0 : 1, ...evidence];
    if (state.sort === 'relevance') return [-(scores?.get(s.id) ?? 0), ...evidence];
    return evidence;
  }
  return (a: ExplorerStory, b: ExplorerStory) => {
    const left = ranks(a), right = ranks(b);
    for (let i = 0; i < left.length; i++) {
      if (left[i] !== right[i]) return left[i]! - right[i]!;
    }
    return a.id === b.id ? 0 : a.id < b.id ? -1 : 1;
  };
}

function checkState(s: ExplorerState, limit: number) {
  const marked = s.show === 'all' ? null : new Set(stories.filter((_, i) => !(i % 3)).map(s => s.id));
  const run = (state: ExplorerState) => stories.filter(story => passes(story, state, marked));
  const found = run(s).sort(order(s));
  const ids = marked && [...marked];
  const actual = engine.query(s, ids, limit);
  assert.equal(actual.total, found.length);
  assert.deepEqual(engine.export(s, ids).map(story => story.id), found.map(story => story.id));
  const rows = new Map<string, ExplorerStory[]>();
  for (const story of found) {
    const key = (s.cluster === 'grouped' && graph(story)?.cluster) || story.id;
    const members = rows.get(key) ?? [];
    members.push(story);
    rows.set(key, members);
  }
  assert.equal(actual.repeats, found.length - rows.size);
  assert.deepEqual(actual.rows, [...rows.values()].slice(0, limit).map(([story, ...siblings]) => {
    const cluster = graph(story!)?.cluster;
    const size = stories.filter(v => graph(v)?.cluster === cluster).length;
    return { story, siblings, hidden: s.cluster === 'grouped' && cluster ? size - 1 - siblings.length : 0 };
  }));
  assert.equal(actual.withoutAnalysis, found.filter(story => !graph(story)).length);
  const notice = !s.severity.includes('none') && CAUSAL_FACETS.some(k => s[k].length);
  const baseOnly = { ...s, severity: ['none'], detect: [], cause: [], fix: [], level: [], signal: [] };
  assert.equal(actual.unanalyzed, notice ? run(baseOnly).length : 0);
  let removal: Removal | null = null;
  for (const k of FACETS) {
    for (const slug of values[k]) {
      const choice = k === 'signal' ? [...s.signal, slug] : [slug];
      const expected = k === 'signal' && slug === 'lead' && !s.cause.length ? 0 : run({ ...s, [k]: choice }).length;
      assert.equal(actual.counts[k][slug] ?? 0, expected, `${k} ${slug} for ${JSON.stringify(s)}`);
    }
    if (!found.length) {
      for (const slug of s[k]) {
        const next = { ...s, [k]: s[k].filter(v => v !== slug) };
        if (!next.cause.length) next.signal = next.signal.filter(v => v !== 'lead');
        const count = run(next).length;
        if (count > (removal?.count ?? 0)) removal = { kind: k, value: slug, count };
      }
    }
  }
  if (!found.length && marked) {
    const count = run({ ...s, show: 'all' }).length;
    if (count > (removal?.count ?? 0)) removal = { kind: 'show', value: s.show, count };
  }
  assert.deepEqual(actual.removal, removal);
}

let seed = 177;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pick = <T>(arr: readonly T[]) => arr[Math.floor(rand() * arr.length)]!;
for (let i = 0; i < 100; i++) {
  const s = emptyState();
  s.cluster = i % 5 ? 'grouped' : 'all';
  s.show = i % 8 ? 'all' : i % 16 ? 'saved' : 'studied';
  s.sort = SORTS[i % SORTS.length]!;
  for (let j = 0; j < i % 6; j++) {
    const k = pick(FACETS);
    const slug = pick(values[k]);
    if (slug && !s[k].includes(slug)) s[k].push(slug);
  }
  if (!s.cause.length) s.signal = s.signal.filter(v => v !== 'lead');
  checkState(s, (i % 3 + 1) * 24);
}
console.log('100 generated states match brute-force facets, ordering, groups, notices, exports and recovery.');


// Baseline StoryExplorer.buildIndex, intentionally separate from the production index.
function referenceIndex(text: Record<string, string> | null) {
  const index = new MiniSearch({
    fields: ['title', 'org', 'author', 'tags', 'summary', 'body'],
    idField: 'id',
    searchOptions: {
      boost: { title: 4, org: 2, author: 2, tags: 2, summary: 1.5, body: 1 },
      prefix: true, fuzzy: term => term.length > 4 ? 0.15 : false, combineWith: 'AND',
    },
  });
  index.addAll(stories.map(s => {
    const slugs = [...s.industries, ...s.problems, ...s.software, ...s.phases, s.source];
    return { id: s.id, title: s.title, org: s.org, author: s.author,
      tags: slugs.map(slug => `${labels[slug] ?? ''} ${slug}`).join(' '), summary: s.summary, body: text?.[s.id] ?? '' };
  }));
  return index;
}
const queries = ['spotify', 'mcp', 'evals', 'agent', 'incident', 'prompt injection', 'OpenAI', 'Claude', 'retrieval',
  'customer support', 'microsoft', 'handoff', 'golden', 'data qualty', 'healthcare', 'latency', 'migrations',
  'slack', 'github', 'rollback'];
for (const text of [null, bodies]) {
  if (text) await engine.addBodies(text);
  const ref = referenceIndex(text);
  for (const q of queries) {
    const scores = new Map(ref.search(q).map(hit => [String(hit.id), hit.score]));
    const s: ExplorerState = { ...emptyState(), q, sort: 'relevance' };
    assert.deepEqual(engine.export(s, null).map(v => v.id),
      stories.filter(v => scores.has(v.id)).sort(order(s, scores)).map(v => v.id), q);
  }
}
console.log('20 queries preserve baseline search order, with and without bodies.');

const bare: ExplorerStory = { id: 'plain', title: 'Orchard', org: 'Org', author: '', date: '', summary: '',
  tier: 1, source: 'case-study', industries: [], problems: [], software: ['new-tool'], phases: [],
  g: { status: 'unextracted' } };
const noGraph = new ExplorerEngine([bare], {});
assert.equal(noGraph.query({ ...emptyState(), severity: ['none'] }, null, 24).total, 1);
assert.equal(noGraph.query({ ...emptyState(), signal: ['reported'] }, null, 24).unanalyzed, 1);
assert.equal(new ExplorerEngine([], {}).query(emptyState(), null, 24).total, 0);
assert.deepEqual(decodeExplorer(encodeExplorer([], { causes: [], fixes: [] })), []);
assert.equal(stackGroups([{ slug: 'new-tool', label: 'New tool', count: 1 }], [])[0]?.label, 'Not yet grouped');
const splitQuery = { ...emptyState(), q: 'orchard raspberry' };
assert.equal(noGraph.query(splitQuery, null, 24).total, 0);
await noGraph.addBodies({ other: 'pear', plain: 'raspberry' });
assert.equal(noGraph.query(splitQuery, null, 24).total, 1);
assert.equal(noGraph.query({ ...emptyState(), q: 'unfindable' }, null, 24).removal?.kind, 'q');

const lead: ExplorerStory = { ...bare, id: 'a', g: { status: 'extracted', cluster: 'shared', severity: 'high',
  detect: 'test', evals: 1, glue: 0,
  causes: [{ id: 'first', reported: false }, { id: 'other', reported: true }],
  fixes: [{ id: 'tested', level: 'process', implemented: true }, { id: 'advice', level: 'process', implemented: false },
    { id: 'untested', level: 'architecture', implemented: false }] } };
const siblings = new ExplorerEngine([lead, { ...lead, id: 'b', software: [] }, { ...lead, id: 'c', software: [] }], {});
const ask = (state: Partial<ExplorerState>) => siblings.query({ ...emptyState(), ...state }, null, 24);
assert.equal(ask({ cause: ['first'], signal: ['reported'] }).total, 0);
assert.equal(ask({ cause: ['other'], signal: ['lead'] }).total, 0);
assert.equal(ask({ fix: ['tested'], level: ['architecture'] }).total, 0);
assert.equal(ask({ level: ['architecture'], signal: ['fixed'] }).total, 0);
assert.equal(ask({ fix: ['advice'], signal: ['fixed'] }).total, 0);
assert.equal(ask({}).counts.level.process, 3);
const filtered = siblings.query({ ...emptyState(), show: 'saved' }, ['b', 'c'], 24);
assert.equal(filtered.rows[0]?.story.id, 'b');
assert.equal(filtered.rows[0]?.siblings[0]?.id, 'c');
assert.equal(filtered.rows[0]?.hidden, 1);
assert.equal(filtered.repeats, 1);

// Send several changes while the index is loading. Only the newest query
// may run, and the combined index must rerun that same sequence number.
const output: Output[] = [];
let release!: (b: unknown) => void;
const pending = new Promise(resolve => { release = resolve; });
const runner = processor(m => output.push(m), async url =>
  url === 'meta' ? encodeExplorer([bare], { causes: [], fixes: [] }) : pending);
runner.receive({ type: 'init', labels: {}, dataUrl: 'meta', searchUrl: 'text' });
runner.receive({ type: 'bodies' });
for (const seq of [1, 2, 3]) runner.receive({ type: 'query', seq, state: splitQuery, marked: null, limit: 24 });
async function until(n: number) {
  for (let i = 0; i < 100 && output.length < n; i++) await new Promise(resolve => setTimeout(resolve, 5));
  assert.equal(output.length, n);
}
await until(2);
release({ plain: 'raspberry' });
await until(3);
assert.deepEqual(output.flatMap(m => m.type === 'result' ? [[m.seq, m.total, m.bodies]] : []),
  [[3, 0, 'loading'], [3, 1, 'ready']]);
runner.stop();
console.log('Payload validation, edge cases, same-link qualifiers, repeat promotion and worker queue passed.');
