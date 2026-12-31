import { defaultSort, emptyState, type ExplorerState } from './filter';
import { serialize } from './url-state';

export interface Lens { id: string; label: string; settings: Partial<ExplorerState> }

export const LENSES: Lens[] = [
  { id: 'shipped-fixes', label: 'Shipped fixes', settings: { signal: ['fixed'], sort: 'fixes' } },
  { id: 'critical-incidents', label: 'Critical incidents', settings: { severity: ['critical'], sort: 'severity' } },
  { id: 'best-evidenced-causes', label: 'Best-evidenced causes', settings: { signal: ['reported'], tier: ['t1', 't2'] } },
  { id: 'caught-in-production', label: 'Caught in production', settings: {
    detect: ['adoption-training', 'handoff-maintenance', 'production-rollout'], sort: 'severity',
  } },
  { id: 'custom-glue', label: 'Custom glue builds', settings: { signal: ['glue'] } },
];

const base = ({ q, show }: ExplorerState): ExplorerState => ({ ...emptyState(), q, show, sort: defaultSort(q) });

export function pressed(state: ExplorerState, lens: Lens) {
  return serialize(state) === serialize({ ...base(state), ...lens.settings });
}

export function toggleLens(state: ExplorerState, lens: Lens): ExplorerState {
  return pressed(state, lens) ? base(state) : { ...base(state), ...lens.settings };
}
