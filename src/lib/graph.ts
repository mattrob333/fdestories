import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface GraphRootCauseDef {
  id: string;
  label: string;
  category: string;
  description: string;
  story_count: number;
  deployment_count: number;
  strong_t1_t2_count: number;
  reported_count: number;
  inferred_count: number;
  industries: string[];
  platforms: string[];
  top_solutions: string[];
  top_detection_phase: string;
  sample_eval_tests: string[];
  story_ids: string[];
}

export interface GraphSolutionDef {
  id: string;
  label: string;
  level: 'process' | 'deterministic' | 'bounded-ai' | 'architecture';
  description: string;
  related_template_slug?: string;
  story_count: number;
  deployment_count: number;
  strong_t1_t2_count: number;
  implemented_count: number;
  suggested_count: number;
  industries: string[];
  platforms: string[];
  top_causes: string[];
  sample_eval_tests: string[];
  story_ids: string[];
}

export interface GraphStoryCause {
  id: string;
  provenance: 'reported' | 'inferred';
  note: string;
}

export interface GraphStorySolution {
  id: string;
  fix_status: 'implemented' | 'suggested';
  note: string;
}

export interface GraphStoryNode {
  id: string;
  title: string;
  org: string;
  tier: string;
  date: string;
  deployment_cluster: string;
  workflow: string;
  failure_mode: string;
  industries: string[];
  platforms: string[];
  software_types: string[];
  root_causes: GraphStoryCause[];
  solution_patterns: GraphStorySolution[];
  eval_tests: string[];
  constraints: string[];
  custom_glue_built: string[];
  earliest_detection_phase: string;
  severity: 'critical' | 'high' | 'medium';
  extraction_confidence: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  story_count: number;
  deployment_count: number;
  implemented_count?: number;
  story_ids: string[];
}

export interface GraphData {
  version: string;
  ontology_version: string;
  site_url: string;
  generated_at: string;
  counts: {
    stories_total: number;
    stories_extracted: number;
    stories_skipped?: number;
    independent_deployments: number;
    root_causes: number;
    solution_patterns: number;
    edges: number;
    reported_cause_links: number;
    implemented_solution_links: number;
    eval_tests_total: number;
  };
  ontology: {
    root_causes: GraphRootCauseDef[];
    solution_patterns: GraphSolutionDef[];
  };
  edges: {
    cause_to_solution: GraphEdge[];
    platform_to_cause: GraphEdge[];
    industry_to_cause: GraphEdge[];
  };
  cross_industry_clusters: {
    root_cause_id: string;
    label: string;
    deployment_count: number;
    story_count: number;
    industry_count: number;
    industries: string[];
    top_solutions: string[];
  }[];
  stories: GraphStoryNode[];
}

let cache: GraphData | null = null;
interface OntologyLabels {
  rc: Map<string, string>;
  sp: Map<string, string>;
  templates: Map<string, string>;
}
let ontologyLabelCache: OntologyLabels | null = null;

export function getGraphData(): GraphData | null {
  if (cache) return cache;
  const path = join(process.cwd(), 'public/api/graph.json');
  if (!existsSync(path)) return null;
  try {
    cache = JSON.parse(readFileSync(path, 'utf8')) as GraphData;
    return cache;
  } catch {
    return null;
  }
}

export function requireGraphData(): GraphData {
  const graph = getGraphData();
  if (!graph) throw new Error('Missing or invalid public/api/graph.json. Run python scripts/validate_content.py.');
  return graph;
}

export function getOntologyLabels(): OntologyLabels {
  if (ontologyLabelCache) return ontologyLabelCache;
  const path = join(process.cwd(), 'content/graph_ontology.json');
  const rc = new Map<string, string>();
  const sp = new Map<string, string>();
  const templates = new Map<string, string>();
  if (existsSync(path)) {
    const raw = JSON.parse(readFileSync(path, 'utf8')) as {
      root_causes?: { id: string; label: string }[];
      solution_patterns?: { id: string; label: string; related_template_slug?: string }[];
    };
    for (const r of raw.root_causes ?? []) rc.set(r.id, r.label);
    for (const s of raw.solution_patterns ?? []) {
      sp.set(s.id, s.label);
      if (s.related_template_slug) templates.set(s.id, s.related_template_slug);
    }
  }
  ontologyLabelCache = { rc, sp, templates };
  return ontologyLabelCache;
}

export interface StoryGraph extends Pick<GraphStoryNode,
  'workflow' | 'failure_mode' | 'eval_tests' | 'constraints' | 'custom_glue_built' | 'severity' | 'earliest_detection_phase'> {
  root_causes: (GraphStoryCause & { label: string })[];
  solution_patterns: (GraphStorySolution & { label: string; related_template_slug?: string })[];
}

export function getStoryGraph(storyId: string): StoryGraph | null {
  const path = join(process.cwd(), 'content/graph', `${storyId}.json`);
  if (!existsSync(path)) return null;
  try {
    const rec = JSON.parse(readFileSync(path, 'utf8')) as Partial<GraphStoryNode> & { skip?: boolean };
    if (rec.skip) return null;
    const labels = getOntologyLabels();
    return {
      workflow: rec.workflow ?? '',
      failure_mode: rec.failure_mode ?? '',
      eval_tests: rec.eval_tests ?? [],
      constraints: rec.constraints ?? [],
      custom_glue_built: rec.custom_glue_built ?? [],
      root_causes: (rec.root_causes ?? []).map((c) => ({
        id: c.id,
        label: labels.rc.get(c.id) ?? c.id,
        provenance: c.provenance,
        note: c.note,
      })),
      solution_patterns: (rec.solution_patterns ?? []).map((s) => ({
        id: s.id,
        label: labels.sp.get(s.id) ?? s.id,
        related_template_slug: labels.templates.get(s.id),
        fix_status: s.fix_status,
        note: s.note,
      })),
      severity: rec.severity ?? 'high',
      earliest_detection_phase: rec.earliest_detection_phase ?? '',
    };
  } catch {
    return null;
  }
}
