// Build guard. Runs last in `bun run build` and exits 1 on any failure, so a bad
// build never replaces the last good deployment.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATALOG_ROOT, SHARD_LIMIT, type CatalogManifest, type CatalogShard } from '../src/lib/catalog';
import { indexEvals } from '../src/lib/eval-compiler';
import type { EvalData } from '../src/lib/eval-data';
import type { GraphData } from '../src/lib/graph';
import { isFallbackPlatformLabel, tagLabel } from '../src/lib/labels';
import { readList } from '../src/lib/sitemap-filter.mjs';
import { checkExplorer } from './check-explorer';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const failures: string[] = [];
const MAX_SHOWN = 12;

/** Records one failed check, listing at most a dozen examples. */
function fail(check: string, items: string[] = []) {
  const shown = items.slice(0, MAX_SHOWN).map((i) => `\n      ${i}`).join('');
  const more = items.length > MAX_SHOWN ? `\n      and ${items.length - MAX_SHOWN} more` : '';
  failures.push(`${check}${shown}${more}`);
}

function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, out);
    else out.push(path);
  }
  return out;
}
const rel = (path: string) => relative(ROOT, path).split(sep).join('/');
const read = (path: string) => readFileSync(path, 'utf8');
const stems = (dir: string) =>
  existsSync(join(ROOT, dir))
    ? readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)).sort()
    : [];

if (!existsSync(DIST)) {
  console.error('check-dist: dist/ does not exist. Run `astro build` first.');
  process.exit(1);
}

const storyIds = stems('content/stories');
const playbookSlugs = stems('content/playbooks');
const templateSlugs = stems('content/templates');
const distFiles = walk(DIST);
const distSet = new Set(distFiles);
const htmlFiles = distFiles.filter((f) => f.endsWith('.html'));
const html = new Map(htmlFiles.map((f) => [f, read(f)]));
const vercelRaw = read(join(ROOT, 'vercel.json'));
const vercel = JSON.parse(vercelRaw) as { redirects?: { source: string }[] };

// 1. Every story, playbook, and template has an HTML page and a Markdown file.
{
  const missing: string[] = [];
  for (const [base, ids] of [['stories', storyIds], ['playbooks', playbookSlugs], ['templates', templateSlugs]] as const) {
    for (const id of ids) {
      for (const ext of ['.html', '.md']) {
        if (!distSet.has(join(DIST, base, id + ext))) missing.push(`dist/${base}/${id}${ext}`);
      }
    }
  }
  if (missing.length) fail('1. Missing story, playbook, or template output:', missing);
}

