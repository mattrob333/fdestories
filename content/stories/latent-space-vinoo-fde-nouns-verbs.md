---
id: "latent-space-vinoo-fde-nouns-verbs"
title: "Which definition of a trade does the team use?"
author: "Vinoo Ganesh"
organization: "Latent Space / Kepler"
date: "2026-09-12"
url: "https://latent.space/p/forward-deployed-engineer-best-practices"
source_type: "interview-podcast"
industries: ["financial-services", "horizontal-enterprise"]
problem_types: ["stakeholder-alignment", "pilot-scoping-pricing", "handoff-maintainability", "dependency-lock-in", "data-quality-silos"]
software_types: ["agentic-workflow", "copilot-assistant"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "handoff-maintenance"]
summary: "A former field engineer describes learning the vocabulary of financial teams. Two desks can use the same noun for different business objects."
key_takeaways: ["Collect examples of the objects people handle and the actions that change them.", "Ask each desk to explain the same transaction."]
evidence_tier: "T3"
evidence_note: "Vinoo Ganesh draws on work at Palantir and Citadel. The trade example illustrates a discovery technique."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Ganesh describes building the forward-deployed function three times: at Palantir (product development, then deployed as an FDE across commercial, DoD/NatSec, healthcare and oil and gas; led Project Frontline, the rotation that turned software engineers into FDEs — ~250 people through it), at Citadel (business engineering, customers = portfolio managers), and at Kepler (forward-deployed function inside product, where a plausible wrong answer is worse than no answer). His opening complaint: at an a16z fellowship dinner, FDEs from Snowflake, Anthropic and startups were using the same two words for jobs with almost nothing in common — sales engineer on the second call, quota-carrying Python writer, consultant with a statement of work.

## What went wrong

- **Secondhand discovery.** Palantir's Phoenix transaction store was designed cleanly from relayed use cases and behaved exactly as specified in controlled environments — then hit real financial data with holes test data never had: a blank timestamp fell through to the epoch, retention logic requested a ten-minute bucket for every window since January 1, 1970, producing 2.3 million keyspaces and an out-of-memory server needing ~14 TB of RAM. Nobody owned the gap between design and daily reality.
- **Unwritable operating models.** Sales says "customer," ops says "client," finance books a billing entity, engineering writes org_id — each seam hides a translation that breaks when definitions change.
- **Local fixes that never generalize.** A retention hack ("vinoo.groovy") shipped for one customer was still running a year later across a customer of nearly 100,000 people — maintained for years because it was never turned into a product.

## How to respond

- **Collect nouns and verbs.** Nouns are what people treat as real (position, trade, counterparty — defined per team, not by textbooks); verbs are how nouns move (how a trade is booked, what must be true before books close, who signs off on an exception at 11pm and what happens when that person is on vacation). It lives in the heads of six people and in a spreadsheet someone built four years ago.
- **Watch, don't interview.** The Parquet blocker was never a data-quality argument: she was pulling CSVs from S3 onto a Windows laptop, double-clicking and eyeballing rows — the only data-quality instrument she had. A Parquet viewer built that night got approval in two days; pipeline execution went from ~17 hours to 2.
- **Output must be a product.** At Kepler, FDEs sit inside product; provenance is a correctness requirement (every number traceable to source) and the mechanism that makes field work compound: misunderstandings surface as failures, not plausible wrong answers. Reporting line matters — pointed at sales, incentives become closing the account in front of you; pointed at product, every deployment produces something the next can start from.

## Playbook steps

1. Embed and observe the work before proposing; the stated reason ("a parquet is worse") is rarely the real constraint.
2. Write down nouns and verbs per team; treat definition mismatches as the product specification.
3. Require a provenance trail for every number in correctness-sensitive domains — no improvisation around bad encodings.
4. Decide for each field fix: generalize into the platform, or throw it away on purpose once it has done its job. Every shortcut shipped becomes something you own.

## Key takeaways

- First-hand practitioner account: the Phoenix epoch failure and the Parquet viewer story are the two examples Ganesh describes; the ~17h → 2h figure is as told by Ganesh.
- "An FDE engagement that ends with one delighted account and nothing changed upstream has failed at the only thing the role exists for."
- The moat is accumulated, current, verified understanding of how firms in a vertical actually operate — held in a platform that keeps it current and can prove it.

## Evidence

**T3** — Vinoo Ganesh draws on work at Palantir and Citadel. The trade example illustrates a discovery technique.

## Source

[Vinoo Ganesh](https://latent.space/p/forward-deployed-engineer-best-practices) · Latent Space / Kepler · 2026-09-12
