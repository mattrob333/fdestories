import { getCollection, type CollectionEntry } from 'astro:content';
import { getStoryMap, type Story } from './stories';
import { readingMinutes, wordCount } from './text';

export type TemplateEntry = CollectionEntry<'templates'>;
export type TemplatePhase = 'pre-build' | 'legal-governance' | 'build-safety' | 'rollout-handoff';

export interface Template {
  slug: string;
  entry: TemplateEntry;
  title: string;
  phase: TemplatePhase;
  phaseLabel: string;
  order: number;
  audience: string;
  whenToUse: string;
  summary: string;
  prevents: string;
  legalNotice: boolean;
  aiPrompt: string;
  downloadExtras: { label: string; href: string }[];
  date?: string;
  body: string;
  wordCount: number;
  minutes: number;
  cited: Story[];
  href: string;
  mdHref: string;
}

export const TEMPLATE_PHASES: {
  id: TemplatePhase;
  title: string;
  short: string;
  description: string;
}[] = [
  {
    id: 'pre-build',
    title: 'Phase 1 · Scope, ownership & qualification',
    short: 'Scope & ownership',
    description: 'Lock one operator decision, contract SME time, open access tickets early, or qualify out before writing code.',
  },
  {
    id: 'legal-governance',
    title: 'Phase 2 · Legal & security',
    short: 'Legal & security',
    description: 'Plain-English clause checklists and a 1-page InfoSec data-flow brief to clear procurement without multi-week stalls.',
  },
  {
    id: 'build-safety',
    title: 'Phase 3 · Evals & safety',
    short: 'Evals & safety',
    description: 'Define write boundaries, kill switches, and a 30-case golden evaluation set covering the top failure traps.',
  },
  {
    id: 'rollout-handoff',
    title: 'Phase 4 · Rollout & handoff',
    short: 'Rollout & handoff',
    description: 'Shadow-to-live readiness gates, spend/latency alarms, and a Day-2 runbook the customer can run alone.',
  },
];

const STORY_LINK =
  /\]\(\s*<?(?:https?:\/\/(?:www\.)?fdestories\.com)?(?:\.\.?\/)*\/?(?:entries|stories)\/([^/#?)\s>]+?)(?:\.md)?(?:#[^)\s>]*)?>?\s*(?:"[^"]*")?\)/g;

let cache: Promise<Template[]> | undefined;

export function getTemplates(): Promise<Template[]> {
  cache ??= Promise.all([getCollection('templates'), getStoryMap()]).then(([entries, stories]) =>
    entries
      .map((entry): Template => {
        const d = entry.data;
        const body = entry.body ?? '';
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
          title: d.title,
          phase: d.phase,
          phaseLabel: d.phase_label,
          order: d.order,
          audience: d.audience,
          whenToUse: d.when_to_use,
          summary: d.summary,
          prevents: d.prevents,
          legalNotice: d.legal_notice,
          aiPrompt: d.ai_prompt,
          downloadExtras: d.download_extras ?? [],
          date: d.date && d.date !== 'unknown' ? d.date : undefined,
          body,
          wordCount: words,
          minutes: readingMinutes(words),
          cited,
          href: `/templates/${entry.id}`,
          mdHref: `/templates/${entry.id}.md`,
        };
      })
      .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug)),
  );
  return cache;
}

export async function getTemplateMap(): Promise<Map<string, Template>> {
  return new Map((await getTemplates()).map((t) => [t.slug, t]));
}
