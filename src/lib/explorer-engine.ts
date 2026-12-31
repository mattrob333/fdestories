import MiniSearch from 'minisearch';
import {
  SORTS, analysis, bestRemoval, comparator, scan,
  type ExplorerState, type ExplorerStory, type FacetCounts, type FilterContext, type Removal, type Sort,
} from './filter';
import { decodeExplorer } from './explorer-payload';

interface SearchDoc { id: string; title: string; org: string; author: string; tags: string; summary: string; body: string }
type TextMap = Record<string, string>;
type Bodies = 'none' | 'loading' | 'ready' | 'failed';
export interface ExplorerRow { story: ExplorerStory; siblings: ExplorerStory[]; hidden: number }
export interface QueryResult {
  rows: ExplorerRow[]; total: number; repeats: number; counts: FacetCounts;
  unanalyzed: number; withoutAnalysis: number; removal: Removal | null;
}
export type Init = { type: 'init'; dataUrl: string; searchUrl: string; labels: TextMap };
type Request = { seq: number; state: ExplorerState; marked: string[] | null };
type Query = Request & { type: 'query'; limit: number };
export type Input = Init | Query | { type: 'bodies' } | (Request & { type: 'export' });
export type Result = QueryResult & { type: 'result'; seq: number; bodies: Bodies };
export type Output = { type: 'boot' } | { type: 'ready'; total: number } | Result
  | { type: 'export'; seq: number; stories: ExplorerStory[] }
  | { type: 'error'; stage: 'data' | 'query' | 'export'; seq?: number };

function newIndex() {
  return new MiniSearch<SearchDoc>({
    fields: ['title', 'org', 'author', 'tags', 'summary', 'body'],
    idField: 'id',
    searchOptions: {
      boost: { title: 4, org: 2, author: 2, tags: 2, summary: 1.5, body: 1 },
      prefix: true, fuzzy: term => term.length > 4 ? 0.15 : false, combineWith: 'AND',
    },
  });
}

/** Group after sorting. Only materialize rows for the requested page, but
 * continue counting repeats and attaching later matches to visible rows. */
export function collapse(stories: ExplorerStory[], sizes: Map<string, number>, grouped: boolean, limit: number) {
  const seen = new Map<string, ExplorerRow | null>();
  const rows: ExplorerRow[] = [];
  let repeats = 0;
  for (const story of stories) {
    const cluster = grouped && analysis(story)?.cluster;
    if (cluster && (sizes.get(cluster) ?? 0) > 1) {
      const row = seen.get(cluster);
      if (row !== undefined) {
        repeats++;
        if (row) {
          row.siblings.push(story);
          row.hidden--;
        }
        continue;
      }
      const first = rows.length < limit ? { story, siblings: [], hidden: sizes.get(cluster)! - 1 } : null;
      seen.set(cluster, first);
      if (first) rows.push(first);
    } else if (rows.length < limit) {
      rows.push({ story, siblings: [], hidden: 0 });
    }
  }
  return { rows, repeats };
}

export class ExplorerEngine {
  private index = newIndex();
  private readonly docs: SearchDoc[];
  private readonly orders = new Map<Sort, ExplorerStory[]>();
  private readonly sizes = new Map<string, number>();
  private lastSearch?: { q: string; scores: Map<string, number> };

  constructor(private readonly stories: ExplorerStory[], labels: TextMap) {
    this.docs = stories.map(s => {
      const cluster = analysis(s)?.cluster;
      if (cluster) this.sizes.set(cluster, (this.sizes.get(cluster) ?? 0) + 1);
      const slugs = [...s.industries, ...s.problems, ...s.software, ...s.phases, s.source];
      return { id: s.id, title: s.title, org: s.org, author: s.author,
        tags: slugs.map(slug => `${labels[slug] ?? ''} ${slug}`).join(' '), summary: s.summary, body: '' };
    });
    this.index.addAll(this.docs);
    for (const sort of SORTS) {
      if (sort !== 'relevance') this.orders.set(sort, [...stories].sort(comparator(sort)));
    }
  }