// 2. Generated files exist, and the API lists exactly the stories in content/.
{
  const required = [
    'evals.html',
    'data/evals.json',
    'data/catalog/index.json',
    'api/index.json',
    'api/graph.json',
    'api/jobs.json',
    'jobs.html',
    'llms.txt',
    'llms-full.txt',
    'feed.xml',
    'kits/fde-field-kit.md',
    'kits/golden-eval-starter.csv',
    'kits/golden-eval-starter.json',
    'kits/fde-stories-claude-skill.md',
    'kits/fde-stories.cursorrules',
  ];
  const missing = required.filter((f) => !distSet.has(join(DIST, f)));
  if (missing.length) fail('2. Missing generated or starter kit files.', missing.map((f) => `dist/${f}`));
  if (!missing.includes('api/index.json')) {
    try {
      const api = JSON.parse(read(join(DIST, 'api/index.json'))) as { stories?: { id: string }[] };
      const apiIds = new Set((api.stories ?? []).map((s) => s.id));
      const have = new Set(storyIds);
      const diff = [
        ...storyIds.filter((id) => !apiIds.has(id)).map((id) => `in content/, not in api/index.json: ${id}`),
        ...[...apiIds].filter((id) => !have.has(id)).map((id) => `in api/index.json, not in content/: ${id}`),
      ];
      if (diff.length) fail('2. api/index.json does not match content/stories. Run `python scripts/validate_content.py`.', diff);
    } catch {
      fail('2. dist/api/index.json is not valid JSON. Run `python scripts/validate_content.py`.');
    }
  }
  let graph: GraphData | undefined;
  if (!missing.includes('api/graph.json')) {
    try {
      graph = JSON.parse(read(join(DIST, 'api/graph.json'))) as GraphData;
      if (!graph.counts || typeof graph.counts.stories_extracted !== 'number' || graph.counts.stories_extracted <= 0) {
        fail('2. dist/api/graph.json has no extracted stories. Run `python scripts/validate_content.py`.');
      }
    } catch {
      fail('2. dist/api/graph.json is not valid JSON. Run `python scripts/validate_content.py`.');
    }
  }
  // Artifact size is advisory. A growing archive must not block the next sync.
  const artifact = <T>(file: string, budget: number): T => {
    const path = join(DIST, file);
    const bytes = statSync(path).size;
    if (bytes > budget) console.warn(`check-dist: warning: ${file} is ${bytes} bytes (budget ${budget}).`);
    return JSON.parse(read(path)) as T;
  };
  if (!missing.includes('data/evals.json') && graph) {
    try {
      const data = artifact<EvalData>('data/evals.json', 1_000_000);
      const { stories } = indexEvals(data);
      const original = new Map(graph.stories.map((s) => [s.id, s.eval_tests]));
      const invalid = stories.filter((s) => JSON.stringify(s.tests) !== JSON.stringify(original.get(s.id)));
      if (data.counts.tests !== graph.counts.eval_tests_total || stories.length !== original.size || invalid.length) {
        fail('2. data/evals.json tests do not match api/graph.json.', invalid.map((s) => s.id));
      }
    } catch (e) {
      fail('2. Invalid data/evals.json: ' + String(e));
    }
  }
  if (!missing.includes('data/catalog/index.json')) {
    try {
      const manifest = artifact<CatalogManifest>('data/catalog/index.json', 24 * 1024);
      const expected = new Set(storyIds);
      const seen = new Set<string>();
      const tests = new Map(graph?.stories.map((s) => [s.id, s.eval_tests.length]));
      const errors: string[] = [];
      if (manifest.v !== 1 || manifest.total !== expected.size) errors.push('Invalid version or total');
      for (const part of manifest.shards) {
        const name = part.url.slice(CATALOG_ROOT.length);
        if (!part.url.startsWith(CATALOG_ROOT) || !/^[a-z0-9_-]+\.json$/.test(name) || name === 'index.json') {
          errors.push('Invalid shard URL: ' + part.url);
          continue;
        }
        const shard = artifact<CatalogShard>('data/catalog/' + name, 150_000);
        if (shard.v !== 1 || shard.problem !== part.problem || shard.stories.length !== part.count ||
            part.count < 1 || part.count > SHARD_LIMIT) errors.push('Invalid shard metadata: ' + name);
        let previous = '';
        for (const row of shard.stories) {
          if (seen.has(row.id)) errors.push('Duplicate catalog story: ' + row.id);
          if (!expected.has(row.id)) errors.push('Unknown catalog story: ' + row.id);
          if (previous > row.id) errors.push('Unsorted shard: ' + name);
          if (row.problems[0] !== shard.problem || row.tests !== (tests.get(row.id) ?? 0)) {
            errors.push('Wrong primary problem or test count: ' + row.id);
          }
          previous = row.id;
          seen.add(row.id);
        }
      }
      for (const id of expected) if (!seen.has(id)) errors.push('Missing catalog story: ' + id);
      if (errors.length) fail('2. Catalog does not match the story archive.', errors);
    } catch (e) {
      fail('2. Invalid catalog manifest or shard: ' + String(e));
    }
  }
  if (!missing.includes('api/jobs.json') && existsSync(join(ROOT, 'content/jobs.json'))) {
    try {
      const distJobs = JSON.parse(read(join(DIST, 'api/jobs.json'))) as { total_count?: number; jobs?: { id?: string }[] };
      const srcJobs = JSON.parse(read(join(ROOT, 'content/jobs.json'))) as { total_count?: number; jobs?: unknown[] };
      if (!Array.isArray(distJobs.jobs) || distJobs.total_count !== distJobs.jobs.length || distJobs.total_count !== srcJobs.total_count) {
        fail('2. dist/api/jobs.json does not match content/jobs.json. Run `python scripts/validate_content.py`.');
      }
      if (existsSync(join(ROOT, 'content/featured_jobs.json'))) {
        const feat = JSON.parse(read(join(ROOT, 'content/featured_jobs.json'))) as { featured?: { id?: string; apply_url?: string }[] };
        const featIds = new Set((feat.featured ?? []).map((f) => f.id).filter(Boolean));
        const leaked = (distJobs.jobs ?? []).filter((j) => j.id && featIds.has(j.id));
        if (leaked.length) fail('2. Featured jobs leaked into dist/api/jobs.json.');
      }
    } catch {
      fail('2. dist/api/jobs.json is not valid JSON.');
    }
  }
}

