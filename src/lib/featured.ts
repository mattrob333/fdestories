import { tierText } from '../data/tiers';
import type { Story } from './stories';

export const DAY_MS = 86_400_000;

export interface FeaturedPoolItem {
  id: string;
  href: string;
  title: string;
  summary: string;
  org: string;
  tierText: string;
  tierTone: 'tier-strong' | 'tier-mid' | 'tier-muted';
}

/** Integer day index in UTC (flips at 00:00 UTC daily). */
export function utcDayIndex(nowMs: number = Date.now()): number {
  return Math.floor(nowMs / DAY_MS);
}

/** Deterministic FNV-1a 32-bit hash so daily picks interleave across topics/dates. */
export function hashId(id: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i += 1) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Build a stable rotating pool of full-length T1/T2 stories (causal-mapped preferred). */
export function buildFeaturedPool(
  stories: Story[],
  maxSize = 60,
  isCausal?: (id: string) => boolean,
): Story[] {
  const hasCopy = (s: Story) => Boolean(s.data.summary.trim() && s.data.organization.trim());
  const strongFull = stories.filter((s) => s.depth === 'full' && (s.tier === 1 || s.tier === 2) && hasCopy(s));
  const causalStrong = isCausal ? strongFull.filter((s) => isCausal(s.id)) : strongFull;

  let candidates: Story[];
  if (causalStrong.length >= 10) {
    candidates = causalStrong;
  } else if (strongFull.length >= 10) {
    candidates = strongFull;
  } else {
    const anyFull = stories.filter((s) => s.depth === 'full' && hasCopy(s));
    candidates = anyFull.length > 0 ? anyFull : stories.filter(hasCopy);
  }

  return [...candidates]
    .sort((a, b) => hashId(a.id) - hashId(b.id) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .slice(0, maxSize);
}

/** Pick today's deterministic featured item from a pool using UTC day index. */
export function pickDailyFeatured<T>(pool: readonly T[], nowMs: number = Date.now()): T | undefined {
  if (pool.length === 0) return undefined;
  const idx = ((utcDayIndex(nowMs) % pool.length) + pool.length) % pool.length;
  return pool[idx];
}

export function toFeaturedPoolItem(s: Story): FeaturedPoolItem {
  const tierTone: FeaturedPoolItem['tierTone'] =
    s.tier === 1 || s.tier === 2 ? 'tier-strong' : s.tier === 3 || s.tier === 4 ? 'tier-mid' : 'tier-muted';
  return {
    id: s.id,
    href: s.href,
    title: s.data.title,
    summary: s.data.summary,
    org: s.data.organization,
    tierText: tierText(s.tier),
    tierTone,
  };
}
