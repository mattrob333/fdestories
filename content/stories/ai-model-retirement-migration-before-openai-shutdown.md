---
id: "ai-model-retirement-migration-before-openai-shutdown"
title: "AI Model Retirement Migration Before OpenAI Shutdown"
author: "Michael Kimball"
organization: "Industry Podcast"
date: "2026-11-10"
url: "https://exa.ai/library/podcast/gv4wlytxn9z/episode/xp4slp3m0qh"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "dependency-lock-in", "latency-cost", "production-monitoring-drift", "model-capability-gaps"]
software_types: ["llm-evaluation-harness", "prompt-regression-testing", "model-routing"]
platforms_used: ["openai", "google-gemini", "anthropic-claude", "openai-gpt-4", "openai-codex", "vertex-ai", "notion-ai"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "OpenAI scheduled retirement of GPT-4, o1, o3 Mini, o4 Mini, and GPT-3.5 Turbo for October 23, 2026. Teams must inventory call sites, freeze baselines before shutdown, and test successors with repeated trials. Aggregate score gains can hide item-level regressions, so gates must use per-item results."
key_takeaways: ["Freeze baselines before retirement; the old model will not answer later.", "Gate per item with repeated trials, not aggregate score.", "Inventory first; forgotten call sites cause hard stops.", "Track tokens and latency in the same run as accuracy.", "Keep gates running after cutover for silent provider changes."]
evidence_tier: "T5"
evidence_note: "Podcast transcript with unnamed guest and cited studies; no independent verification in excerpt."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected a higher aggregate score to mean a safe migration. In one comparison, the aggregate rose 7.3 points while 6.0% of items regressed."
---

## Context

OpenAI scheduled retirement of GPT-4, o1, o3 Mini, o4 Mini, and GPT-3.5 Turbo for October 23, 2026. Teams must inventory call sites, freeze baselines before shutdown, and test successors with repeated trials. Aggregate score gains can hide item-level regressions, so gates must use per-item results.

## What went wrong

- **Retired model identifiers stop answering requests on the cutoff date.** — *Root cause:* Call sites in code, jobs, pipelines, notebooks, wrappers, and fine-tunes still name retired identifiers.
- **Item-level regressions hide behind aggregate gains.** — *Root cause:* Single-run evaluation cannot detect stochastic behavior changes.
- **Successor cost and latency shift without accuracy change.** — *Root cause:* Different token use and list pricing for successor models.
- **Format regressions break parsers and trigger retries.** — *Root cause:* Outputs read correctly to a person but fail strict parsing.

## How to respond

- **Freeze evaluation cases and old-model outputs before shutdown.** — The retired model cannot be queried after shutdown, so the baseline must exist beforehand. Trade-off: Requires storage and capture work before the deadline.
- **Run 30 to 50 trials on high-consequence items and gate per item.** — A single run per item detected none of the 457 confirmed changes in the cited study. Trade-off: Repeated trials increase evaluation cost.
- **Use shadow then canary traffic before full cutover.** — Shadow discards successor answers on live traffic; canary limits exposure before full move. Trade-off: Adds rollout stages and time.
- **Add retry budget and circuit breaker before cutover.** — Parser failures can multiply token use and exhaust rate limits. Trade-off: May fail fast instead of retrying transient errors.

## Measured outcomes and stack

- **Aggregate score vs item regressions**: 7.3 point rise with 6.0% regressed *(unverified)*
- **GPT-4 prime-number accuracy drift**: 84% → 51% *(unverified)*
- **GPT-3.5 Turbo to Terra output price**: 8 times old output rate *(vendor-claimed)*
- **Single-run detection of confirmed changes**: 0 of 457 detected *(unverified)*
- **Stack:** models=GPT-4, GPT-3.5 Turbo, GPT-5.6 Sol, GPT-5.6 Terra, GPT-5.6 Luna, Gemini 2.5 Pro | orchestration/RAG=shadow traffic, canary rollout, fallback chain | enterprise=n/a

## Playbook steps

- Inventory every call site, config, job, pipeline, notebook, wrapper, and fine-tune identifier.
- Freeze evaluation cases and old-model outputs in team-controlled storage.
- Baseline old-model outputs on the frozen set.
- Run the successor over the same items with repeated trials.
- Gate on per-item results against preset thresholds.
- Send shadow traffic to the successor and discard its answers.
- **Trap / anti-pattern:** Trust aggregate score alone.
- **Trap / anti-pattern:** Run one trial per item.
- **Trap / anti-pattern:** Capture baselines after the shutdown date.
- **Trap / anti-pattern:** Skip inventory of fine-tunes and scheduled jobs.
- **Trap / anti-pattern:** Stop evaluation gates after cutover.
- **Ask on scoping call:** Which identifiers and fine-tunes are still in use?
- **Ask on scoping call:** Which items are high consequence and need 30 to 50 trials?
- **Ask on scoping call:** What cost and latency tolerances apply per workload?
- **Ask on scoping call:** Which regressed item classes need routing to another model?

## Key takeaways

- Freeze baselines before retirement; the old model will not answer later.

- Gate per item with repeated trials, not aggregate score.

- Inventory first; forgotten call sites cause hard stops.

- Track tokens and latency in the same run as accuracy.

- Keep gates running after cutover for silent provider changes.

## Evidence

**T5** — Podcast transcript with unnamed guest and cited studies; no independent verification in excerpt.

## Source

[Michael Kimball](https://exa.ai/library/podcast/gv4wlytxn9z/episode/xp4slp3m0qh) · Industry Podcast · 2026-11-10 · Transcript via Exa Podcast Library
