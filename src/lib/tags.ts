import taxonomy from '../../content/taxonomy.json';
import { tierSlug, tierSlugLabel, TIER_SLUGS } from '../data/tiers';
import type { FacetOption } from './filter';
import { tagLabel, type TagKind } from './labels';
import { getStories, type Story } from './stories';

export interface Tag {
  slug: string;
  kind: TagKind;
  label: string;
  href: string;
  count: number;
  /** In default (evidence) order. */
  stories: Story[];
}

export type HubBase = 'software' | 'problems' | 'industries';

export function tagHref(kind: TagKind, slug: string): string {
  switch (kind) {
    case 'industry': return `/industries/${slug}`;
    case 'problem': return `/problems/${slug}`;
    case 'software':
    case 'platform': return `/software/${slug}`;
    case 'phase': return `/?phase=${slug}#explorer`;
    case 'source': return `/?source=${slug}#explorer`;
  }
}

export interface TagIndex {
  industries: Tag[];
  problems: Tag[];
  platforms: Tag[];
  softwareTypes: Tag[];
  phases: Tag[];
  sources: Tag[];
  tiers: FacetOption[];
  get(kind: TagKind, slug: string): Tag | undefined;
}

const byCountThenLabel = (a: Tag, b: Tag) => b.count - a.count || a.label.localeCompare(b.label, 'en');

function assertNoOverlap(a: Iterable<string>, b: Iterable<string>, where: string) {
  const set = new Set(a);
  const both = [...b].filter((s) => set.has(s));
  if (both.length) {
    throw new Error(
      `software_types and platforms_used overlap in ${where}: ${both.join(', ')}. ` +
        'They share the /software/ namespace, so each slug must be in only one list.',
    );
  }
}

function collect(stories: Story[], kind: TagKind, values: (s: Story) => string[]): Map<string, Tag> {
  const map = new Map<string, Tag>();
  for (const story of stories) {
    for (const slug of new Set(values(story))) {
      let tag = map.get(slug);
      if (!tag) {
        tag = { slug, kind, label: tagLabel(kind, slug), href: tagHref(kind, slug), count: 0, stories: [] };
        map.set(slug, tag);
      }
      tag.count += 1;
      tag.stories.push(story);
    }
  }
  return map;
}

let cache: Promise<TagIndex> | undefined;

/** Tags used by at least one story. Taxonomy entries with no story are not listed. */
export function getTagIndex(): Promise<TagIndex> {
  cache ??= getStories().then((stories) => {
    assertNoOverlap(taxonomy.software_types, taxonomy.platforms_used, 'content/taxonomy.json');
    const maps: Record<TagKind, Map<string, Tag>> = {
      industry: collect(stories, 'industry', (s) => s.data.industries),
      problem: collect(stories, 'problem', (s) => s.data.problem_types),
      platform: collect(stories, 'platform', (s) => s.data.platforms_used),
      software: collect(stories, 'software', (s) => s.data.software_types),
      phase: collect(stories, 'phase', (s) => s.data.engagement_phases),
      source: collect(stories, 'source', (s) => [s.data.source_type]),
    };
    assertNoOverlap(maps.software.keys(), maps.platform.keys(), 'story frontmatter');

    const sorted = (kind: TagKind) => [...maps[kind].values()].sort(byCountThenLabel);
    const phaseOrder = taxonomy.engagement_phases as string[];
    const rank = (slug: string) => {
      const i = phaseOrder.indexOf(slug);
      return i === -1 ? phaseOrder.length : i;
    };
    const tierCounts = new Map<string, number>();
    for (const s of stories) tierCounts.set(tierSlug(s.tier), (tierCounts.get(tierSlug(s.tier)) ?? 0) + 1);

    return {
      industries: sorted('industry'),
      problems: sorted('problem'),
      platforms: sorted('platform'),
      softwareTypes: sorted('software'),
      phases: [...maps.phase.values()].sort((a, b) => rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug)),
      sources: sorted('source'),
      tiers: TIER_SLUGS.filter((slug) => tierCounts.has(slug)).map((slug) => ({
        slug,
        label: tierSlugLabel(slug),
        count: tierCounts.get(slug)!,
      })),
      get: (kind, slug) => maps[kind].get(slug),
    };
  });
  return cache;
}

export const toOption = (t: Tag): FacetOption => ({ slug: t.slug, label: t.label, count: t.count });

/** Platform or software type, whichever a /software/ slug is. */
export async function softwareTag(slug: string): Promise<Tag | undefined> {
  const index = await getTagIndex();
  return index.get('platform', slug) ?? index.get('software', slug);
}

/** Tag links for one story, grouped the way the story rail shows them. */
export function storyTags(story: Story) {
  const make = (kind: TagKind, slugs: string[]) =>
    slugs.map((slug) => ({ slug, kind, label: tagLabel(kind, slug), href: tagHref(kind, slug) }));
  return {
    platforms: make('platform', story.data.platforms_used),
    softwareTypes: make('software', story.data.software_types),
    problems: make('problem', story.data.problem_types),
    industries: make('industry', story.data.industries),
    phases: make('phase', story.data.engagement_phases),
  };
}
