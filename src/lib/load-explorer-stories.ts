import { decodeExplorer } from './explorer-payload';
import type { ExplorerData, ExplorerStory } from './filter';

let cached: Promise<ExplorerStory[]> | null = null;

function isValidV1Story(row: unknown): row is ExplorerStory {
  if (!row || typeof row !== 'object') return false;
  const s = row as Record<string, unknown>;
  return (
    typeof s.id === 'string' &&
    s.id.length > 0 &&
    Array.isArray(s.software) &&
    Array.isArray(s.industries) &&
    Array.isArray(s.problems)
  );
}

/** Load causal-graph Explorer v2 stories once per session, with automatic v1 fallback. */
export function loadExplorerStories(): Promise<ExplorerStory[]> {
  if (cached) return cached;
  const run = (async (): Promise<ExplorerStory[]> => {
    try {
      const res = await fetch('/data/explorer-v2.json', { signal: AbortSignal.timeout(8000) });
      if (res.ok) {
        const json: unknown = await res.json();
        const decoded = decodeExplorer(json);
        if (decoded.length === 0) throw new Error('Empty Explorer v2 data');
        return decoded;
      }
    } catch {
      // Fall back to v1 index if v2 is unavailable, stalled, empty, or malformed.
    }
    const res = await fetch('/data/explorer.json', { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error('Explorer index unavailable');
    const data = (await res.json()) as Partial<ExplorerData>;
    if (!Array.isArray(data?.stories)) throw new Error('Invalid Explorer v1 data');
    const valid = data.stories.filter(isValidV1Story);
    if (valid.length === 0) throw new Error('Empty Explorer v1 data');
    return valid;
  })();

  cached = run.catch((err) => {
    cached = null;
    throw err;
  });
  return cached;
}
