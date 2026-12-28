---
id: "palantir-fde-culture-barry"
title: "When embedded engineering becomes too expensive"
author: "Barry McCardel"
organization: "Palantir (alum, Hex)"
date: "2024-11-07"
url: "https://barry.ooo/posts/fde-culture"
source_type: "war-story"
industries: ["horizontal-enterprise", "defense-gov"]
problem_types: ["handoff-maintainability", "scope-creep", "stakeholder-alignment", "data-quality-silos"]
software_types: ["decision-intelligence-platform"]
platforms_used: ["palantir-foundry"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "handoff-maintenance"]
summary: "A former Palantir engineer describes the economics of custom deployments. A project can consume an engineering team without producing anything another customer can use."
key_takeaways: ["Track which components become shared product features and which remain customer-specific.", "Estimate the work a second deployment would require."]
evidence_tier: "T2"
evidence_note: "A former Palantir employee reflects on five years at the company. The argument depends on how the business accounts for product research."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Barry McCardel spent almost five years in a forward-deployed role at Palantir (externally "Deployment Strategist", internally "Echo") and now runs Hex, which explicitly does not do FDE. His post, originally published November 2024 (page updated 2026), asks why the model is so hard and such a bad idea for most companies, and what distinguishes it from relabelled sales engineering.

## What went wrong

- **Hiring cost.** The model required top-tier software engineers — the kind who could work at Google or Facebook — who could build systems, plus creativity, judgement, and customer-facing charisma. That is far more expensive and challenging to hire for than a traditional sales-engineering team.
- **Overlapping and wasted work.** Several teams often worked on similar problems, producing multiple products for analysis, transformation, visualization, and orchestration, all built by FDEs for whom existing tooling was insufficient.
- **Spectacular failures.** There were many failures — "spectacular pyres of time and treasure and travel expenses that amounted to nothing." Millions were burned on customer pilots; "in many cases the margins were literally negative infinity, because we were giving projects away for free."
- **Generalization lag.** Field code was written quick-and-dirty for one customer; "generalizing it took longer than building the v0."
- **Burnout and churn.** The absence of structure meant people got tired after a few years; the model demands embracing chaos, overlapping efforts, failed projects, and "burnt-out husks of FDEs."

## How to respond

- **Treat deployments as R&D, not COGS.** Individual deployments can have terrible margins because the implementation is primarily an opportunity to build and learn, rather than harvest short-term cash. Customer pilots were like little seed startups: a few FDEs, a tight timeline, told to go run through walls and make it work. Most missed, but the ones that hit paid back big.
- **Radical deference to the field.** Teams in the field were empowered to do whatever they needed to solve a problem, even if it bore only a thin relationship to the base platform — inventing entirely new products and technologies if that is what winning took. Foundry's core elements were first developed in places as far-flung as Zurich, Houston, São Paulo, Toulouse, Westport, and Baku.
- **Bottom-up evolution with mission-type tactics (Auftragstaktik).** Senior leaders set only high-level objectives; field teams made all other decisions. Competing FDE-built solutions vied for adoption across the deployment fleet — "development via jungle combat."
- **Discipline at the edge/core boundary (in retrospect).** McCardel's criteria for when full-on FDE makes sense: a market that can command extremely high prices (F500 or big government), a genuine "we do not know what to build" discovery mindset, and a platform designed for extensibility with discipline about what is developed on the edge versus migrated to the core.

## Playbook steps

1. Decide honestly whether you can pay the taxes: top-1% hiring, free/negative-margin pilots, duplication, and burnout.
2. If you do it, budget pilots as R&D bets with a portfolio expectation (most miss), not as margin-bearing services.
3. Give field teams real autonomy to build beyond the base platform — and a clear path to migrate winners into the core.
4. Preserve the lessons of field work even if you do not copy the model: sit with customers, feel their pain, build with them, let users guide creative decisions.
5. Do not relabel sales engineering as FDE: if there is no custom building, no edge-to-core migration, and bean-counters sweating customer margins, it is solution engineering or professional services.

## Key takeaways

- "Slapping a title on your field team because it sounds cool" is thin imitation — just sparkling sales engineering.
- The Palantir model worked because deployments were proving grounds: what worked was migrated toward the core and taken over by dev teams while FDEs fanned out to the next frontier.
- Foundry did not exist when McCardel was recruited and was a complete platform five years later — a bottoms-up result that would have been hard to centrally conceive.
- The only person McCardel is aware of really doing this model deliberately is Arjun (Distyl), an ex-FDE metabolizing all the pain and tradeoffs of true forward-deployed culture.

## Evidence

**T2** — A former Palantir employee reflects on five years at the company. The argument depends on how the business accounts for product research.

## Source

[Barry McCardel](https://barry.ooo/posts/fde-culture) · Palantir (alum, Hex) · 2024-11-07
