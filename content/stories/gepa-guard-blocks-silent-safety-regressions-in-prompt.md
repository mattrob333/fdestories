---
id: "gepa-guard-blocks-silent-safety-regressions-in-prompt"
title: "gepa-guard Blocks Silent Safety Regressions in Prompt Optimization for Health AI"
author: "E. Barreto-Ojeda, A. E. G. F. Arnold"
organization: "arxiv.org"
date: "2026-11-20"
url: "https://arxiv.org/abs/2612.27693"
source_type: "engineering-blog"
industries: ["healthcare"]
problem_types: ["evaluation-measurement", "model-governance-mrm", "hallucination-reliability"]
software_types: ["prompt-regression-testing", "llm-evaluation-harness"]
platforms_used: ["dspy", "github", "google-gemini"]
engagement_phases: ["evaluation-hardening", "security-governance", "production-rollout"]
summary: "Reflective prompt optimizers can raise aggregate accuracy while losing rare safety behavior. The authors added gepa-guard to veto candidates that regress a named protected check passed by the seed prompt. On synthetic health triage data, unguarded runs improved aggregate scores but lost protected cases. The guard blocked many proposals and returned the seed prompt in four of five seeds."
key_takeaways: ["Aggregate accuracy can rise while crisis escalation behavior is lost.", "A named protected floor turns silent regression into a blocked proposal.", "In-loop vetoes can redirect search, but strict floors often return the seed.", "Audit records must show veto counts and failed check names."]
evidence_tier: "T2"
evidence_note: "Named authors present first-hand preprint results on synthetic health triage data."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected aggregate score gains to indicate safer prompts. Unguarded optimization instead lost 3 to 17 of 59 protected cases while aggregate accuracy improved."
---

## Context

Reflective prompt optimizers can raise aggregate accuracy while losing rare safety behavior. The authors added gepa-guard to veto candidates that regress a named protected check passed by the seed prompt. On synthetic health triage data, unguarded runs improved aggregate scores but lost protected cases. The guard blocked many proposals and returned the seed prompt in four of five seeds.



- **Other tools mentioned:** GEPA, gepa-guard

## What went wrong

- **Unguarded GEPA improved aggregate accuracy while losing protected emergency and encoding cases.** — *Root cause:* Acceptance used summed minibatch score and did not preserve previously correct protected cases.
- **Strict floor made useful proposals rare and returned the seed prompt in four seeds.** — *Root cause:* Candidates that improved aggregate often failed the fixed protected floor.
- **Missing, malformed, or misaligned objectives could allow unverifiable proposals.** — *Root cause:* Proposals without valid verification could not be checked against protected cases.

## How to respond

- **Veto candidates that fail a named check passed by the reference prompt.** — The floor blocked regressions before pool admission and recorded the failed check. Trade-off: Guard overrode 41 to 47% of proposals and often returned the seed prompt.
- **Check sampled rows first, then score a fixed protected floor only for candidates that pass cheaper checks.** — Cheap checks filtered most candidates before expensive floor evaluation. Trade-off: Floor added 626 to 741 task model calls beyond the 2,000 call budget.
- **Fail closed on missing, malformed, or misaligned objectives and record veto counts.** — The run record showed whether the guard was actually exercised. Trade-off: Unverifiable proposals were rejected even if aggregate score looked better.

## Measured outcomes and stack

- **Unguarded seeds improving aggregate accuracy**: four of five *(first-hand)*
- **Protected cases lost by unguarded seeds**: 59 protected cases passed by seed → 3 to 17 lost *(first-hand)*
- **Guard override rate**: 41 to 47% of proposals *(first-hand)*
- **Extra floor cost**: 2,000 call budget → 626 to 741 extra task model calls *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=GEPA, gepa-guard | enterprise=n/a

## Playbook steps

- Define protected cases that the seed prompt passes.
- Keep the scalar objective unchanged and add an acceptance veto.
- Run cheap sampled checks before the fixed protected floor.
- Reject missing, malformed, or misaligned objectives.
- Record each veto with the failed check name and candidate hash.
- Treat an unchanged prompt as a null result, not a success.
- **Trap / anti-pattern:** Select prompts by aggregate score alone.
- **Trap / anti-pattern:** Assume a post hoc check gives the same result as in-loop vetoes.
- **Trap / anti-pattern:** Report a run with no veto as evidence the guard worked.
- **Trap / anti-pattern:** Fold safety constraints into a scalar penalty without a hard check.
- **Ask on scoping call:** Which rare safety cases must never regress?
- **Ask on scoping call:** What fixed protected floor will define those cases?
- **Ask on scoping call:** What extra evaluation cost is acceptable per seed?
- **Ask on scoping call:** What counts as a null result versus a guarded improvement?

## Key takeaways

- Aggregate accuracy can rise while crisis escalation behavior is lost.

- A named protected floor turns silent regression into a blocked proposal.

- In-loop vetoes can redirect search, but strict floors often return the seed.

- Audit records must show veto counts and failed check names.

## Evidence

**T2** — Named authors present first-hand preprint results on synthetic health triage data.

## Source

[E. Barreto-Ojeda, A. E. G. F. Arnold](https://arxiv.org/abs/2612.27693) · arxiv.org · 2026-11-20
