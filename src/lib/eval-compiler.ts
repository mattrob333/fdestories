import { SITE } from '../data/maintainer';
import type { TierNumber } from '../data/tiers';
import { byId, type EvalData, type Severity } from './eval-data';

export const FACETS = ['software', 'industry', 'problem', 'cause'] as const;
export const FORMATS = ['checklist', 'pytest', 'csv', 'agents'] as const;
export type Facet = typeof FACETS[number];
export type Format = typeof FORMATS[number];
export type EvalFilters = Record<Facet, string[]> & { tier: 'strong' | 'all'; format: Format };
type Known = Record<Facet, Set<string>>;

export const defaultFilters = (): EvalFilters => ({
  software: [], industry: [], problem: [], cause: [], tier: 'strong', format: 'checklist',
});

export function parseFilters(search: string, known: Known): EvalFilters {
  const params = new URLSearchParams(search);
  const state = defaultFilters();
  for (const key of FACETS) {
    const values = params.getAll(key).flatMap((s) => s.split(',')).map((s) => s.trim().toLowerCase());
    state[key] = [...new Set(values.filter((s) => known[key].has(s)))].sort();
  }
  if (params.get('tier') === 'all') state.tier = 'all';
  state.format = FORMATS.find((f) => f === params.get('format')) ?? 'checklist';
  return state;
}

export function serializeFilters(state: EvalFilters): string {
  const params = new URLSearchParams();
  for (const key of FACETS) {
    if (state[key].length) params.set(key, [...new Set(state[key])].sort().join(','));
  }
  if (state.tier === 'all') params.set('tier', 'all');
  if (state.format !== 'checklist') params.set('format', state.format);
  const query = params.toString().replace(/%2C/g, ',');
  return query ? '?' + query : '';
}

type IndexedStory = Record<Facet, string[]> & {
  id: string; title: string; tier: TierNumber; severity: Severity; cluster: string;
  implemented: string[]; tests: string[];
};
export interface EvalIndex {
  known: Known;
  stories: IndexedStory[];
  causes: EvalData['causes'];
  fixes: EvalData['fixes'];
}

const priority = { critical: 0, high: 1, medium: 2 };
const hasText = (value: unknown) => typeof value === 'string' && value.trim().length > 0;

/** Decode once per load. Never send this expanded data as island props. */
export function indexEvals(data: EvalData): EvalIndex {
  if (data.v !== 1 || !data.causes || !Array.isArray(data.fixes) ||
      !Array.isArray(data.stories) || !Array.isArray(data.dict)) throw new Error('Unsupported test index.');
  // Reject incomplete records here so a stale response leaves the starter plan and retry button intact.
  if (!data.fixes.every((f) => [f.id, f.label, f.level, f.rule].every(hasText))) {
    throw new Error('Invalid test index rule.');
  }
  const fixIds = new Set(data.fixes.map((fix) => fix.id));
  const storyIds = new Set<string>();
  const known: Known = { software: new Set(), industry: new Set(), problem: new Set(), cause: new Set() };
  const decode = (indices: number[]) => indices.map((i) => {
    const slug = data.dict[i];
    if (!Number.isInteger(i) || !hasText(slug)) throw new Error('Invalid test index reference.');
    return slug;
  });
  const stories = data.stories.map(([id, title, , tier, severity, cluster, software, industries, problems, causes, fixes, tests]) => {
    const story = {
      id, title, tier, severity, cluster, tests,
      software: decode(software), industry: decode(industries), problem: decode(problems),
      cause: decode(causes), implemented: decode(fixes),
    };
    if (![id, title, cluster].every(hasText) || storyIds.has(id) || ![1, 2, 3, 4, 5].includes(tier) ||
        !Object.hasOwn(priority, severity) || !Array.isArray(tests) || !tests.every(hasText) ||
        story.cause.some((slug) => !hasText(data.causes[slug])) || story.implemented.some((slug) => !fixIds.has(slug))) {
      throw new Error('Invalid test index record.');
    }
    storyIds.add(id);
    for (const key of FACETS) for (const slug of story[key]) known[key].add(slug);
    return story;
  });
  if (stories.length !== data.counts.stories ||
      stories.reduce((n, s) => n + s.tests.length, 0) !== data.counts.tests) {
    throw new Error('Incomplete test index.');
  }
  return { stories, known, causes: data.causes, fixes: data.fixes };
}

export interface TestIdea {
  id: string;
  storyId: string;
  title: string;
  tier: TierNumber;
  severity: Severity;
  primaryCause: string;
  causes: string[];
  text: string;
}

export function byEvidenceRisk(a: Pick<IndexedStory, 'id' | 'tier' | 'severity'>, b: typeof a) {
  return priority[a.severity] - priority[b.severity] || a.tier - b.tier || byId(a, b);
}

export function matchEvals(index: EvalIndex, filters: EvalFilters) {
  const selected = new Set(filters.software);
  const stories = index.stories
    .filter((s) => (filters.tier === 'all' || s.tier <= 2) &&
      FACETS.every((key) => !filters[key].length || s[key].some((slug) => filters[key].includes(slug))))
    .map((story) => ({ story, score: story.software.filter((slug) => selected.has(slug)).length }))
    .sort((a, b) => b.score - a.score || byEvidenceRisk(a.story, b.story))
    .map(({ story }) => story);
  const tests: TestIdea[] = stories.flatMap((s) => s.tests.map((text, i) => ({
    id: `${s.id}#${i + 1}`, storyId: s.id, title: s.title, tier: s.tier, severity: s.severity,
    primaryCause: s.cause[0], causes: s.cause.map((id) => index.causes[id]), text,
  })));
  return { stories, tests };
}

