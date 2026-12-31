/** Local only. Uses the same bounded body extraction, wire format and index as the site. */
import { readFileSync } from 'node:fs';
import { cpus, totalmem } from 'node:os';
import { gzipSync } from 'node:zlib';
import { ExplorerEngine } from '../src/lib/explorer-engine';
import { vocabulary, withAnalysis } from '../src/lib/explorer-graph';
import { decodeExplorer, encodeExplorer } from '../src/lib/explorer-payload';
import { analysis, comparator, emptyState, type ExplorerStory, type ExplorerState } from '../src/lib/filter';
import { tagLabel } from '../src/lib/labels';
import type { Story } from '../src/lib/stories';
import { searchText } from '../src/lib/story-body';
import { cut } from '../src/lib/text';

type Source = Story['data'] & { id: string };
const json = (name: string) => JSON.parse(readFileSync(new URL('../content/' + name, import.meta.url), 'utf8'));

export function fixture(size?: number) {
  const source: Source[] = json('index.json').stories;
  const total = size ?? source.length;
  const cap = Math.min(1200, Math.floor(2_400_000 / Math.max(1, total)));
  const labels: Record<string, string> = {};
  const tax = json('taxonomy.json');
  for (const [key, kind] of [['industries', 'industry'], ['problem_types', 'problem'], ['engagement_phases', 'phase'],
    ['source_types', 'source'], ['platforms_used', 'platform'], ['software_types', 'software']] as const) {
    for (const slug of tax[key]) labels[slug] = tagLabel(kind, slug);
  }
  const base = source.map(data => {
    const md = readFileSync(new URL(`../content/stories/${data.id}.md`, import.meta.url), 'utf8');
    const body = md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
    const text = searchText({ data, body } as Story, cap);
    const story = withAnalysis({
      id: data.id, title: data.title, org: data.organization, author: data.author, summary: cut(data.summary, 240),
      tier: Number(data.evidence_tier?.slice(1) ?? 0) as ExplorerStory['tier'], date: data.date === 'unknown' ? '' : data.date,
      source: data.source_type, industries: data.industries, problems: data.problem_types, phases: data.engagement_phases,
      software: [...new Set([...data.platforms_used, ...data.software_types])],
    });
    return { story, text };
  });
  // Keep copies one corpus apart on the wire. Co-locating duplicate titles
  // would give gzip a misleading advantage that a growing archive won't have.
  const compare = comparator('evidence');
  base.sort((a, b) => compare(a.story, b.story));
  const bodies: Record<string, string> = {};
  const stories = Array.from({ length: total }, (_, i) => {
    const { story, text } = base[i % base.length]!;
    const suffix = size ? '-' + Math.floor(i / base.length) : '';
    const token = size ? ` record${i}` : '';
    const id = story.id + suffix;
    bodies[id] = text;
    const g = analysis(story);
    return { ...story, id, title: story.title + token, summary: story.summary + token,
      g: g ? { ...g, cluster: g.cluster + suffix } : story.g };
  });
  return { stories, bodies, labels };
}

function payload(stories: ExplorerStory[], rawLimit: number, gzipLimit: number) {
  const text = JSON.stringify(encodeExplorer(stories, vocabulary));
  const raw = Buffer.byteLength(text);
  const gzip = gzipSync(text).length;
  console.log(`${stories.length} rows: ${raw} raw / ${gzip} gzip bytes`);
  if (raw > rawLimit || gzip > gzipLimit) process.exitCode = 1;
  return text;
}

const states: ExplorerState[] = [
  {}, { severity: ['critical'], sort: 'severity' }, { software: ['mcp'], signal: ['reported'] },
  { sort: 'fixes', signal: ['fixed'] }, { tier: ['t1', 't2'], sort: 'newest', signal: ['glue'] },
  { cause: ['model-reasoning-or-context-limit'], signal: ['lead', 'reported'] },
  { industry: ['healthcare'], sort: 'oldest' }, { level: ['architecture', 'process'], signal: ['fixed'] },
  { severity: ['none'], signal: ['reported'] }, { cluster: 'all', sort: 'severity' },
].map(s => ({ ...emptyState(), ...s }) as ExplorerState);
const queries = ['spotify', 'evaluation', 'mcp', 'validation', 'healthcare', 'data quality', 'agent workflow',
  'github', 'enterprise', 'salesforce', 'routing', 'latency', 'context', 'deployment', 'handoff', 'evals',
  'llm', 'manual review', 'retrieval', 'authorization'];

async function bench() {
  console.log(cpus()[0]?.model, Math.round(totalmem() / 2 ** 30), 'GiB', 'Bun', process.versions.bun);
  const live = fixture();
  const small = live.stories.length <= 674;
  payload(live.stories, small ? 450_000 : Infinity, small ? 160_000 : Infinity);
  const { stories, labels, bodies } = fixture(10_000);
  const wire = payload(stories, 6_000_000, 2_500_000);
  const start = () => new ExplorerEngine(decodeExplorer(JSON.parse(wire)), labels);
  const samples = 200;
  function report(name: string, times: number[], budget = Infinity) {
    times.sort((a, b) => a - b);
    const p = (n: number) => times[Math.ceil(times.length * n) - 1]!;
    const failed = p(.95) > budget;
    console.log(`${name} (n=${times.length}): p50 ${p(.50).toFixed(2)} ms, p95 ${p(.95).toFixed(2)} ms${failed ? ' OVER BUDGET' : ''}`);
    if (failed) process.exitCode = 1;
  }
  function measure(name: string, run: (s: ExplorerState, i: number) => unknown, budget?: number) {
    const times: number[] = [];
    for (let i = 0; i < samples + 40; i++) {
      const state = states[i % states.length]!;
      const t = performance.now();
      run(state, i);
      if (i >= 40) times.push(performance.now() - t);
    }
    report(name, times, budget);
  }
  // Use different adjacent queries so the one-entry score cache is never timed as search.
  const engine = start();
  measure('filter + sort', s => engine.filter(s, {}, false));
  measure('filter + sort + facet counts', s => engine.filter(s, {}));
  measure('collapse all matches', s => engine.collapse(stories, s, 24));
  measure('filter + count + sort + group', s => engine.query(s, null, 24), 40);
  measure('metadata search', (_, i) => engine.search(queries[i % queries.length]!), 40);
  await engine.addBodies(bodies);
  measure('combined search', (_, i) => engine.search(queries[i % queries.length]!));
  const init: number[] = [], combined: number[] = [];
  // --quick is only for development iteration. The acceptance run samples even cold index construction 200 times.
  const builds = process.argv.includes('--quick') ? 1 : samples;
  for (let i = 0; i < builds; i++) {
    const t = performance.now();
    const fresh = start();
    const t1 = performance.now();
    await fresh.addBodies(bodies);
    init.push(t1 - t);
    combined.push(performance.now() - t1);
    if ((i + 1) % 25 === 0) console.log(`Index samples ${i + 1}/${builds}`);
  }
  report('parse + decode + metadata index', init, 3_000);
  report('combined index with bodies', combined, 5_000);
}

if (import.meta.main) await bench();
