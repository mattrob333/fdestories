---
id: "lean-agentic-ai-measure-cost-energy-and-carbon-per-task"
title: "Lean Agentic AI: Measure Cost, Energy, and Carbon Per Task"
author: "Naveen Balani"
organization: "exa.ai"
date: "2026-07-28"
url: "https://exa.ai/library/podcast/m6hwmq3s84t/episode/tc0tv4f036r"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement", "production-monitoring-drift", "model-routing-cost"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "model-routing", "llm-caching"]
platforms_used: ["google-gemini", "aws-bedrock", "aws-lambda", "azure", "palantir-foundry", "vertex-ai"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The host argues agent cost includes dollars, watts, and carbon. He measured waste across six agent stages. He built a per-task metric using Software Carbon Intensity and OpenTelemetry telemetry."
key_takeaways: ["Wasted tokens cost dollars, watts, and carbon at the same time.", "Waste in one agent stage makes later stages more expensive.", "A per-task carbon metric makes cost claims testable.", "The lean test cut model calls from six to two on the same task."]
evidence_tier: "T3"
evidence_note: "Named podcast host reports first-hand measurements from a live model API run."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams assumed agent cost was mainly the API bill and could be judged qualitatively. In practice, unmeasured waste compounded across stages and ran 10 to 20 times higher than needed."
---

## Context

The host argues agent cost includes dollars, watts, and carbon. He measured waste across six agent stages. He built a per-task metric using Software Carbon Intensity and OpenTelemetry telemetry.



- **Other tools mentioned:** Google ADK, Cloud Trace, Cloud Monitoring, Cloud Logging, Electricity Maps API, Software Carbon Intensity (SCI)

## What went wrong

- **Ambiguous prompts went straight to the largest model.** — *Root cause:* No goal ingestion or model selection step.
- **Planning loops repeated similar prompts without a depth cap.** — *Root cause:* No planning limit or exit criteria.
- **Largest model handled every subtask.** — *Root cause:* No routing to cheaper models for simple subtasks.
- **Reflection used infinite retries without confidence thresholds.** — *Root cause:* No calibrated exit criteria.
- **Memory stored all prompts and responses and resent them unfiltered.** — *Root cause:* No retention or filtering rule.
- **Teams could not defend cost, energy, or carbon numbers.** — *Root cause:* No measurement layer joined cost, latency, quality, and carbon.

## How to respond

- **Use Software Carbon Intensity to compute grams of CO2 equivalent per task.** — It gave one comparable unit per functional task. Trade-off: Embodied carbon estimates carry the largest error bars.
- **Feed SCI from existing telemetry: tokens, vCPU seconds, traces, and grid intensity.** — No new measurement system was needed on Google Cloud. Trade-off: Requires joining telemetry by task ID.
- **Route subtasks to cheaper models and cap planning depth.** — Simple subtasks no longer paid frontier-model prices. Trade-off: Requires task classification by difficulty.
- **Use context cache and schema-constrained output.** — Repeated input was reused and parsing failures were designed out. Trade-off: Cache design must match repeated task structure.

## Measured outcomes and stack

- **Model calls per task**: 6 → 2 *(first-hand)*
- **Input from context cache**: roughly 90% *(first-hand)*
- **Cost, energy, and carbon per task**: 85 to 90% reduction *(first-hand)*
- **Coding agent energy vs single chat query**: 1 chat query → around 138 times *(unverified)*
- **Global data center electricity demand**: 415 terawatt hours → 945 terawatt hours by 2030 *(unverified)*
- **Stack:** models=Google Gemini | orchestration/RAG=Google ADK, OpenTelemetry tracing, Context cache | enterprise=Google Cloud Trace, Cloud Monitoring, Cloud Logging

## Playbook steps

- Define one functional unit per task, such as per lookup or per decision.
- Enable OpenTelemetry tracing and collect token, vCPU, and latency data.
- Join cost, latency, quality, and carbon by task ID.
- Cap planning depth and set retry exit criteria.
- Route simple subtasks to cheaper models.
- Filter memory before resending it in the next request.
- **Trap / anti-pattern:** Sending ambiguous prompts directly to the largest model.
- **Trap / anti-pattern:** Planning loops with no depth cap.
- **Trap / anti-pattern:** Infinite retries with no confidence threshold.
- **Trap / anti-pattern:** Resending full documents and unfiltered memory on every call.
- **Trap / anti-pattern:** Claiming optimization without a profiler or measurement layer.
- **Ask on scoping call:** What is the functional unit for this agent task?
- **Ask on scoping call:** Which telemetry already exists for tokens, compute, and latency?
- **Ask on scoping call:** Which subtasks can run on a cheaper model?
- **Ask on scoping call:** What are the planning depth and retry limits?
- **Ask on scoping call:** What memory should be retained and filtered?

## Key takeaways

- Wasted tokens cost dollars, watts, and carbon at the same time.

- Waste in one agent stage makes later stages more expensive.

- A per-task carbon metric makes cost claims testable.

- The lean test cut model calls from six to two on the same task.

## Evidence

**T3** — Named podcast host reports first-hand measurements from a live model API run.

## Source

[Naveen Balani](https://exa.ai/library/podcast/m6hwmq3s84t/episode/tc0tv4f036r) · exa.ai · 2026-07-28
