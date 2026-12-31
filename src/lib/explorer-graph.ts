// Build-time only. Never send graph prose to the explorer.
import { readFileSync } from 'node:fs';
import ontology from '../../content/graph_ontology.json';
import { LEVELS, SEVERITIES, SIGNALS, analysis, emptyState, facetCounts, type CausalFacet, type ExplorerStory,
  type FacetOption, type Level, type Severity, type StoryGraph } from './filter';
import { collapse } from './explorer-engine';
import { tagLabel } from './labels';
import type { Vocabulary } from './explorer-payload';

interface GraphRecord {
  id: string; deployment_cluster: string; severity: Severity; earliest_detection_phase: string;
  root_causes: { id: string; provenance: 'reported' | 'inferred' }[];
  solution_patterns: { id: string; fix_status: 'implemented' | 'suggested' }[];
  eval_tests: string[]; custom_glue_built: string[];
}
interface GraphFile { stories: GraphRecord[]; skipped_stories: { id: string }[] }

export const vocabulary: Vocabulary = {
  causes: ontology.root_causes.map(c => c.id),
  fixes: ontology.solution_patterns.map(f => ({ id: f.id, level: f.level as Level })),
};
const levels = new Map(vocabulary.fixes.map(f => [f.id, f.level]));
let graph: Map<string, StoryGraph> | undefined;

function readGraph() {
  const file: GraphFile = JSON.parse(readFileSync('public/api/graph.json', 'utf8'));
  const map = new Map<string, StoryGraph>();
  for (const s of file.skipped_stories) map.set(s.id, { status: 'skipped' });
  for (const s of file.stories) {
    if (map.has(s.id) || !SEVERITIES.includes(s.severity)) throw new Error(`Invalid graph entry: ${s.id}`);
    map.set(s.id, {
      status: 'extracted', cluster: s.deployment_cluster, severity: s.severity, detect: s.earliest_detection_phase,
      causes: s.root_causes.map(c => ({ id: c.id, reported: c.provenance === 'reported' })),
      fixes: s.solution_patterns.map(f => {
        const level = levels.get(f.id);
        if (!level || !LEVELS.includes(level)) throw new Error(`Invalid fix level: ${f.id}`);
        return { id: f.id, level, implemented: f.fix_status === 'implemented' };
      }),
      evals: s.eval_tests.length, glue: s.custom_glue_built.length,
    });
  }
  return map;
}

export function withAnalysis(story: ExplorerStory): ExplorerStory {
  graph ??= readGraph();
  return { ...story, g: graph.get(story.id) ?? { status: 'unextracted' } };
}

export interface CausalOptions {
  options: Record<CausalFacet, FacetOption[]>;
  repeats: number;
}

/** Server rows and the interactive list start from the same order and grouping. */
export function prepareExplorer(stories: ExplorerStory[]) {
  const all = stories.map(withAnalysis);
  const sizes = new Map<string, number>();
  for (const story of all) {
    const cluster = analysis(story)?.cluster;
    if (cluster) sizes.set(cluster, (sizes.get(cluster) ?? 0) + 1);
  }
  const { rows, repeats } = collapse(all, sizes, true, 24);
  const counts = facetCounts(all, emptyState());
  const named = (key: CausalFacet, slug: string, label: string) => ({ slug, label, count: counts[key][slug] ?? 0 });
  const ranked = (key: 'cause' | 'fix', entries: { id: string; label: string }[]) =>
    entries.map(({ id, label }) => named(key, id, label)).sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'en'));
  const signals = { lead: 'Lead cause only', fixed: 'Shipped fix', reported: 'Reported cause', glue: 'Custom glue' };
  const levels = { deterministic: 'Deterministic', architecture: 'Architecture', 'bounded-ai': 'Bounded AI', process: 'Process' };
  const options: CausalOptions['options'] = {
    cause: ranked('cause', ontology.root_causes),
    fix: ranked('fix', ontology.solution_patterns),
    signal: SIGNALS.map(k => named('signal', k, signals[k])),
    level: LEVELS.map(k => named('level', k, levels[k])),
    detect: ontology.detection_phases.map(k => named('detect', k, tagLabel('phase', k))),
    severity: [...SEVERITIES.map(k => named('severity', k, k[0]!.toUpperCase() + k.slice(1))),
      named('severity', 'none', 'Not analyzed')],
  };
  return { initial: rows, causal: { options, repeats } };
}