export function starterPack(tests: readonly TestIdea[]): TestIdea[] {
  const chosen = new Set<string>();
  const stories = new Set<string>();
  const causes = new Map<string, number>();
  // First allow repeat stories, then repeat causes only if still short.
  for (let pass = 0; pass < 3 && chosen.size < 12; pass++) {
    for (const test of tests) {
      if (chosen.size >= 12) break;
      const cause = test.primaryCause;
      const count = causes.get(cause) ?? 0;
      if (chosen.has(test.id) || (pass === 0 && stories.has(test.storyId)) || (pass < 2 && count >= 3)) continue;
      chosen.add(test.id);
      stories.add(test.storyId);
      causes.set(cause, count + 1);
    }
  }
  return tests.filter((t) => chosen.has(t.id));
}

const storyUrl = (id: string) => `${SITE.url}/stories/${encodeURIComponent(id)}`;
const line = (text: string) => text.replace(/[\r\n\u2028\u2029]+/g, ' ').trim();

export function checklist(tests: readonly TestIdea[]): string {
  const groups = new Map<string, string[]>();
  for (const t of tests) {
    const cause = t.causes[0] ?? 'Other';
    const items = groups.get(cause) ?? [];
    items.push(`- [ ] ${line(t.text)} [T${t.tier} source](${storyUrl(t.storyId)})`);
    groups.set(cause, items);
  }
  return [...groups].map(([cause, items]) => `## ${cause}\n\n${items.join('\n')}`).join('\n\n') + '\n';
}

export function pytest(tests: readonly TestIdea[]): string {
  const names = new Set<string>();
  const functions = tests.map((t) => {
    const base = 'test_' + t.id.replace(/[^a-zA-Z0-9_]/g, '_');
    let name = base;
    for (let n = 2; names.has(name); n++) name = base + '_' + n;
    names.add(name);
    // A JSON string literal is also a quoted Python docstring. No executable interpolation.
    return `def ${name}():\n    ${JSON.stringify(t.text)}\n    # ${storyUrl(t.storyId)}\n    pytest.skip("Add inputs and assertions")`;
  });
  return ['# Test skeletons from FDE Stories. Each case skips until you add assertions.\nimport pytest', ...functions].join('\n\n\n') + '\n';
}

function csvCell(value: string): string {
  const safe = /^\s*[=+@-]/.test(value) ? "'" + value : value;
  return /[",\r\n]/.test(safe) ? '"' + safe.replace(/"/g, '""') + '"' : safe;
}

export function csv(tests: readonly TestIdea[]): string {
  const columns = 'case_id,test,root_causes,severity,evidence_tier,story_title,story_url';
  return [columns, ...tests.map((t) => [
    t.id, t.text, t.causes.join(' | '), t.severity, 'T' + t.tier, t.title, storyUrl(t.storyId),
  ].map(csvCell).join(','))].join('\r\n') + '\r\n';
}

export function agentRules(index: EvalIndex, matching: readonly IndexedStory[]) {
  const clusters = new Set(matching.map((s) => s.cluster));
  return index.fixes.filter((fix) => fix.level !== 'process').map((fix) => {
    const examples = matching.filter((s) => s.implemented.includes(fix.id));
    return {
      id: fix.id, rule: fix.rule, count: new Set(examples.map((s) => s.cluster)).size,
      total: clusters.size, example: examples[0]?.id,
    };
  }).filter((rule) => rule.count >= 2)
    .sort((a, b) => b.count - a.count || byId(a, b)).slice(0, 8);
}

export function agents(filters: EvalFilters, index: EvalIndex, stories: readonly IndexedStory[], tests: readonly TestIdea[]) {
  const rules = agentRules(index, stories);
  if (rules.length < 3) return null;
  const scope = FACETS.filter((key) => filters[key].length)
    .map((key) => key + '=' + [...filters[key]].sort().join(','));
  scope.push(filters.tier === 'all' ? 'all tiers' : 'T1/T2');
  return [
    '# FDE Stories · ' + scope.join(' · ') + ' · ' + stories.length + ' matching stories', '',
    ...rules.map((r) => `- ${line(r.rule)} (implemented in ${r.count} of ${r.total} matching deployments; example: ${storyUrl(r.example)})`),
    '', '## Checks to write', '',
    ...tests.slice(0, 5).map((t) => `- ${line(t.text)} [T${t.tier} source](${storyUrl(t.storyId)})`),
    '',
  ].join('\n');
}

/** The preview, clipboard and Blob share one string. CRLF also survives a Windows clipboard round trip. */
export function exportPlan(filters: EvalFilters, index: EvalIndex, stories: readonly IndexedStory[], pack: readonly TestIdea[]) {
  if (!pack.length) return '';
  if (filters.format === 'csv') return csv(pack);
  const text = filters.format === 'agents' ? agents(filters, index, stories, pack)
    : filters.format === 'pytest' ? pytest(pack) : checklist(pack);
  return text?.replace(/\r?\n/g, '\r\n') ?? null;
}
