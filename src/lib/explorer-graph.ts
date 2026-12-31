// Build-time only. Never send graph prose to the explorer.
import { readFileSync } from 'node:fs';
import ontology from '../../content/graph_ontology.json';
import { LEVELS, SEVERITIES, type ExplorerStory, type Level, type Severity, type StoryGraph } from './filter';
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
