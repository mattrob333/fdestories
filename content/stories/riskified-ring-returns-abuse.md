---
id: "riskified-ring-returns-abuse"
title: "Ring linked empty-box returns across accounts"
author: "Riskified (reporting Ramiro Rodriguez)"
organization: "Riskified / Ring"
date: "unknown"
url: "https://www.riskified.com/resources/case-study/ring/"
source_type: "case-study"
industries: ["retail-ecommerce"]
problem_types: ["returns-policy-abuse", "data-quality-silos", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["returns-fraud-detection"]
platforms_used: ["riskified", "shopify"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout"]
summary: "Riskified reports identifying hundreds of people behind abusive returns at Ring. Reviewing each return alone obscured repeated patterns across accounts."
key_takeaways: ["Combine evidence from related returns and route disputed decisions to a reviewer.", "Check how often genuine customers win an appeal."]
evidence_tier: "T3"
evidence_note: "Riskified reports amounts it declined. A blocked refund is an estimate of avoided loss."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Riskified's case study (2024) for Ring (an Amazon company): Ring wanted generous consumer returns policies but saw refunds rising. The pattern discovered with Riskified was organized: scammers bought dozens of doorbells or other hardware at once, filed a return, and returned an empty box or box of junk, collecting a refund and reselling the items online. Ring could not simply block bulk orders because not all high-value purchases were abusive, and fraudsters were creating pure loss plus two-way courier costs; Ring was also featured on dark-web fraud sites as a vulnerable retailer.

## What went wrong

- **Generosity invites organized abuse.** A generous policy is a target: bulk purchase → return empty box/junk → refund → resale.
- **Identity obscuration defeats single-signal rules.** Scammers used thousands of cookies, emails and phone numbers to obscure identities; bulk-order blocking would hit legitimate high-value buyers.
- **Abuse was concentrated but invisible.** The fraud team suspected a problem from rising refunds but had no view of the actor concentration.

## How they fixed it

- **Identity-level analysis first.** Riskified identified the thousands of cookies/emails/phone numbers behind the abuse and quantified concentration: 600 individuals, $4M+ per year, some up to $150K annually.
- **Decline at checkout, not after refund.** Policy Protect with Identity Explore gave real-time insight to decline orders that would have led to fraudulent returns.
- **Conservative rollout, earned aggression.** The fraud team began with a conservative approach, manually reviewing declined purchases to ensure no legitimate customers were turned away; after confirming accuracy, Ring requested more aggressive declines.

## Playbook steps

1. Quantify actor concentration before building rules: '600 individuals, $4M+/year' changes the problem from policy design to identity detection.
2. Roll out declines conservatively with manual review of declined purchases, and escalate aggression only after decisioning accuracy is confirmed on local data.
3. Intervene at checkout (before the purchase) when the signal is identity/behavioral, not at the return desk after the loss is locked in.
4. Preserve the generous policy for good customers — selective prevention, not blanket restriction, is the commercial point.

## Key takeaways

- Vendor-reported: 600 bad actors were responsible for $4M+ in abuse per year, with some committing up to $150K annually; Ring declined $4M+ in abusive returns in just seven months.
- The abuse pattern was organized and specific: bulk doorbell/hardware purchases, return of an empty box or box of junk, refund collected, items resold online — plus two-way courier costs.
- Rollout was deliberately conservative: manual review of declined purchases first, then more aggressive declines once Riskified's decisioning was confirmed accurate.
- Ring's Manager of Fraud & Risk Operations, Ramiro Rodriguez, frames the win as selectively preventing abuse while maintaining attractive policies and a positive experience for good customers.

## Evidence

**T3** — Riskified reports amounts it declined. A blocked refund is an estimate of avoided loss.

## Source

[Riskified (reporting Ramiro Rodriguez)](https://www.riskified.com/resources/case-study/ring/) · Riskified / Ring · unknown
