// Runs when astro.config.mjs loads, outside Astro's runtime, so it reads the
// story files directly instead of using the content collection.
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const STORIES_DIR = fileURLToPath(new URL('../../content/stories/', import.meta.url));
const FIELDS = {
  industries: 'industries',
  problem_types: 'problems',
  software_types: 'software',
  platforms_used: 'software',
};

/** Reads one list-valued frontmatter key, in either `[a, b]` or `- a` form. */
export function readList(frontmatter, key) {
  const lines = frontmatter.split(/\r?\n/);
  const at = lines.findIndex((l) => l.startsWith(`${key}:`));
  if (at === -1) return [];
  const inline = lines[at].slice(key.length + 1).trim();
  const clean = (v) => v.trim().replace(/^["']|["']$/g, '');
  if (inline.startsWith('[')) {
    return inline.replace(/^\[|\]$/g, '').split(',').map(clean).filter(Boolean);
  }
  const out = [];
  for (let i = at + 1; i < lines.length; i += 1) {
    const m = /^\s*-\s+(.*)$/.exec(lines[i]);
    if (!m) break;
    out.push(clean(m[1]));
  }
  return out;
}

function countHubStories() {
  const counts = new Map();
  let files = [];
  try { files = readdirSync(STORIES_DIR).filter((f) => f.endsWith('.md')); } catch { return counts; }
  for (const f of files) {
    const raw = readFileSync(STORIES_DIR + f, 'utf8');
    const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw)?.[1] ?? '';
    const seen = new Set();
    for (const [key, base] of Object.entries(FIELDS)) {
      for (const slug of readList(fm, key)) seen.add(`/${base}/${slug}`);
    }
    for (const path of seen) counts.set(path, (counts.get(path) ?? 0) + 1);
  }
  return counts;
}

const hubCounts = countHubStories();

/** Keeps every page except /404 and hubs with fewer than two stories. */
export function sitemapFilter(page) {
  const path = new URL(page).pathname.replace(/\.html$/, '').replace(/\/$/, '');
  if (path === '/404') return false;
  if (/^\/(software|problems|industries)\/[^/]+$/.test(path)) return (hubCounts.get(path) ?? 0) >= 2;
  return true;
}
