import { byEvidence, getStories, type Story } from './stories';

const WEIGHTS: [(s: Story) => string[], string, number][] = [
  [(s) => s.data.problem_types, 'p', 3],
  [(s) => s.data.platforms_used, 'f', 3],
  [(s) => s.data.software_types, 's', 2],
  [(s) => s.data.industries, 'i', 1],
];

let cache: Promise<Map<string, Story[]>> | undefined;

/**
 * Four related stories per story. Each shared tag adds weight x ln(N / count(tag)),
 * so a tag that most of the corpus carries adds almost nothing.
 * Built once from an inverted index: cost follows the number of shared tags, not N squared.
 */
export function getRelated(): Promise<Map<string, Story[]>> {
  cache ??= getStories().then((stories) => {
    const n = stories.length;
    const index = new Map<string, { weight: number; ids: number[] }>();
    stories.forEach((story, i) => {
      for (const [values, prefix, weight] of WEIGHTS) {
        for (const slug of new Set(values(story))) {
          const key = `${prefix}:${slug}`;
          let hit = index.get(key);
          if (!hit) index.set(key, (hit = { weight, ids: [] }));
          hit.ids.push(i);
        }
      }
    });
    const out = new Map<string, Story[]>();
    stories.forEach((story, i) => {
      const scores = new Map<number, number>();
      for (const [values, prefix] of WEIGHTS) {
        for (const slug of new Set(values(story))) {
          const hit = index.get(`${prefix}:${slug}`)!;
          const gain = hit.weight * Math.log(n / hit.ids.length);
          if (gain <= 0) continue;
          for (const j of hit.ids) if (j !== i) scores.set(j, (scores.get(j) ?? 0) + gain);
        }
      }
      const ranked = [...scores.entries()]
        .filter(([, score]) => score > 0)
        .sort((a, b) => b[1] - a[1] || byEvidence(stories[a[0]]!, stories[b[0]]!))
        .slice(0, 4)
        .map(([j]) => stories[j]!);
      out.set(story.id, ranked);
    });
    return out;
  });
  return cache;
}
