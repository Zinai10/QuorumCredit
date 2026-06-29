/** A single voucher role within a slice template. */
export interface SliceVoucherRole {
  label: string;
  description: string;
  minStakeXlm: number;
}

/** A pre-built quorum slice configuration template. */
export interface SliceTemplate {
  id: string;
  name: string;
  description: string;
  vouchers: SliceVoucherRole[];
  /** Minimum total staked XLM required to unlock the loan. */
  thresholdXlm: number;
  tags: string[];
}

export const SLICE_TEMPLATES: SliceTemplate[] = [
  {
    id: "academic-employer",
    name: "Academic + Employer",
    description:
      "Backed by an academic institution and an employer — ideal for recent graduates seeking their first loan.",
    vouchers: [
      { label: "University / College", description: "Educational institution that can attest to your enrollment or graduation.", minStakeXlm: 50 },
      { label: "Employer", description: "Current or recent employer vouching for your income and reliability.", minStakeXlm: 50 },
    ],
    thresholdXlm: 100,
    tags: ["starter", "employment"],
  },
  {
    id: "multi-region-trust",
    name: "Multi-Region Trust",
    description:
      "Distributed vouchers across multiple geographic regions — reduces single-region counterparty risk.",
    vouchers: [
      { label: "Region A Voucher", description: "Trusted contact in your home region.", minStakeXlm: 40 },
      { label: "Region B Voucher", description: "Trusted contact in a second geographic region.", minStakeXlm: 40 },
      { label: "Region C Voucher", description: "Trusted contact in a third region.", minStakeXlm: 40 },
    ],
    thresholdXlm: 120,
    tags: ["distributed", "geographic"],
  },
  {
    id: "community-circle",
    name: "Community Circle",
    description:
      "Five peers from the same local community — modelled on rotating savings and credit associations.",
    vouchers: [
      { label: "Peer 1", description: "Community member 1", minStakeXlm: 20 },
      { label: "Peer 2", description: "Community member 2", minStakeXlm: 20 },
      { label: "Peer 3", description: "Community member 3", minStakeXlm: 20 },
      { label: "Peer 4", description: "Community member 4", minStakeXlm: 20 },
      { label: "Peer 5", description: "Community member 5", minStakeXlm: 20 },
    ],
    thresholdXlm: 100,
    tags: ["community", "peer-to-peer"],
  },
  {
    id: "family-network",
    name: "Family Network",
    description:
      "Close family members as vouchers — strong social accountability, suitable for small personal loans.",
    vouchers: [
      { label: "Parent / Guardian", description: "Parent or legal guardian.", minStakeXlm: 60 },
      { label: "Sibling / Relative", description: "Sibling or close relative.", minStakeXlm: 40 },
    ],
    thresholdXlm: 100,
    tags: ["family", "personal"],
  },
];
