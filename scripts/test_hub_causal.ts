import assert from 'node:assert/strict';
import { requireGraphData, type GraphStoryNode } from '../src/lib/graph';
import { hubCausal } from '../src/lib/hub-causal';

const graph = requireGraphData();
const mcp = graph.stories.filter((s) => s.platforms.includes('mcp'));
const ids = mcp.map((s) => s.id);
const summary = hubCausal(graph, ids)!;
assert.equal(summary.deployments, new Set(mcp.map((s) => s.deployment_cluster)).size);
const count = (select: (s: GraphStoryNode) => boolean) =>
  new Set(mcp.filter(select).map((s) => s.deployment_cluster)).size;
const sort = (a: { count: number; id: string }, b: typeof a) =>
  b.count - a.count || a.id.localeCompare(b.id, 'en');
const causes = graph.ontology.root_causes.map(({ id, label }) => ({
  id, label, count: count((s) => s.root_causes.some((c) => c.id === id && c.provenance === 'reported')),
})).filter((c) => c.count >= 3).sort(sort).slice(0, 3);
const fixes = graph.ontology.solution_patterns.map(({ id, label, related_template_slug }) => ({
  id, label, template: related_template_slug,
  count: count((s) => s.solution_patterns.some((f) => f.id === id && f.fix_status === 'implemented')),
})).filter((c) => c.count >= 3).sort(sort).slice(0, 3);
assert.deepEqual(summary.causes, causes);
assert.deepEqual(summary.fixes, fixes);
assert.equal(new Set(summary.tests.map((s) => s.id)).size, 3);
assert.ok(summary.tests.every((s) => s.tier <= 2));
assert.deepEqual(hubCausal({ ...graph, stories: [...graph.stories].reverse() }, [...ids].reverse()), summary);
assert.equal(hubCausal(graph, [...ids.slice(0, 7), 'missing', ids[0]]), null);

// Eight stories, seven deployments. Inferences and suggestions must never cross the threshold.
const [c1, c2, c3] = graph.ontology.root_causes;
const [f1, f2] = graph.ontology.solution_patterns;
const stories: GraphStoryNode[] = Array.from({ length: 8 }, (_, i) => ({
  ...graph.stories[i], id: 'story-' + i, deployment_cluster: 'deployment-' + Math.max(1, i),
  severity: i < 4 ? 'critical' : 'high', tier: ['T5', 'T2', 'T1', 'T1'][i] ?? 'T2',
  root_causes: [
    { id: c1.id, provenance: i < 3 ? 'reported' : 'inferred', note: '' },
    { id: c2.id, provenance: i < 4 ? 'reported' : 'inferred', note: '' },
    { id: c3.id, provenance: i >= 5 ? 'reported' : 'inferred', note: '' },
  ],
  solution_patterns: [
    { id: f1.id, fix_status: i < 3 ? 'implemented' : 'suggested', note: '' },
    { id: f2.id, fix_status: i < 4 ? 'implemented' : 'suggested', note: '' },
  ],
}));
const members = stories.map((s) => s.id);
const sample = hubCausal({ ...graph, stories }, members)!;
assert.equal(sample.deployments, 7);
assert.deepEqual(sample.causes.map((c) => c.id), [c2.id, c3.id].sort());
assert.deepEqual(sample.causes.map((c) => c.count), [3, 3]);
assert.deepEqual(sample.fixes.map((fix) => [fix.id, fix.count]), [[f2.id, 3]]);
assert.deepEqual(sample.tests.map((s) => s.id), ['story-2', 'story-3', 'story-1']);
const sparse = hubCausal({ ...graph, stories: stories.map((s) => ({
  ...s, root_causes: [], solution_patterns: [], tier: 'T5',
})) }, members)!;
assert.deepEqual(sparse, { deployments: 7, causes: [], fixes: [], tests: [] });
console.log('test_hub_causal: all assertions passed (MCP: ' + ids.length + ' stories, ' + summary.deployments + ' deployments)');
