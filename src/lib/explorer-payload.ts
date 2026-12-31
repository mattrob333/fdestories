import { LEVELS, SEVERITIES, analysis, type ExplorerStory, type Level } from './filter';

type Head = [id: string, title: string, org: string, author: string, date: string, summary: string,
  tier: ExplorerStory['tier'], source: number, industries: number[], problems: number[], software: number[], phases: number[]];
type Row = [...Head, status: 0 | 1] | [...Head, status: 2, cluster: string | 0, severity: number,
  detect: number, causes: number[], fixes: number[], evals: number, glue: number];
export interface ExplorerV2 {
  v: 2;
  causes: string[];
  fixes: [string, 0 | 1 | 2 | 3][];
  dict: string[];
  rows: Row[];
}
export interface Vocabulary { causes: string[]; fixes: { id: string; level: Level }[] }

function valid(ok: unknown): asserts ok {
  if (!ok) throw new Error('Invalid Explorer v2 data');
}

function lookup(values: string[]) {
  const indices = new Map(values.map((s, i) => [s, i]));
  valid(indices.size === values.length);
  return (key: string) => {
    const n = indices.get(key);
    valid(n !== undefined);
    return n;
  };
}

/** Input is in evidence order. Ontology and link order are intentional. */
export function encodeExplorer(stories: ExplorerStory[], vocabulary: Vocabulary): ExplorerV2 {
  const { causes } = vocabulary;
  const fixes: ExplorerV2['fixes'] = vocabulary.fixes.map(({ id, level }) => {
    const index = LEVELS.indexOf(level);
    valid(index >= 0);
    return [id, index as 0 | 1 | 2 | 3];
  });
  const dict = [...new Set(stories.flatMap(s => {
    const g = analysis(s);
    return [s.source, ...s.industries, ...s.problems, ...s.software, ...s.phases, ...(g ? [g.detect] : [])];
  }))].sort();
  const tag = lookup(dict);
  const cause = lookup(causes);
  const fix = lookup(fixes.map(([id]) => id));
  const rows = stories.map((s): Row => {
    const head: Head = [s.id, s.title, s.org, s.author, s.date, s.summary, s.tier, tag(s.source),
      s.industries.map(tag), s.problems.map(tag), s.software.map(tag), s.phases.map(tag)];
    const g = analysis(s);
    if (!g) return [...head, s.g?.status === 'skipped' ? 1 : 0];
    return [...head, 2, g.cluster === s.id ? 0 : g.cluster, SEVERITIES.indexOf(g.severity), tag(g.detect),
      g.causes.map(c => 2 * cause(c.id) + Number(c.reported)),
      g.fixes.map(f => 2 * fix(f.id) + Number(f.implemented)), g.evals, g.glue];
  });
  return { v: 2, causes, fixes, dict, rows };
}

const integer = (n: unknown): n is number => Number.isSafeInteger(n) && (n as number) >= 0;
function at<T>(values: readonly T[], n: number) {
  valid(integer(n) && n < values.length);
  return values[n]!;
}
const slug = (s: unknown): s is string => typeof s === 'string' && /^[a-z0-9][a-z0-9_-]*$/.test(s);
function slugs(items: string[]) {
  valid(Array.isArray(items) && items.every(slug) && new Set(items).size === items.length);
}
function links<T>(codes: number[], entries: T[]) {
  valid(Array.isArray(codes) && codes.length > 0);
  const ids = new Set<number>();
  return codes.map(n => {
    valid(integer(n));
    const i = Math.floor(n / 2);
    valid(!ids.has(i));
    ids.add(i);
    return [at(entries, i), Boolean(n % 2)] as const;
  });
}

/** Reject an entire damaged response. A partial index would give credible but wrong counts. */
export function decodeExplorer(input: unknown): ExplorerStory[] {
  const data = input as ExplorerV2;
  valid(data?.v === 2 && Array.isArray(data.rows) && Array.isArray(data.fixes));
  slugs(data.dict);
  slugs(data.causes);
  slugs(data.fixes.map(pair => {
    valid(Array.isArray(pair) && pair.length === 2);
    at(LEVELS, pair[1]);
    return pair[0];
  }));
  const seen = new Set<string>();
  const tag = (n: number) => at(data.dict, n);
  const tags = (values: number[]) => {
    valid(Array.isArray(values) && new Set(values).size === values.length);
    return values.map(tag);
  };
  return data.rows.map((r): ExplorerStory => {
    valid(Array.isArray(r) && (r[12] === 2 ? r.length === 20 : (r[12] === 0 || r[12] === 1) && r.length === 13));
    const [id, title, org, author, date, summary, tier] = r;
    valid(slug(id) && !seen.has(id) && [title, org, author, date, summary].every(v => typeof v === 'string'));
    seen.add(id);
    valid(integer(tier) && tier <= 5);
    const story = { id, title, org, author, date, summary, tier, source: tag(r[7]),
      industries: tags(r[8]), problems: tags(r[9]), software: tags(r[10]), phases: tags(r[11]) };
    if (r[12] !== 2) return { ...story, g: { status: r[12] === 1 ? 'skipped' : 'unextracted' } };
    valid((r[13] === 0 || slug(r[13])) && integer(r[18]) && integer(r[19]));
    return { ...story, g: {
      status: 'extracted', cluster: r[13] || id, severity: at(SEVERITIES, r[14]), detect: tag(r[15]),
      causes: links(r[16], data.causes).map(([id, reported]) => ({ id, reported })),
      fixes: links(r[17], data.fixes).map(([[id, level], implemented]) => ({ id, level: LEVELS[level], implemented })),
      evals: r[18], glue: r[19],
    } };
  });
}
