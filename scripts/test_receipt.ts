import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fieldKit, kitMarkdown } from '../src/lib/field-kit';
import { getStoryGraph, requireGraphData } from '../src/lib/graph';
import { primaryFix, receipt } from '../src/lib/receipt';
import type { Story } from '../src/lib/stories';
import type { Template } from '../src/lib/templates';

const story = {
  href: '/stories/example', tier: 2,
  data: {
    organization: 'ACME [R&D] *test* | Co.', summary: 'A short summary.', title: 'Title [one] *two* |',
    url: 'https://example.org/a_(1)', platforms_used: ['anthropic-claude'], software_types: ['agentic-workflow'],
  },
} as Story;
const suggested = getStoryGraph('arstechnica-air-canada-chatbot-liability')!;
const scribe = getStoryGraph('enterprise-integrated-ambient-ai-scribe-in-outpatient')!;
assert.equal(getStoryGraph('not-an-extracted-story'), null);
assert.equal(primaryFix(scribe)?.related_template_slug, 'pilot-charter-and-decision-brief');
assert.deepEqual(suggested.custom_glue_built, []);
const mixed = { ...scribe, solution_patterns: [...suggested.solution_patterns, ...scribe.solution_patterns] };
const pr = receipt(story, mixed, 'pr');
assert.ok(pr.startsWith('> **Field precedent (T2, ACME \\[R&D\\] \\*test\\* \\| Co.):** '));
assert.ok(pr.includes('> **Fix the team implemented:** ' + scribe.solution_patterns[0].label));
assert.ok(pr.includes('> **Test to run:** ' + scribe.eval_tests[0]));
assert.ok(pr.endsWith('> [FDE Stories](https://fdestories.com/stories/example) · [Original source](https://example.org/a_%281%29)'));
assert.ok(!pr.includes('Not independently verified.'));
const weak = receipt({ ...story, tier: 5 }, suggested, 'pr');
assert.ok(weak.split('\n')[0].endsWith('Not independently verified.'));
assert.ok(weak.includes('> **Suggested fix (not reported as implemented):** '));
assert.ok(!weak.includes('Fix the team implemented'));
const plain = receipt({ ...story, tier: 3 }, null, 'text');
assert.equal(plain, 'Field precedent (T3, ACME [R&D] *test* | Co.): A short summary. Not independently verified.\nFDE Stories: https://fdestories.com/stories/example\nOriginal source: https://example.org/a_(1)');
const title = receipt({ ...story, data: { ...story.data, summary: '' } }, null, 'pr');
assert.ok(title.includes('Title \\[one\\] \\*two\\* \\|'));
assert.equal(title.split('\n').length, 2);
const long = receipt(story, { ...mixed, failure_mode: 'a'.repeat(400) }, 'text');
assert.ok(long.includes('a'.repeat(239) + '…'));
const empty = receipt(story, { ...mixed, failure_mode: '', solution_patterns: [], eval_tests: [] }, 'text');
assert.ok(empty.includes(story.data.summary) && !empty.includes('Test to run:'));
assert.throws(() => fieldKit(story, scribe, []), /unresolved template/);

const api = JSON.parse(readFileSync('public/api/index.json', 'utf8'));
const templates = api.templates.map((t: { id: string; title: string; prevents: string }) => ({
  slug: t.id, title: t.title, prevents: t.prevents, href: '/templates/' + t.id,
})) as Template[];
const graph = requireGraphData();
const ids = new Set(graph.stories.map((s) => s.id));
let extracted = 0;
for (const data of api.stories) {
  const record = getStoryGraph(data.id);
  const item = { data, id: data.id, href: data.path, tier: Number(data.evidence_tier[1]) } as Story;
  assert.equal(!!record, ids.has(item.id), item.id);
  const implemented = !!record?.solution_patterns.some((f) => f.fix_status === 'implemented');
  for (const format of ['pr', 'text'] as const) {
    const out = receipt(item, record, format);
    assert.doesNotMatch(out, /undefined|\n\n|:\*{0,2}\s*$/m);
    assert.equal(out.includes('Fix the team implemented:'), implemented);
    assert.equal(out.includes('Test to run:'), !!record?.eval_tests[0]);
    assert.equal(out.includes('Not independently verified.'), item.tier! > 2);
  }
  if (!record) continue;
  extracted++;
  const kit = fieldKit(item, record, templates);
  const params = new URL(kit.href, 'https://fdestories.com').searchParams;
  assert.equal(params.get('software'), data.platforms_used[0] ?? data.software_types[0]);
  assert.equal(params.get('tier') === 'all', item.tier! > 2);
  const md = kitMarkdown(kit).join('\n');
  assert.ok(md.includes('### Tests to run') && md.includes(record.eval_tests[0]));
  assert.ok(md.includes(kit.template!.href) && md.includes(kit.template!.prevents));
  assert.equal(md.includes('### What the team had to build'), record.custom_glue_built.length > 0);
}
assert.equal(extracted, graph.counts.stories_extracted);
console.log('test_receipt: all assertions passed (' + api.stories.length + ' stories, ' + extracted + ' field kits)');
