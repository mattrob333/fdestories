import type { TierNumber } from '../data/tiers';
import type { GraphData, GraphStoryNode } from './graph';

export type Severity = GraphStoryNode['severity'];

// Every number in the five slug arrays indexes dict, including causes and fixes.
// Preserve source order for causes (first = primary), platforms and test IDs.
export type EvalRow = [
  id: string, title: string, org: string, tier: TierNumber, severity: Severity, cluster: string,
  software: number[], industries: number[], problems: number[], causes: number[],
  implementedFixes: number[], tests: string[],
];

export interface EvalData {
  v: 1;
  counts: { stories: number; tests: number };
  dict: string[];
  causes: Record<string, string>;
  fixes: { id: string; label: string; level: string; rule: string; template?: string }[];
  stories: EvalRow[];
}

type TaggedStory = { id: string; data: { problem_types: string[] } };

export const byId = (a: { id: string }, b: { id: string }) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0;

export function buildEvalData(graph: GraphData, stories: readonly TaggedStory[]): EvalData {
  const problems = new Map(stories.map((s) => [s.id, s.data.problem_types]));
  const causes = Object.fromEntries(
    [...graph.ontology.root_causes].sort(byId).map(({ id, label }) => [id, label]),
  );
  const fixes = [...graph.ontology.solution_patterns].sort(byId).map((fix) => ({
    id: fix.id, label: fix.label, level: fix.level, rule: fix.description, template: fix.related_template_slug,
  }));
  const rows = [...graph.stories].sort(byId).map((story) => {
    const tags = problems.get(story.id);
    if (!tags) throw new Error(`Graph story missing from collection: ${story.id}`);
    if (!/^T[1-5]$/.test(story.tier)) throw new Error(`Invalid graph tier: ${story.id}`);
    return {
      story,
      software: [...new Set([...story.platforms, ...story.software_types])],
      tags,
      causes: story.root_causes.map((c) => c.id),
      fixes: story.solution_patterns.filter((s) => s.fix_status === 'implemented').map((s) => s.id),
    };
  });
  const dict = [...new Set(rows.flatMap((r) => [
    ...r.software, ...r.story.industries, ...r.tags, ...r.causes, ...r.fixes,
  ]))].sort();
  const index = new Map(dict.map((slug, i) => [slug, i]));
  const encode = (slugs: string[]) => slugs.map((s) => index.get(s)!);
  return {
    v: 1,
    counts: { stories: rows.length, tests: rows.reduce((n, r) => n + r.story.eval_tests.length, 0) },
    dict, causes, fixes,
    stories: rows.map(({ story: s, software, tags, causes, fixes }) => [
      s.id, s.title, s.org, Number(s.tier.slice(1)) as TierNumber, s.severity, s.deployment_cluster,
      encode(software), encode(s.industries), encode(tags), encode(causes), encode(fixes), s.eval_tests,
    ]),
  };
}