// 3. Every internal link resolves to a file, a redirect source, or an existing anchor.
{
  const redirects = new Set((vercel.redirects ?? []).map((r) => r.source));
  const idsCache = new Map<string, Set<string>>();
  const idsOf = (file: string) => {
    let ids = idsCache.get(file);
    if (!ids) {
      ids = new Set([...(html.get(file) ?? read(file)).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]!));
      idsCache.set(file, ids);
    }
    return ids;
  };
  const resolveCache = new Map<string, string | null>();
  const resolve = (pathname: string): string | null => {
    if (resolveCache.has(pathname)) return resolveCache.get(pathname)!;
    const clean = decodeURIComponent(pathname).replace(/\/$/, '');
    const candidates = clean === '' ? ['index.html'] : [clean, `${clean}.html`, `${clean}/index.html`];
    let found: string | null = null;
    for (const c of candidates) {
      const file = join(DIST, c);
      if (distSet.has(file)) { found = file; break; }
    }
    resolveCache.set(pathname, found);
    return found;
  };
  const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&#x26;/gi, '&').replace(/&#38;/g, '&').replace(/&quot;/g, '"');
  const broken = new Set<string>();
  for (const [file, text] of html) {
    const page = `/${rel(file).replace(/^dist\//, '').replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')}`;
    for (const m of text.matchAll(/<a\s[^>]*?href="([^"]*)"/g)) {
      const href = decode(m[1]!);
      if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) continue;
      let url: URL;
      try { url = new URL(href, `https://x${page}`); } catch { broken.add(`${rel(file)}: ${href}`); continue; }
      const samePage = href.startsWith('#') || href === '';
      const target = samePage ? file : resolve(url.pathname);
      if (!target) {
        if (!redirects.has(url.pathname.replace(/\/$/, '') || '/')) broken.add(`${rel(file)}: ${href}`);
        continue;
      }
      const hash = decodeURIComponent(url.hash.slice(1));
      if (hash && target.endsWith('.html') && !idsOf(target).has(hash)) broken.add(`${rel(file)}: ${href} (no such anchor)`);
    }
  }
  if (broken.size) fail('3. Broken internal links:', [...broken]);
}

