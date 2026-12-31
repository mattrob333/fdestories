import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import {
  agentRules, agents, checklist, csv, defaultFilters, exportPlan, indexEvals, matchEvals,
  parseFilters, pytest, serializeFilters, starterPack, type TestIdea,
} from '../src/lib/eval-compiler';
import { buildEvalData } from '../src/lib/eval-data';
import { requireGraphData } from '../src/lib/graph';
import { resolveStack } from '../src/lib/stack-resolver';

const graph = requireGraphData();
const api = JSON.parse(readFileSync('public/api/index.json', 'utf8'));
const tags = api.stories.map((s: { id: string; problem_types: string[] }) => ({ id: s.id, data: s }));
const data = buildEvalData(graph, tags);
assert.deepEqual(data.counts, { stories: graph.counts.stories_extracted, tests: graph.counts.eval_tests_total });
assert.deepEqual(data.dict, [...new Set(data.dict)].sort());
const reversed = buildEvalData({
  ...graph, stories: [...graph.stories].reverse(),
  ontology: {
    root_causes: [...graph.ontology.root_causes].reverse(),
    solution_patterns: [...graph.ontology.solution_patterns].reverse(),
  },
}, [...tags].reverse());
assert.equal(JSON.stringify(reversed), JSON.stringify(data));
const idx = indexEvals(data);
assert.throws(() => indexEvals({ ...data, stories: [] }), /Incomplete/);
assert.throws(() => indexEvals({ ...data, causes: {} }), /Invalid/);
assert.throws(() => indexEvals({ ...data, fixes: [] }), /Invalid/);
const missingRules = { ...data, fixes: data.fixes.map((f) => ({ ...f, rule: '' })) };
assert.throws(() => indexEvals(missingRules), /Invalid test index rule/);
const duplicate = structuredClone(data);
duplicate.stories[1][0] = duplicate.stories[0][0];
assert.throws(() => indexEvals(duplicate), /Invalid test index record/);
const manifest = '{"dependencies":{"@anthropic-ai/sdk":"^1","@modelcontextprotocol/sdk":"^2"}}';
const { software } = resolveStack(manifest, idx.known);
assert.deepEqual(software, ['anthropic-claude', 'mcp']);
const state = { ...defaultFilters(), software };
const result = matchEvals(idx, state);
const pack = starterPack(result.tests);
assert.equal(pack.length, 12);
assert.equal(new Set(pack.map((t) => t.storyId)).size, 12);
assert.ok(pack.every((t) => pack.filter((u) => t.causes[0] === u.causes[0]).length <= 3));
assert.deepEqual(matchEvals({ ...idx, stories: [...idx.stories].reverse() }, state), result);
assert.ok(result.stories.every((s) => s.tier <= 2 && s.software.some((id) => software.includes(id))));
assert.ok(result.stories[0].software.filter((id) => software.includes(id)).length === 2);
assert.deepEqual(starterPack(result.tests.slice(0, 3)), result.tests.slice(0, 3));
assert.equal(starterPack(result.tests.map((t) => ({ ...t, primaryCause: 'same', causes: ['same'] }))).length, 12);
assert.deepEqual(starterPack([]), []);
assert.equal((checklist(pack).match(/^- \[ \]/gm) ?? []).length, 12);
for (const t of pack) {
  assert.ok(checklist(pack).includes(`[T${t.tier} source](https://fdestories.com/stories/${t.storyId})`));
  assert.ok(checklist(pack).includes('## ' + t.causes[0]));
}

const filters = parseFilters('?software=mcp,unknown,anthropic-claude,mcp&tier=all&format=pytest&industry=healthcare&problem=fake&cause=missing-offline-evals&sel=secret', idx.known);
assert.deepEqual(filters, { ...state, industry: ['healthcare'], tier: 'all', format: 'pytest', cause: ['missing-offline-evals'] });
assert.deepEqual(parseFilters(serializeFilters(filters), idx.known), filters);
assert.ok(!serializeFilters(filters).includes('secret'));
assert.deepEqual(parseFilters('?format=yaml&tier=5&problem=nope', idx.known), defaultFilters());
assert.equal(serializeFilters(defaultFilters()), '');
const mcp = matchEvals(idx, { ...defaultFilters(), software: ['mcp'], tier: 'all' });
const raw = graph.stories.filter((s) => s.platforms.includes('mcp'));
assert.equal(mcp.stories.length, raw.length);
assert.equal(mcp.tests.length, raw.flatMap((s) => s.eval_tests).length);
const combined = matchEvals(idx, filters);
assert.ok(combined.stories.every((s) => s.industry.includes('healthcare') && s.cause.includes('missing-offline-evals')));
const ordered = matchEvals({ ...idx, stories: [
  { ...idx.stories[0], id: 'z', software, tier: 1, severity: 'high', tests: ['1', '2'] },
  { ...idx.stories[0], id: 'a', software, tier: 2, severity: 'critical', tests: ['3'] },
  { ...idx.stories[0], id: 'x', software, tier: 1, severity: 'high', tests: ['4'] },
  { ...idx.stories[0], id: 'y', software: ['mcp'], tier: 1, severity: 'critical', tests: ['5'] },
  { ...idx.stories[0], id: 'b', software, tier: 1, severity: 'critical', tests: ['6'] },
] }, state);
assert.deepEqual(ordered.tests.map((t) => t.id), ['b#1', 'a#1', 'x#1', 'z#1', 'z#2', 'y#1']);

