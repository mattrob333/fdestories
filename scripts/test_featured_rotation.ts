import assert from 'node:assert/strict';
import {
  DAY_MS,
  buildFeaturedPool,
  hashId,
  pickDailyFeatured,
  toFeaturedPoolItem,
  utcDayIndex,
} from '../src/lib/featured';
import type { Story } from '../src/lib/stories';

function makeStory(id: string, tier: Story['tier'], depth: Story['depth'], org = 'Acme', summary = 'Real incident.'): Story {
  return {
    id,
    entry: {} as Story['entry'],
    data: {
      title: `Title ${id}`,
      organization: org,
      summary,
      author: 'Author',
      date: '2026-10-01',
      url: `https://example.org/${id}`,
      source_type: 'engineering-blog',
      industries: ['horizontal-enterprise'],
      problem_types: ['evaluation-measurement'],
      software_types: ['agentic-workflow'],
      platforms_used: ['openai'],
      engagement_phases: ['evaluation-hardening'],
      key_takeaways: ['Check outputs'],
      evidence_tier: tier ? `T${tier}` : undefined,
      evidence_note: 'Note',
      usage_rights_status: 'unknown',
      training_eligible: false,
    } as Story['data'],
    body: 'body',
    tier,
    date: '2026-10-01',
    href: `/stories/${id}`,
    mdHref: `/stories/${id}.md`,
    wordCount: depth === 'full' ? 500 : 120,
    depth,
  };
}

// 1. utcDayIndex flips strictly at 00:00 UTC.
const base = Date.UTC(2026, 11, 30, 0, 0, 0);
assert.equal(utcDayIndex(base), utcDayIndex(base + DAY_MS - 1));
assert.equal(utcDayIndex(base + DAY_MS), utcDayIndex(base) + 1);

// 2. hashId is deterministic.
assert.equal(hashId('epic-sepsis-model-falls-validation'), hashId('epic-sepsis-model-falls-validation'));

// 3. Primary selection prefers full-length T1/T2 causal-mapped stories.
const stories: Story[] = [
  ...Array.from({ length: 14 }, (_, i) => makeStory(`causal-t${(i % 2) + 1}-${i}`, ((i % 2) + 1) as 1 | 2, 'full')),
  makeStory('short-t1', 1, 'brief'),
  makeStory('full-t3', 3, 'full'),
  makeStory('non-causal-t2', 2, 'full'),
  makeStory('empty-org', 1, 'full', '   ', 'Valid summary'),
];
const isCausal = (id: string) => id.startsWith('causal-');
const pool = buildFeaturedPool(stories, 60, isCausal);
assert.equal(pool.length, 14);
assert.ok(pool.every((s) => s.id.startsWith('causal-')));

// 4. Ordering is independent of input order.
const reversedPool = buildFeaturedPool([...stories].reverse(), 60, isCausal);
assert.deepEqual(pool.map((s) => s.id), reversedPool.map((s) => s.id));

// 5. Consecutive days pick distinct stories and wrap cleanly after pool.length days.
const picks = Array.from({ length: pool.length }, (_, d) => pickDailyFeatured(pool, base + d * DAY_MS)?.id);
assert.equal(new Set(picks).size, pool.length);
assert.equal(pickDailyFeatured(pool, base + pool.length * DAY_MS)?.id, picks[0]);

// 6. Pool fallback relaxes causal requirement if fewer than 10 causal T1/T2 stories exist.
const smallCausalPool = buildFeaturedPool(stories, 60, (id) => id === 'causal-t1-0');
assert.equal(smallCausalPool.length, 15); // 14 causal + non-causal-t2

// 7. Respects maxSize and formats pool items properly.
const capped = buildFeaturedPool(stories, 5, isCausal);
assert.equal(capped.length, 5);
const item = toFeaturedPoolItem(capped[0]!);
assert.equal(item.tierTone, 'tier-strong');
assert.match(item.tierText, /^T[12] /);
assert.equal(item.href, `/stories/${capped[0]!.id}`);

console.log('test_featured_rotation: all assertions passed');
