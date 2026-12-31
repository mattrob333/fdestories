import { byEvidenceRisk } from './eval-compiler';
import { byId } from './eval-data';
import type { GraphData } from './graph';

function topThree<T extends { id: string; label: string }>(definitions: T[], counts: Map<string, Set<string>>) {
  return definitions.map((definition) => ({
    id: definition.id, label: definition.label, count: counts.get(definition.id)?.size ?? 0, definition,
  })).filter((item) => item.count >= 3)
    .sort((a, b) => b.count - a.count || byId(a, b)).slice(0, 3);
}

/** Eligibility counts extracted stories. Every displayed frequency counts distinct deployments. */
export function hubCausal(graph: GraphData, storyIds: readonly string[]) {
  const members = new Set(storyIds);
  const stories = graph.stories.filter((s) => members.has(s.id));
  if (stories.length < 8) return null;

  const deployments = new Set<string>();
  const causes = new Map<string, Set<string>>();
  const fixes = new Map<string, Set<string>>();
  function record(counts: Map<string, Set<string>>, id: string, cluster: string) {
    const clusters = counts.get(id) ?? new Set<string>();
    clusters.add(cluster);
    counts.set(id, clusters);
  }

  for (const s of stories) {
    deployments.add(s.deployment_cluster);
    for (const cause of s.root_causes) {
      if (cause.provenance === 'reported') record(causes, cause.id, s.deployment_cluster);
    }
    for (const fix of s.solution_patterns) {
      if (fix.fix_status === 'implemented') record(fixes, fix.id, s.deployment_cluster);
    }
  }
  const tests = stories.flatMap((s) => {
    if ((s.tier !== 'T1' && s.tier !== 'T2') || !s.eval_tests[0]) return [];
    return [{
      id: s.id, tier: s.tier === 'T1' ? 1 as const : 2 as const,
      severity: s.severity, text: s.eval_tests[0], title: s.title, org: s.org,
    }];
  }).sort(byEvidenceRisk).slice(0, 3);

  return {
    deployments: deployments.size,
    causes: topThree(graph.ontology.root_causes, causes).map(({ id, label, count }) => ({ id, label, count })),
    fixes: topThree(graph.ontology.solution_patterns, fixes).map(({ id, label, count, definition }) => {
      if (!definition.related_template_slug) throw new Error(`Missing template for implemented fix ${id}`);
      return { id, label, count, template: definition.related_template_slug };
    }),
    tests,
  };
}