const file = agents(state, idx, result.stories, pack)!;
assert.ok(file.split('\n').length <= 60 && file.includes('anthropic-claude,mcp'));
assert.ok(file.includes(result.stories.length + ' matching stories'));
assert.equal((file.match(/\[T\d source\]/g) ?? []).length, 5);
const rules = agentRules(idx, result.stories);
assert.equal(rules.length, 8);
const ids = new Set(result.stories.map((s) => s.id));
for (const rule of rules) {
  const implemented = graph.stories.filter((s) => ids.has(s.id) &&
    s.solution_patterns.some((f) => f.id === rule.id && f.fix_status === 'implemented'));
  assert.equal(rule.count, new Set(implemented.map((s) => s.deployment_cluster)).size);
  assert.equal(rule.total, new Set(result.stories.map((s) => s.cluster)).size);
  assert.ok(implemented.some((s) => s.id === rule.example));
  assert.ok(file.includes(rule.rule + ' (implemented in ' + rule.count + ' of ' + rule.total + ' matching deployments; example: '));
}
for (const f of idx.fixes.filter((f) => f.level === 'process')) assert.ok(!file.includes(f.rule));
const [fix] = idx.fixes.filter((f) => f.level !== 'process');
const one = { ...idx.stories[0], implemented: [fix.id] };
assert.deepEqual(agentRules(idx, [one, { ...one, id: 'repeat' }]), []);
assert.equal(agents(state, idx, [one], pack), null);
const suggestedOnly = graph.stories.find((s) => s.solution_patterns.every((f) => f.fix_status === 'suggested'))!;
assert.deepEqual(idx.stories.find((s) => s.id === suggestedOnly.id)?.implemented, []);

// Exercise both encodings with hostile punctuation, formula prefixes and normalized ID collisions.
const tricky: TestIdea[] = ['=', '+', '-', '@'].map((prefix, n) => ({
  ...pack[n], id: ['a-b#1', 'a_b#1', 'a.b#1', '123#2'][n],
  text: prefix + 'quote, """ and a newline\nUnicode ✓ \\ test', title: prefix + 'team',
}));
const all = [...matchEvals(idx, { ...defaultFilters(), tier: 'all' }).tests, ...tricky];
const source = exportPlan({ ...state, format: 'pytest' }, idx, result.stories, all)!;
assert.equal(source.replaceAll('\r\n', '\n'), pytest(all));
assert.equal(exportPlan({ ...state, format: 'agents' }, idx, [one], pack), null);
assert.equal(exportPlan(state, idx, result.stories, []), '');
const names = [...source.matchAll(/^def (\w+)\(\):/gm)].map((m) => m[1]);
assert.equal(names.length, all.length);
assert.equal(new Set(names).size, names.length);
assert.equal((source.match(/pytest\.skip\("Add inputs and assertions"\)/g) ?? []).length, all.length);
const root = resolve('.astro');
mkdirSync(root, { recursive: true });
const temp = mkdtempSync(join(root, 'test-eval-'));
try {
  const py = join(temp, 'test_fde_field_cases.py');
  writeFileSync(py, source);
  execFileSync('python', ['-m', 'py_compile', py]);
  const parsed = execFileSync('python', ['-X', 'utf8', '-c',
    'import csv,io,json,sys; print(json.dumps(list(csv.reader(io.StringIO(sys.stdin.buffer.read().decode("utf8"), newline=""), strict=True))))',
  ], { input: csv(tricky), encoding: 'utf8' });
  const [header, ...rows] = JSON.parse(parsed);
  assert.equal(header.join(','), 'case_id,test,root_causes,severity,evidence_tier,story_title,story_url');
  assert.equal(rows.length, tricky.length);
  tricky.forEach((t, i) => {
    assert.equal(rows[i].length, 7);
    assert.equal(rows[i][1], "'" + t.text);
    assert.equal(rows[i][5], "'" + t.title);
    assert.equal(rows[i][6], 'https://fdestories.com/stories/' + t.storyId);
  });
} finally {
  rmSync(temp, { recursive: true });
}
console.log('test_eval_compiler: all assertions passed');
