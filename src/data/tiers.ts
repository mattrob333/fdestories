export type TierNumber = 1 | 2 | 3 | 4 | 5;

export interface TierInfo {
  code: string;
  label: string;
  meaning: string;
  /** T1 and T2 are set in the foreground color; the rest are muted. */
  strong: boolean;
}

export const TIERS: Record<TierNumber, TierInfo> = {
  1: {
    code: 'T1',
    label: 'Independent',
    meaning: 'Peer-reviewed, regulatory, or independent validation study outside the vendor',
    strong: true,
  },
  2: {
    code: 'T2',
    label: 'First-hand',
    meaning: 'Named practitioner or team describing their own deployment (figures are self-reported)',
    strong: true,
  },
  3: {
    code: 'T3',
    label: 'Attributed account',
    meaning: 'Named-customer vendor case study or practitioner interview/podcast (self- or vendor-reported)',
    strong: false,
  },
  4: {
    code: 'T4',
    label: 'Vendor or community note',
    meaning: 'Vendor reference architecture, product write-up, survey, or unverified community post',
    strong: false,
  },
  5: {
    code: 'T5',
    label: 'Secondary',
    meaning: 'Trade reporting, commentary, or synthesis of other sources',
    strong: false,
  },
};

export const UNRATED: TierInfo = { code: '', label: 'Unrated', meaning: 'Not yet reviewed', strong: false };

export const tierInfo = (tier: number | null | undefined): TierInfo =>
  tier && tier >= 1 && tier <= 5 ? TIERS[tier as TierNumber] : UNRATED;

/** "T2 First-hand", or "Unrated". Never the code alone. */
export const tierText = (tier: number | null | undefined): string => {
  const t = tierInfo(tier);
  return t.code ? `${t.code} ${t.label}` : t.label;
};

/** Explorer facet slugs: t1..t5 and unrated. */
export const tierSlug = (tier: number | null | undefined): string =>
  tier && tier >= 1 && tier <= 5 ? `t${tier}` : 'unrated';

export const TIER_SLUGS = ['t1', 't2', 't3', 't4', 't5', 'unrated'] as const;

export const tierSlugLabel = (slug: string): string =>
  slug === 'unrated' ? UNRATED.label : tierText(Number(slug.slice(1)));
