---
id: "production-agent-fleet-cost-cache-writes-dominated-model"
title: "Production Agent Fleet Cost: Cache Writes Dominated Model Routing"
author: "Kiran"
organization: "Independent Engineering"
date: "unknown"
url: "https://www.kiranvarakantham.com/work/llm-cost-architecture"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement", "data-quality-silos"]
software_types: ["agentic-workflow", "model-routing", "llm-evaluation-harness"]
platforms_used: ["langsmith", "vertex-ai", "sap-s4hana"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout"]
summary: "Cache writes were 62.9% of spend, not model price. Perfect model routing would save about 1%. The author replaced per-request routing with an execution-budget middleware design."
key_takeaways: ["Cache handling set bill shape; model price was a multiplier.", "Execution budget beats model choice as routing unit.", "A suite that cannot fail looks identical to a suite that always passes.", "Blast-radius floor trades money for correctness during spikes."]
evidence_tier: "T2"
evidence_note: "Named sole author presents first-hand production trace analysis."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The brief assumed routing easy calls to cheaper models would cut cost. Trace decomposition showed cache and context handling set the bill shape, so routing saved about 1%."
---

## Context

Cache writes were 62.9% of spend, not model price. Perfect model routing would save about 1%. The author replaced per-request routing with an execution-budget middleware design.



- **Other tools mentioned:** SAP HANA

## What went wrong

- **Warehouse logs recorded no cache fields, so largest bill component was invisible.** — *Root cause:* Token extraction summed root-graph messages only and recorded no cache-read or cache-write fields.
- **Evaluation suite returned green on everything.** — *Root cause:* 265 of 271 assertions asserted nothing; scenarios described intent rather than checks.
- **No trustworthy quality baseline for routing decisions.** — *Root cause:* Only 0.78% of production traces carried any user feedback.
- **Mid-thread model switch discards warm prompt cache.** — *Root cause:* Prompt caches are per-model and cold write averaged 45,659 tokens.

## How they fixed it

- **Replaced per-request model routing with execution budget of model, reasoning effort, tool ceiling, and context policy.** — Effort and tool ceiling attack output length and loop length, where spend occurs. Trade-off: Budgets are coarser and may give easy tasks an expensive budget.
- **Recommended roughly 150 lines of middleware instead of a router service.** — Cache breakpoints must be placed after routing, not before. Trade-off: Middleware placement depends on ordering constraints against existing stack.
- **Marked legacy evaluation suite unusable for gating and made a real golden set first deliverable.** — Golden set uses assertions that can fail. Trade-off: Delays cost programme gating until golden set exists.
- **Applied blast-radius floor that can raise but never lower budget.** — Caps downgrade distance during cost spikes. Trade-off: Raising floor protects quality and raises bill.

## Measured outcomes and stack

- **Cache writes share of spend**: 62.9% *(first-hand)*
- **Ceiling on briefed model-routing approach**: ~1% *(first-hand)*
- **Cache defect value**: $27,163/yr *(first-hand)*
- **Traces with user feedback**: 0.78% *(first-hand)*
- **Average cold cache write size**: 45,659 tokens *(first-hand)*
- **Assertions asserting nothing**: 265 of 271 *(first-hand)*
- **Stack:** models=frontier model | orchestration/RAG=LangSmith traces, execution-budget middleware | enterprise=SAP HANA logs, Vertex AI

## Playbook steps

- Decompose seven days of production traces and thirty days of warehouse logs before designing a router.
- Check cache-read and cache-write fields before assuming model price drives spend.
- Resolve execution budget from deterministic signals: turn boundary, delegation depth, domain, blast radius.
- Place cache breakpoints after routing, on the request the router produced.
- Fail open to existing defaults and log every failed resolution as a decision.
- Build a golden evaluation set with failing assertions before gating cost changes.
- **Trap / anti-pattern:** Building a per-request model router before decomposing the bill.
- **Trap / anti-pattern:** Gating cost changes on a legacy suite that cannot fail.
- **Trap / anti-pattern:** Switching models mid-thread and discarding the warm prompt cache.
- **Trap / anti-pattern:** Placing cache breakpoints before routing.
- **Trap / anti-pattern:** Assuming a mid-tier model is nearly as good without workload data.
- **Ask on scoping call:** What share of spend is cache writes versus model price in production traces?
- **Ask on scoping call:** Do warehouse logs record cache-read and cache-write fields?
- **Ask on scoping call:** What percentage of traces carry user feedback for a quality baseline?
- **Ask on scoping call:** Is the cheaper model allow-listed and tested on this workload?
- **Ask on scoping call:** What is the average cold cache write token count?

## Key takeaways

- Cache handling set bill shape; model price was a multiplier.

- Execution budget beats model choice as routing unit.

- A suite that cannot fail looks identical to a suite that always passes.

- Blast-radius floor trades money for correctness during spikes.

## Evidence

**T2** — Named sole author presents first-hand production trace analysis.

## Source

[Kiran](https://www.kiranvarakantham.com/work/llm-cost-architecture) · Independent Engineering · unknown
