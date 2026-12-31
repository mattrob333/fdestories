import { SITE } from '../data/maintainer';
import { byId } from './eval-data';
import type { GraphData } from './graph';
import { tagLabel } from './labels';
import type { Story } from './stories';

export const SHARD_LIMIT = 100;
export const CATALOG_ROOT = SITE.url + '/data/catalog/';

type CatalogInput = {
  id: string;
  data: Pick<Story['data'], 'title' | 'organization' | 'date' | 'evidence_tier' | 'summary' | 'url' |
    'problem_types' | 'industries' | 'platforms_used' | 'software_types'>;
};

export interface CatalogRow {
  id: string;
  title: string;
  org: string;
  date: string;
  tier: string;
  summary: string;
  problems: string[];
  industries: string[];
  software: string[];
  tests: number;
  html_url: string;
  markdown_url: string;
  source_url: string;
}
export interface CatalogShard { v: 1; problem: string; stories: CatalogRow[] }
export interface CatalogManifest {
  v: 1;
  total: number;
  note: string;
  shards: { url: string; problem: string; label: string; count: number }[];
}

/** Create all filenames and the manifest in one pass. Always discover part numbers via the manifest. */
export function buildCatalog(stories: readonly CatalogInput[], graph: Pick<GraphData, 'stories'>) {
  const counts = new Map(graph.stories.map((s) => [s.id, s.eval_tests.length]));
  const groups = new Map<string, CatalogRow[]>();
  const ids = new Set<string>();
  for (const { id, data } of [...stories].sort(byId)) {
    if (ids.has(id)) throw new Error('Duplicate catalog story: ' + id);
    ids.add(id);
    const problem = data.problem_types[0];
    if (!problem) throw new Error('Missing primary problem: ' + id);
    const rows = groups.get(problem) ?? [];
    const url = SITE.url + '/stories/' + id;
    rows.push({
      id, title: data.title, org: data.organization, date: data.date, tier: data.evidence_tier ?? 'unrated',
      summary: data.summary, problems: data.problem_types, industries: data.industries,
      software: [...new Set([...data.platforms_used, ...data.software_types])],
      tests: counts.get(id) ?? 0, html_url: url, markdown_url: url + '.md', source_url: data.url,
    });
    groups.set(problem, rows);
  }
  const manifest: CatalogManifest = {
    v: 1, total: ids.size,
    note: 'Every story appears in exactly one shard, by primary problem.',
    shards: [],
  };
  const shards = new Map<string, CatalogShard>();
  for (const problem of [...groups.keys()].sort()) {
    const group = groups.get(problem)!;
    for (let start = 0; start < group.length; start += SHARD_LIMIT) {
      const key = start ? problem + '-' + (start / SHARD_LIMIT + 1) : problem;
      if (key === 'index' || shards.has(key)) throw new Error('Conflicting catalog shard: ' + key);
      const stories = group.slice(start, start + SHARD_LIMIT);
      shards.set(key, { v: 1, problem, stories });
      manifest.shards.push({
        url: CATALOG_ROOT + key + '.json', problem, label: tagLabel('problem', problem), count: stories.length,
      });
    }
  }
  return { manifest, shards };
}
