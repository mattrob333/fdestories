---
id: "pre-registered-fail-plausible-observer-for-production-llm"
title: "Pre-Registered Fail-Plausible Observer for Production LLM Agent Runtime"
author: "Wei Wu"
organization: "Independent Research"
date: "2026-10-05"
url: "https://arxiv.org/abs/2610.05981"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "production-monitoring-drift", "evaluation-measurement", "agent-excessive-agency"]
software_types: ["llm-evaluation-harness", "sre-incident-investigation"]
platforms_used: ["anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The team built a two-layer observer to detect fail-plausible failures in a production LLM agent runtime. Five deterministic signals escalate to an LLM judge that must cite verbatim evidence. Offline testing detected known regressions but missed novel patterns. A pre-registered shadow and enforcing deployment produced no live verdicts."
key_takeaways: ["Deterministic pre-filtering plus grounded judging caught known regressions with no false positives in offline tests.", "The system did not generalize to novel patterns and should be treated as a regression engine.", "Pre-registration forced honest reporting when the enforcing window fired zero verdicts.", "The observer itself can fail silently, so its own failures need monitoring."]
evidence_tier: "T2"
evidence_note: "Named independent researcher reports first-hand deployment with pre-registered analysis."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected automation to extend human user-view detection. The observer worked as a regression engine but showed 0/4 held-out recall on novel patterns."
---

## Context

The team built a two-layer observer to detect fail-plausible failures in a production LLM agent runtime. Five deterministic signals escalate to an LLM judge that must cite verbatim evidence. Offline testing detected known regressions but missed novel patterns. A pre-registered shadow and enforcing deployment produced no live verdicts.

## What went wrong

- **About 70% of silent failures were found by a human user-view check while tests stayed green.** — *Root cause:* Fail-plausible failures produce fluent plausible output, so status and test checks miss semantic errors.
- **16 of 24 ground-truth incidents were structurally invisible to a content-reading observer.** — *Root cause:* Those incidents had no user-facing semantic artifact, including deployment omissions and silent gateway failures.
- **The observer produced ten silent failures of its own.** — *Root cause:* The judge inherited the taxonomy it judged and hallucinated a defect in its first week.
- **Held-out recall on novel patterns was 0/4.** — *Root cause:* Deterministic signals were distilled from known postmortems and did not generalize to new patterns.

## How they fixed it

- **Used deterministic signals before semantic judging and required sabotage validation for each rule.** — Each detector was proven load-bearing by disabling it and confirming the guarded incident slipped through. Trade-off: Rules only cover patterns already seen in postmortems.
- **Required LLM judge verdicts to cite verbatim evidence or be discarded.** — The grounding rule was added after the observer hallucinated a defect. Trade-off: Ungrounded verdicts were downgraded to clean, which can hide real defects.
- **Pre-registered flip criteria and froze the analysis protocol before reading shadow data.** — Mechanical rule execution prevented narrating quiet as success. Trade-off: The team had to report live precision as undefined after zero verdicts.
- **Kept the observer read-only and integrated it into an existing daily observation job.** — A prior audit that applied fixes caused three incidents, leading to the rule that audit observes, never mutates. Trade-off: The observer cannot fix defects it finds.

## Measured outcomes and stack

- **Share of silent failures discovered by human user-view**: about 70% *(first-hand)*
- **Offline deterministic regression detection**: 6/6 *(first-hand)*
- **Offline false positives**: 0/4 *(first-hand)*
- **Held-out recall on novel patterns**: 0/4 *(first-hand)*
- **Ground-truth incidents invisible to content observer**: 16 of 24 *(first-hand)*
- **Enforcing-mode verdicts in 12 observed days**: 0 *(first-hand)*
- **Stack:** models=LLM judge (model unspecified) | orchestration/RAG=Five deterministic signals, Evidence-grounded LLM judge, Daily observation job integration | enterprise=n/a

## Playbook steps

- Label production postmortems and mark which incidents a content observer can see.
- Build deterministic signals from specific incidents and sabotage-test each rule.
- Escalate only to an LLM judge that must cite verbatim evidence.
- Run shadow mode and retire systematic false positives before enforcing mode.
- Pre-register flip criteria and freeze the analysis protocol before reading data.
- Report undefined precision when zero verdicts fire instead of claiming success.
- **Trap / anti-pattern:** Treating green tests and governance checks as proof that semantic failures are absent.
- **Trap / anti-pattern:** Letting an observer claim coverage for incidents with no user-facing artifact.
- **Trap / anti-pattern:** Allowing an LLM judge to issue verdicts without verbatim evidence.
- **Trap / anti-pattern:** Promoting a detector to enforcing mode without pre-registered criteria.
- **Trap / anti-pattern:** Narrating a quiet enforcing window as success when precision is undefined.
- **Ask on scoping call:** Which failure class produces user-facing content that can be read?
- **Ask on scoping call:** How many labeled postmortems exist, and how many are in scope?
- **Ask on scoping call:** What deterministic signal maps to each known incident?
- **Ask on scoping call:** What evidence must a judge cite before a verdict counts?
- **Ask on scoping call:** What flip criteria and exclusion rules will be frozen before shadow data is read?

## Key takeaways

- Deterministic pre-filtering plus grounded judging caught known regressions with no false positives in offline tests.

- The system did not generalize to novel patterns and should be treated as a regression engine.

- Pre-registration forced honest reporting when the enforcing window fired zero verdicts.

- The observer itself can fail silently, so its own failures need monitoring.

## Evidence

**T2** — Named independent researcher reports first-hand deployment with pre-registered analysis.

## Source

[Wei Wu](https://arxiv.org/abs/2610.05981) · Independent Research · 2026-10-05
