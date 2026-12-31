import assert from 'node:assert/strict';
import { exportView, toCsv, type RightsFile } from '../src/lib/explorer-export';
import { emptyState, type ExplorerStory } from '../src/lib/filter';

const columns = 'id,title,organization,author,date,story_url,source_url,source_type,evidence_tier,industries,'
  + 'problem_types,platforms,software_types,engagement_phases,graph_status,deployment_cluster,severity,'
  + 'earliest_detection_phase,lead_root_cause,root_causes,reported_root_causes,solution_patterns,'
  + 'implemented_solution_patterns,eval_test_count,custom_glue_count,usage_rights_status,training_eligible';
const extra = { body: 'PRIVATE', workflow: 'PRIVATE', notes: 'PRIVATE', key_takeaways: ['PRIVATE'],
  failure_mode: 'PRIVATE', constraints: ['PRIVATE'], eval_tests: ['PRIVATE'], custom_glue: ['PRIVATE'] };
const story: ExplorerStory = {
  ...extra, id: 'a', title: 'One, "two"\nand three', org: 'A, Inc.', author: '@a', date: '2026-06-01',
  source: 'blog', tier: 1, industries: ['software', 'finance'], problems: ['search'],
  software: ['mcp', 'rag'], phases: ['pilot'], summary: 'PRIVATE',
  g: { ...extra, status: 'extracted', cluster: 'deployment-a', severity: 'critical', detect: 'pilot',
    causes: [{ id: 'wrong', reported: false }, { id: 'other', reported: true }],
    fixes: [{ id: 'rule', implemented: true, level: 'deterministic' }, { id: 'tool', implemented: false, level: 'process' }],
    evals: 2, glue: 0 },
};
const rights: RightsFile = { v: 1, rows: {
  a: ['https://example.org/?x=1,2', 'unknown', false], b: ['http://example.org/b', 'licensed', true],
} };
const filters = { ...emptyState(), ...extra, severity: ['critical'], sort: 'severity' as const };
const platforms = new Set(['mcp']);
const view = (s: ExplorerStory[] = [story], file: unknown = rights) => exportView(s, filters, file, platforms);
const json = view();
assert.deepEqual(Object.keys(json), ['view_url', 'filters', 'count', 'rights_notice', 'stories']);
assert.equal(json.view_url, 'https://fdestories.com/?severity=critical&sort=severity#explorer');
assert.deepEqual(json.filters, { ...emptyState(), severity: ['critical'], sort: 'severity' });
assert.equal(json.count, 1);
assert.match(json.rights_notice, /unknown for this story/);
assert.deepEqual(Object.keys(json.stories[0]), columns.split(','));
assert.deepEqual(json.stories[0], {
  id: 'a', title: story.title, organization: story.org, author: '@a', date: story.date,
  story_url: 'https://fdestories.com/stories/a', source_url: rights.rows.a[0], source_type: 'blog', evidence_tier: 'T1',
  industries: ['software', 'finance'], problem_types: ['search'], platforms: ['mcp'], software_types: ['rag'],
  engagement_phases: ['pilot'], graph_status: 'extracted', deployment_cluster: 'deployment-a', severity: 'critical',
  earliest_detection_phase: 'pilot', lead_root_cause: 'wrong', root_causes: ['wrong', 'other'],
  reported_root_causes: ['other'], solution_patterns: ['rule', 'tool'], implemented_solution_patterns: ['rule'],
  eval_test_count: 2, custom_glue_count: 0, usage_rights_status: 'unknown', training_eligible: false,
});
const csv = toCsv(json);
assert.equal(csv, `\uFEFF${columns}\r\na,"One, ""two""\nand three","A, Inc.",'@a,2026-06-01,`
  + 'https://fdestories.com/stories/a,"https://example.org/?x=1,2",blog,T1,software|finance,search,mcp,rag,pilot,'
  + 'extracted,deployment-a,critical,pilot,wrong,wrong|other,other,rule|tool,rule,2,0,unknown,false\r\n');
for (const s of [JSON.stringify(json), csv]) {
  for (const word of ['summary', ...Object.keys(extra), 'PRIVATE']) assert.doesNotMatch(s, new RegExp(`\\b${word}\\b`));
}
for (const prefix of ['=', '+', '-', '@', '\t', '\r', '\n']) {
  for (const spaces of ['', '   ']) {
    const value = spaces + prefix + 'danger';
    const data = view([{ ...story, title: value, author: value, industries: [value] }]);
    const cell = /[\r\n]/.test(prefix) ? `"'${value}"` : `'${value}`;
    assert.equal(toCsv(data).split(cell).length, 4);
    assert.equal(data.stories[0].author, value); // JSON preserves handles.
  }
}
for (const status of ['skipped', 'unextracted'] as const) {
  const out = view([{ ...story, id: 'b', date: '', tier: 0, g: { status } }, story]);
  assert.equal(out.count, 2);
  assert.match(out.rights_notice, /unknown for 1 of these 2 stories\. 1 marked eligible/);
  const first = out.stories[0];
  assert.equal(first.id, 'b');
  assert.equal(first.graph_status, status);
  assert.equal(first.date, null);
  assert.equal(first.evidence_tier, null);
  assert.deepEqual(Object.values(first).slice(15, 25), Array(10).fill(null));
}
for (const bad of [null, [], {}, { ...rights, v: 2 }, { v: 1, rows: [] }, { v: 1, rows: {} },
  ...[['https://example.org', 'unknown', true], ['https://example.org', 'unknown', 'false'],
    [null, 'licensed', true], ['javascript:void(0)', 'licensed', true], ['https://example.org', 'invalid', false],
    [...rights.rows.a, 'PRIVATE'], [], null].map(a => ({ v: 1, rows: { a } }))]) {
  assert.throws(() => view([story], bad));
}
assert.throws(() => view([story, story]));
console.log('Explorer export passed: 27 fields, order, rights, JSON nulls, CSV quoting, formula guards and no prose.');
