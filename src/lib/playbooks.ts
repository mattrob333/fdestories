import { getCollection, type CollectionEntry } from 'astro:content';
import taxonomy from '../../content/taxonomy.json';
import { tagLabel, titleFromSlug, type TagKind } from './labels';
import { getStoryMap, type Story } from './stories';
import { getTagIndex, tagHref } from './tags';
import { cut, escapeHtml, readingMinutes, stripMarkdown, wordCount } from './text';

export type PlaybookEntry = CollectionEntry<'playbooks'>;

export interface Playbook {
  slug: string;
  entry: PlaybookEntry;
  title: string;
  summary: string;
  date?: string;
  body: string;
  wordCount: number;
  minutes: number;
  /** Stories linked from the body that exist, in order of first mention. */
  cited: Story[];
  href: string;
  mdHref: string;
}

const ORDER = [
  'fde-engagement-playbook',
  'problem-solution-matrix',
  'stack-and-platform-patterns',
  'scoping-call-diagnostic-guide',
  'pitch-cards-and-objection-handlers',
];

const rank = (slug: string) => {
  const i = ORDER.indexOf(slug);
  return i === -1 ? ORDER.length : i;
};

const STORY_LINK =
  /\]\(\s*<?(?:https?:\/\/(?:www\.)?fdestories\.com)?(?:\.\.?\/)*\/?(?:entries|stories)\/([^/#?)\s>]+?)(?:\.md)?(?:#[^)\s>]*)?>?\s*(?:"[^"]*")?\)/g;

function firstParagraph(body: string): string {
  for (const block of body.replace(/\r\n/g, '\n').split(/\n{2,}/)) {
    const t = block.trim();
    if (!t || /^(#|\||```|[-*+] |\d+\. |>)/.test(t)) continue;
    const plain = stripMarkdown(t);
    if (plain) return plain;
  }
  return '';
}

let cache: Promise<Playbook[]> | undefined;

export function getPlaybooks(): Promise<Playbook[]> {
  cache ??= Promise.all([getCollection('playbooks'), getStoryMap()]).then(([entries, stories]) =>
    entries
      .map((entry): Playbook => {
        const body = entry.body ?? '';
        const h1 = /^# +(.+)$/m.exec(body)?.[1]?.trim();
        const cited: Story[] = [];
        const seen = new Set<string>();
        for (const m of body.matchAll(STORY_LINK)) {
          const story = stories.get(m[1]!);
          if (story && !seen.has(story.id)) {
            seen.add(story.id);
            cited.push(story);
          }
        }
        const words = wordCount(body);
        return {
          slug: entry.id,
          entry,
          title: entry.data.title?.trim() || (h1 ? stripMarkdown(h1) : titleFromSlug(entry.id)),
          summary: entry.data.summary?.trim() || cut(firstParagraph(body), 240),
          date: entry.data.date && entry.data.date !== 'unknown' ? entry.data.date : undefined,
          body,
          wordCount: words,
          minutes: readingMinutes(words),
          cited,
          href: `/playbooks/${entry.id}`,
          mdHref: `/playbooks/${entry.id}.md`,
        };
      })
      .sort((a, b) => rank(a.slug) - rank(b.slug) || a.slug.localeCompare(b.slug)),
  );
  return cache;
}

/** Playbooks that cite at least one of the given stories. */
export async function playbooksCiting(storyIds: Set<string>): Promise<Playbook[]> {
  return (await getPlaybooks()).filter((p) => p.cited.some((s) => storyIds.has(s.id)));
}

const KINDS: [TagKind, string[]][] = [
  ['problem', taxonomy.problem_types],
  ['platform', taxonomy.platforms_used],
  ['software', taxonomy.software_types],
  ['industry', taxonomy.industries],
];

/**
 * A heading that is only a taxonomy slug in code, such as `data-quality-silos`,
 * is shown with its label and linked to its hub when that hub exists.
 * Returns the new HTML and a map from heading ID to the label, for the table of contents.
 */
export async function labelSlugHeadings(html: string) {
  const index = await getTagIndex();
  const labels = new Map<string, string>();
  const out = html.replace(
    /<h([2-4]) id="([^"]+)"><code>([a-z0-9][a-z0-9_-]*)<\/code><\/h\1>/g,
    (whole, level: string, id: string, slug: string) => {
      const kind = KINDS.find(([, list]) => list.includes(slug))?.[0];
      if (!kind) return whole;
      const label = tagLabel(kind, slug);
      labels.set(id, label);
      const inner = index.get(kind, slug)
        ? `<a href="${tagHref(kind, slug)}">${escapeHtml(label)}</a>`
        : escapeHtml(label);
      return `<h${level} id="${id}">${inner}</h${level}>`;
    },
  );
  return { html: out, labels };
}
