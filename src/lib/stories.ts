// The only module that calls getCollection('stories').
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ExplorerStory } from './filter';
import { cut, wordCount } from './text';

export type StoryEntry = CollectionEntry<'stories'>;

export interface Story {
  id: string;
  entry: StoryEntry;
  data: StoryEntry['data'];
  /** Raw Markdown body, without frontmatter. */
  body: string;
  tier: 1 | 2 | 3 | 4 | 5 | null;
  /** "" when the source date is unknown. */
  date: string;
  href: string;
  mdHref: string;
  wordCount: number;
  depth: 'brief' | 'full';
}

export const BRIEF_BELOW = 250;

const parseTier = (value: string | undefined): Story['tier'] => {
  const n = value ? Number(value.slice(1, 2)) : NaN;
  return n >= 1 && n <= 5 ? (n as 1 | 2 | 3 | 4 | 5) : null;
};

const tierRank = (t: Story['tier']) => t ?? 9;

/** Strongest evidence first, then newest, with unknown dates last, then ID. */
export function byEvidence(a: Story, b: Story): number {
  return (
    tierRank(a.tier) - tierRank(b.tier) ||
    (a.date && b.date ? (a.date < b.date ? 1 : a.date > b.date ? -1 : 0) : a.date ? -1 : b.date ? 1 : 0) ||
    (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
  );
}

let cache: Promise<Story[]> | undefined;

/** Every story, in default (evidence) order. */
export function getStories(): Promise<Story[]> {
  cache ??= getCollection('stories').then((entries) =>
    entries
      .map((entry): Story => {
        const body = entry.body ?? '';
        const words = wordCount(body);
        return {
          id: entry.id,
          entry,
          data: entry.data,
          body,
          tier: parseTier(entry.data.evidence_tier),
          date: entry.data.date === 'unknown' ? '' : entry.data.date,
          href: `/stories/${entry.id}`,
          mdHref: `/stories/${entry.id}.md`,
          wordCount: words,
          depth: words < BRIEF_BELOW ? 'brief' : 'full',
        };
      })
      .sort(byEvidence),
  );
  return cache;
}

export async function getStoryMap(): Promise<Map<string, Story>> {
  return new Map((await getStories()).map((s) => [s.id, s]));
}

export function toExplorerStory(s: Story): ExplorerStory {
  return {
    id: s.id,
    title: s.data.title,
    org: s.data.organization,
    author: s.data.author,
    date: s.date,
    summary: cut(s.data.summary, 240),
    tier: s.tier ?? 0,
    source: s.data.source_type,
    industries: s.data.industries,
    problems: s.data.problem_types,
    software: [...new Set([...s.data.platforms_used, ...s.data.software_types])],
    phases: s.data.engagement_phases,
  };
}
