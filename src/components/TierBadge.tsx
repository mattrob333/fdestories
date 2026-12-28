import { tierInfo } from '../data/tiers';

/** Neutral text such as "T2 First-hand". Never color-coded, never the code alone. */
export default function TierBadge({ tier, className = '' }: { tier: number | null; className?: string }) {
  const info = tierInfo(tier);
  return (
    <span className={`tier ${info.strong ? 'tier-strong' : ''} ${className}`.trim()}>
      {info.code ? `${info.code} ${info.label}` : info.label}
    </span>
  );
}
