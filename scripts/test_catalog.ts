import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildCatalog, CATALOG_ROOT, SHARD_LIMIT } from '../src/lib/catalog';
import { requireGraphData } from '../src/lib/graph';

const graph = requireGraphData();
const api = JSON.parse(readFileSync('public/api/index.json', 'utf8'));
const real = api.stories.map((data: { id: string }) => ({ id: data.id, data }));
type Entry = Parameters<typeof buildCatalog>[0][number];

function check(stories: Entry[]) {
  const { manifest, shards } = buildCatalog(stories, graph);
  assert.equal(manifest.total, stories.length);
  assert.ok(Buffer.byteLength(JSON.stringify(manifest)) < 24 * 1024);
  assert.equal(manifest.shards.length, shards.size);
  const all: string[] = [];
  const counts = new Map(graph.stories.map((s) => [s.id, s.eval_tests.length]));
  const src = new Map(stories.map((s) => [s.id, s.data]));
  for (const { url, problem, label, count } of manifest.shards) {
    assert.ok(url.startsWith(CATALOG_ROOT) && url.endsWith('.json'));
    assert.ok(label);
    const shard = shards.get(url.slice(CATALOG_ROOT.length, -5))!;
    assert.equal(shard.v, 1);
    assert.equal(shard.problem, problem);
    assert.equal(shard.stories.length, count);
    assert.ok(count > 0 && count <= SHARD_LIMIT);
    const ids = shard.stories.map((s) => s.id);
    assert.deepEqual(ids, [...ids].sort());
    for (const row of shard.stories) {
      const s = src.get(row.id)!;
      assert.equal(s.problem_types[0], problem);
      assert.equal(row.tests, counts.get(row.id) ?? 0);
      assert.deepEqual(row.problems, s.problem_types);
      assert.deepEqual(row.software, [...new Set([...s.platforms_used, ...s.software_types])]);
      assert.equal(row.html_url, 'https://fdestories.com/stories/' + row.id);
      assert.equal(row.markdown_url, row.html_url + '.md');
      assert.equal(row.source_url, s.url);
      assert.equal(row.tier, s.evidence_tier);
      all.push(row.id);
    }
  }
  assert.equal(new Set(all).size, all.length);
  assert.deepEqual(all.sort(), stories.map((s) => s.id).sort());
  const other = buildCatalog([...stories].reverse(), { stories: [...graph.stories].reverse() });
  assert.equal(JSON.stringify(other.manifest), JSON.stringify(manifest));
  assert.equal(JSON.stringify([...other.shards]), JSON.stringify([...shards]));
  return shards;
}

const synthetic = Array.from({ length: 1200 }, (_, i) => ({
  id: 'synthetic-' + i, data: {
    ...real[0].data, title: 'Unicode 🧪 ' + i, problem_types: [i < 601 ? 'latency-cost' : 'legacy-integration', 'data-quality-silos'],
  },
}));
const shards = check(synthetic);
assert.equal(shards.get('latency-cost-7')!.stories.length, 1);
assert.equal(shards.get('legacy-integration-6')!.stories.length, 99);
assert.throws(() => buildCatalog([real[0], real[0]], graph), /Duplicate/);
assert.throws(() => buildCatalog([{ ...real[0], data: { ...real[0].data, problem_types: [] } }], graph), /Missing/);
const actual = check(real);
console.log('test_catalog: all assertions passed (1,200 synthetic + ' + real.length + ' archive stories, ' + actual.size + ' archive shards)');