// 4. Nothing asks search engines to stay away.
{
  const bad = [...html].filter(([, t]) => /<meta[^>]+name=["']?robots["']?[^>]*noindex/i.test(t)).map(([f]) => rel(f));
  if (bad.length) fail('4. noindex found in HTML:', bad);
  if (/noindex/i.test(vercelRaw)) fail('4. noindex found in vercel.json.');
}

// 5. Neutral palette only.
{
  const srcFiles = walk(join(ROOT, 'src')).filter((f) => /\.(astro|tsx?|mjs|css)$/.test(f));
  const banned = /(?:^|[\s"'`:([])(?:[a-z-]+:)*-?(?:bg|text|border|ring|outline|fill|stroke|from|via|to|divide|decoration|accent|caret|shadow|placeholder)-(?:slate|blue|indigo|sky|zinc|gray)-\d{2,3}\b|\bgray-\d{2,3}\b/;
  const hits = srcFiles.filter((f) => banned.test(read(f))).map(rel);
  if (hits.length) fail('5. Off-palette utility classes in src/:', hits);

  const allowed = new Set([
    '0a0a0a', '1f1f1d', '2a2a27', '2e2e2b', '91918b', 'a3a39d',
    'f4f2ee', 'ffffff', 'e8e5de', 'd6d3cb', '696963', '52524e', '000000',
    'ff5a1f', 'c23b0a', '15803d', '22c55e', 'b91c1c', 'ef4444',
  ]);
  const normalize = (hex: string) => {
    let h = hex.toLowerCase();
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
    return h.slice(0, 6);
  };
  const off = new Set<string>();
  const scan = (css: string, where: string) => {
    for (const m of css.matchAll(/(?<=[:\s,(])#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![0-9a-zA-Z_-])/g)) {
      if (!allowed.has(normalize(m[1]!))) off.add(`${where}: #${m[1]}`);
    }
    if (/gradient\(/.test(css)) off.add(`${where}: gradient`);
  };
  for (const f of distFiles.filter((f) => f.endsWith('.css'))) scan(read(f), rel(f));
  for (const [f, t] of html) for (const m of t.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) scan(m[1]!, rel(f));
  if (off.size) fail('5. Colors outside the palette in built CSS:', [...off]);
}

// 6. No machine paths or intake paths in the output.
{
  const textual = new Set(['.html', '.md', '.json', '.txt', '.css', '.js', '.xml', '.svg']);
  const needles = ['C:\\Users', 'C:/Users', '/Users/', 'intake/grok'];
  const bad: string[] = [];
  for (const f of distFiles) {
    if (!textual.has(extname(f))) continue;
    const text = html.get(f) ?? read(f);
    const hit = needles.find((n) => text.includes(n));
    if (hit) bad.push(`${rel(f)}: ${hit}`);
  }
  if (bad.length) fail('6. Machine or intake paths in dist/:', bad);
}

// 7. software_types and platforms_used never share a slug.
const usedPlatforms = new Set<string>();
{
  const taxonomy = JSON.parse(read(join(ROOT, 'content/taxonomy.json'))) as Record<string, string[]>;
  const types = new Set<string>(taxonomy.software_types ?? []);
  const platforms = new Set<string>(taxonomy.platforms_used ?? []);
  for (const id of storyIds) {
    const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(read(join(ROOT, 'content/stories', `${id}.md`)))?.[1] ?? '';
    for (const s of readList(fm, 'software_types') as string[]) types.add(s);
    for (const s of readList(fm, 'platforms_used') as string[]) { platforms.add(s); usedPlatforms.add(s); }
  }
  const both = [...types].filter((s) => platforms.has(s));
  if (both.length) fail('7. Slugs in both software_types and platforms_used:', both);
}

{
  const { failures, warnings } = checkExplorer(ROOT, DIST, storyIds);
  if (failures.length) fail('7. Explorer data or taxonomy groups:', failures);
  for (const warning of warnings) console.warn(`check-dist: ${warning}`);
}

// 8. Each page has one H1, a title, a description, and a canonical URL.
{
  const bad: string[] = [];
  for (const [f, t] of html) {
    const problems: string[] = [];
    const h1 = (t.match(/<h1[\s>]/g) ?? []).length;
    if (h1 !== 1) problems.push(`${h1} h1`);
    if (!/<title>[^<]+<\/title>/.test(t)) problems.push('no title');
    if (!/<meta name="description" content="[^"]+"/.test(t)) problems.push('no description');
    if (!/<link rel="canonical" href="https:\/\/fdestories\.com\/[^"]*"/.test(t)) problems.push('no canonical');
    if (problems.length) bad.push(`${rel(f)}: ${problems.join(', ')}`);
  }
  if (bad.length) fail('8. Pages missing required head or heading elements:', bad);
}

// Notice only: platform labels made by the fallback rule for slugs added since the last commit.
{
  let before: Set<string> | null = null;
  try {
    const head = execFileSync('git', ['show', 'HEAD:content/taxonomy.json'], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    before = new Set((JSON.parse(head) as { platforms_used?: string[] }).platforms_used ?? []);
  } catch { /* no commit to compare with yet */ }
  if (before) {
    const fresh = [...usedPlatforms].filter((s) => !before.has(s) && isFallbackPlatformLabel(s)).sort();
    if (fresh.length) {
      console.log('check-dist: new platform labels from the fallback rule. Add an override in src/lib/labels.ts if one reads oddly:');
      for (const slug of fresh) console.log(`  ${slug} -> ${tagLabel('platform', slug)}`);
    }
  }
}

if (failures.length) {
  console.error(`\ncheck-dist: ${failures.length} check${failures.length === 1 ? '' : 's'} failed\n`);
  for (const f of failures) console.error(`  x ${f}\n`);
  process.exit(1);
}
const hubs = htmlFiles.filter((f) => /[\\/](software|problems|industries)[\\/]/.test(f)).length;
console.log(
  `check-dist: all 8 checks passed (${htmlFiles.length} HTML pages: ${storyIds.length} stories, ` +
    `${playbookSlugs.length} playbooks, ${templateSlugs.length} templates, ${hubs} hubs; ` +
    `${storyIds.length + playbookSlugs.length + templateSlugs.length} Markdown files).`,
);
