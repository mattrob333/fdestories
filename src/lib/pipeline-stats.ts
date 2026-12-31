import { readFileSync } from 'node:fs';
import { join } from 'node:path';

interface RawPipelineStats {
  sources_screened?: number;
  sources_total_batch?: number;
  sources_in_queue?: number;
  sources_rejected?: number;
  last_synced_at?: string;
}

export interface PipelineStats {
  published: number;
  screened: number;
  inQueue: number;
  filteredOut: number;
  rejectPct: number;
  lastSyncedAt: string;
  fallbackDate: string;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatUtcShort(iso: string): string {
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return 'recently';
  return `${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}`;
}

export function getPipelineStats(publishedCount: number): PipelineStats {
  let raw: RawPipelineStats = {};
  try {
    const file = join(process.cwd(), 'content', 'pipeline_stats.json');
    const parsed = JSON.parse(readFileSync(file, 'utf8')) as unknown;
    if (parsed && typeof parsed === 'object') raw = parsed as RawPipelineStats;
  } catch {
    raw = {};
  }

  const published = Math.max(0, Math.floor(publishedCount));
  const rawScreened = typeof raw.sources_screened === 'number' && Number.isFinite(raw.sources_screened)
    ? Math.floor(raw.sources_screened)
    : 0;
  const screened = Math.max(rawScreened, published);
  const inQueue = typeof raw.sources_in_queue === 'number' && Number.isFinite(raw.sources_in_queue)
    ? Math.max(0, Math.floor(raw.sources_in_queue))
    : 0;
  const rawRejected = typeof raw.sources_rejected === 'number' && Number.isFinite(raw.sources_rejected)
    ? Math.max(0, Math.floor(raw.sources_rejected))
    : null;
  const filteredOut = rawRejected !== null
    ? Math.min(screened, rawRejected)
    : Math.max(0, screened - published);
  const rejectPct = screened > 0 ? Math.round((filteredOut / screened) * 100) : 0;
  const candidateDate = typeof raw.last_synced_at === 'string' && !Number.isNaN(new Date(raw.last_synced_at).getTime())
    ? raw.last_synced_at
    : new Date().toISOString();

  return {
    published,
    screened,
    inQueue,
    filteredOut,
    rejectPct,
    lastSyncedAt: candidateDate,
    fallbackDate: formatUtcShort(candidateDate),
  };
}
