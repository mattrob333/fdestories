import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { readRights } from '../src/lib/explorer-export';
import { decodeExplorer } from '../src/lib/explorer-payload';
import type { ExplorerData } from '../src/lib/filter';

interface Graph { stories: { id: string }[]; skipped_stories: { id: string }[] }
interface Groups { v: number; groups: { id: string; platforms: string[] }[] }
interface Taxonomy { platforms_used: string[]; software_types: string[] }

const json = <T>(path: string): T => JSON.parse(readFileSync(path, 'utf8'));

// Same restricted scalar syntax as validate_content.py. Read the source, not the generated index.
function sourceRights(path: string) {
  const text = readFileSync(path, 'utf8');
  const header = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text)?.[1] ?? '';
  return ['url', 'usage_rights_status', 'training_eligible'].map(key => {
    const value = new RegExp(`^${key}:[ \\t]*(.+)$`, 'm').exec(header)?.[1]?.trim();
    if (!value) throw new Error(`Missing ${key} in ${path}`);
    return /^(".*"|true|false)$/.test(value) ? JSON.parse(value) : value;
  });
}

export function checkExplorer(root: string, dist: string, storyIds: string[]) {
  const failures: string[] = [];
  const warnings: string[] = [];
  const expected = new Set(storyIds);
  const data = (name: string) => join(dist, 'data', name);
  function check(name: string, run: () => void) {
    try { run(); } catch (error) {
      failures.push(`${name}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  function compare(name: string, ids: string[]) {
    const actual = new Set<string>();
    for (const id of ids) {
      if (actual.has(id)) failures.push(`${name}: duplicate ${id}`);
      if (!expected.has(id)) failures.push(`${name}: unexpected ${id}`);
      actual.add(id);
    }
    for (const id of expected) if (!actual.has(id)) failures.push(`${name}: missing ${id}`);
  }

  check('explorer.json', () => {
    const v1 = json<ExplorerData>(data('explorer.json'));
    if (v1.v !== 1) failures.push('explorer.json: wrong version');
    compare('explorer.json', v1.stories.map(s => s.id));
  });
  check('explorer-v2.json', () => {
    const path = data('explorer-v2.json');
    const bytes = statSync(path).size;
    if (bytes > 2_500_000) warnings.push(`explorer-v2.json is ${bytes} bytes (over 2.5 MB)`);
    const stories = decodeExplorer(json(path));
    compare('explorer-v2.json', stories.map(s => s.id));
    const graph = json<Graph>(join(dist, 'api', 'graph.json'));
    const extracted = new Set(graph.stories.map(s => s.id));
    const skipped = new Set(graph.skipped_stories.map(s => s.id));
    for (const { id, g } of stories) {
      const status = extracted.has(id) ? 'extracted' : skipped.has(id) ? 'skipped' : 'unextracted';
      if (g?.status !== status || (extracted.has(id) && skipped.has(id))) {
        failures.push(`explorer-v2.json: graph status mismatch for ${id}`);
      }
    }
  });
  check('explorer-export.json', () => {
    const rows = readRights(json(data('explorer-export.json')));
    compare('explorer-export.json', Object.keys(rows));
    for (const id of storyIds) {
      if (!Object.hasOwn(rows, id)) continue;
      const source = sourceRights(join(root, 'content', 'stories', id + '.md'));
      if (source.some((value, i) => value !== rows[id]![i])) {
        failures.push(`explorer-export.json: source or rights mismatch for ${id}`);
      }
    }
  });
  check('taxonomy_groups.json', () => {
    const tax = json<Taxonomy>(join(root, 'content', 'taxonomy.json'));
    const groups = json<Groups>(join(root, 'content', 'taxonomy_groups.json'));
    const platforms = new Set(tax.platforms_used);
    const types = new Set(tax.software_types);
    const seen = new Set<string>();
    if (groups.v !== 1) failures.push('taxonomy_groups.json: wrong version');
    for (const group of groups.groups) {
      for (const slug of group.platforms) {
        if (seen.has(slug)) failures.push(`Duplicate platform in stack groups: ${slug}`);
        if (types.has(slug)) failures.push(`Solution type in ${group.id}: ${slug}`);
        else if (!platforms.has(slug)) warnings.push(`Unknown platform in ${group.id}: ${slug}`);
        seen.add(slug);
      }
    }
    for (const slug of platforms) if (!seen.has(slug)) warnings.push(`Ungrouped platform: ${slug}`);
  });
  check('explorer-worker', () => {
    const files = readdirSync(join(dist, '_astro'), { withFileTypes: true });
    if (!files.some(f => f.isFile() && /^explorer-worker(?:-[\w-]+)?\.js$/.test(f.name))) {
      failures.push('Missing explorer-worker bundle in _astro/');
    }
  });
  return { failures, warnings };
}