  async addBodies(bodies: unknown) {
    if (!bodies || typeof bodies !== 'object' || Array.isArray(bodies)) throw new Error('Invalid search data');
    const combined = newIndex();
    await combined.addAllAsync(this.docs.map(doc => {
      const body = Object.hasOwn(bodies, doc.id) ? (bodies as TextMap)[doc.id] : '';
      if (typeof body !== 'string') throw new Error('Invalid body');
      return { ...doc, body };
    }), { chunkSize: 250 });
    this.index = combined;
    this.lastSearch = undefined;
  }

  search(q: string) {
    if (!q) return null;
    if (this.lastSearch?.q === q) return this.lastSearch.scores;
    const scores = new Map(this.index.search(q).map(hit => [String(hit.id), hit.score]));
    this.lastSearch = { q, scores };
    return scores;
  }

  filter(state: ExplorerState, ctx: FilterContext, withCounts = true) {
    const order = this.orders.get(state.sort) ?? this.orders.get('evidence')!;
    const match = scan(order, state, ctx, withCounts);
    if (state.sort === 'relevance' && ctx.scores) match.results.sort(comparator('relevance', ctx.scores));
    return match;
  }

  collapse(results: ExplorerStory[], state: ExplorerState, limit: number) {
    return collapse(results, this.sizes, state.cluster !== 'all', limit);
  }

  query(state: ExplorerState, marked: string[] | null, limit: number): QueryResult {
    const ctx = { scores: this.search(state.q.trim()), marked: marked && new Set(marked) };
    const { results, counts, unanalyzed, excluded } = this.filter(state, ctx);
    return { ...this.collapse(results, state, limit), total: results.length, counts,
      unanalyzed: excluded, withoutAnalysis: unanalyzed,
      removal: results.length ? null : bestRemoval(this.stories, state, ctx) };
  }

  export(state: ExplorerState, marked: string[] | null) {
    const ctx = { scores: this.search(state.q.trim()), marked: marked && new Set(marked) };
    return this.filter(state, ctx, false).results;
  }
}

/** Same queue and index lifetime in both transports. Fetching and message
 * delivery are injected, so this module also runs in command-line tests. */
export function processor(send: (message: Output) => void, load: (url: string) => Promise<unknown>) {
  let engine: ExplorerEngine | undefined;
  let latest: Query | undefined;
  let searchUrl: string;
  let bodies: Bodies = 'none';
  let scheduled = false;
  let stopped = false;

  function schedule() {
    if (!engine || !latest || scheduled || stopped) return;
    scheduled = true;
    setTimeout(() => {
      scheduled = false;
      if (!engine || !latest || stopped) return;
      const { seq, state, marked, limit } = latest;
      try {
        send({ type: 'result', seq, bodies, ...engine.query(state, marked, limit) });
      } catch {
        send({ type: 'error', stage: 'query', seq });
      }
    }, 0);
  }

  async function init(msg: Init) {
    searchUrl = msg.searchUrl;
    try {
      const data = await load(msg.dataUrl);
      if (stopped) return;
      const stories = decodeExplorer(data);
      engine = new ExplorerEngine(stories, msg.labels);
      send({ type: 'ready', total: stories.length });
      schedule();
      if (bodies === 'loading') void indexBodies(engine);
    } catch {
      if (!stopped) send({ type: 'error', stage: 'data' });
    }
  }

  async function indexBodies(target: ExplorerEngine) {
    try {
      const text = await load(searchUrl);
      if (stopped) return;
      await target.addBodies(text);
      bodies = 'ready';
    } catch {
      bodies = 'failed';
    }
    schedule(); // Reuse the latest seq even if the reader didn't type again.
  }

  function receive(message: Input) {
    if (stopped) return;
    switch (message.type) {
      case 'init': void init(message); break;
      case 'query': latest = message; schedule(); break;
      case 'bodies':
        if (bodies !== 'none') break;
        bodies = 'loading';
        if (engine) void indexBodies(engine);
        break;
      case 'export':
        try {
          if (!engine) throw new Error('Explorer loading');
          send({ type: 'export', seq: message.seq, stories: engine.export(message.state, message.marked) });
        } catch {
          send({ type: 'error', stage: 'export', seq: message.seq });
        }
    }
  }
  return { receive, stop: () => { stopped = true; engine = undefined; latest = undefined; } };
}
