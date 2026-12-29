import { tierInfo } from '../data/tiers';

/** Evidence tier badge with semantic strength tint (T1-T2 emerald, T3-T4 amber, T5/unrated neutral). */
export default function TierBadge({ tier, className = '' }: { tier: number | null; className?: string }) {
  const info = tierInfo(tier);
  const tone = tier === 1 || tier === 2 ? 'tier-strong' : tier === 3 || tier === 4 ? 'tier-mid' : 'tier-muted';
  return (
    <span className={`tier ${tone} ${className}`.trim()}>
      {info.code ? `${info.code} ${info.label}` : info.label}
    </span>
  );
}
