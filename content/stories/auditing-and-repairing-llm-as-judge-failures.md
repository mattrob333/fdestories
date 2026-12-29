---
id: "auditing-and-repairing-llm-as-judge-failures"
title: "Auditing and Repairing LLM-as-Judge Failures in a Production Text-to-SQL Pipeline"
author: "Haowei Liu, Hsin-Tai Wu, Yi Fang"
organization: "SynCA Research"
date: "2026-09-09"
url: "https://arxiv.org/html/2609.30290"
source_type: "research-paper"
industries: ["telecom"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "llm-as-judge-bias", "latency-cost"]
software_types: ["text-to-sql-analytics", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "github", "google-gemini", "vllm"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The SynCA pipeline used gpt-4o-mini as a final faithfulness judge. The judge agreed with human gold at only kappa 0.04 on a disagreement-enriched set. A self-hosted Qwen3.6-27B replacement reached kappa 0.72 at about 1/300 of Opus cost per call."
key_takeaways: ["A production judge can show near-zero agreement on hard cases while passing casual checks.", "A self-hosted open model can match a frontier judge on the measured sample at much lower cost.", "Ensembles help only when each member is individually well-calibrated.", "Prompt fixes can reduce one failure mode while creating the opposite failure mode."]
evidence_tier: "T2"
evidence_note: "Named authors report a first-hand production audit with pre-registration and measured agreement."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team assumed the deployed judge was reliable enough to gate production outputs. Measurement showed near-zero agreement on hard cases and 77.1% over-flagging of human-faithful cases."
---

## Context

The SynCA pipeline used gpt-4o-mini as a final faithfulness judge. The judge agreed with human gold at only kappa 0.04 on a disagreement-enriched set. A self-hosted Qwen3.6-27B replacement reached kappa 0.72 at about 1/300 of Opus cost per call.



- **Other tools mentioned:** gpt-4o-mini, Qwen3.6-27B, Claude Opus 4.7, BIRD-financial, Spider, SQLite

## What went wrong

- **Production judge over-flagged human-faithful SQL.** — *Root cause:* Grade-Hallucination triggered by result-row inspection.
- **Prompt fixes improved kappa but did not close the gap to a stronger judge.** — *Root cause:* Four prompt variants flipped failure mode from over-flagging to under-flagging.
- **Pairing a weak judge with a stronger judge degraded agreement.** — *Root cause:* Weak member noise propagated into the ensemble.

## How to respond

- **Replace gpt-4o-mini with self-hosted Qwen3.6-27B for routine traffic.** — Qwen reached kappa 0.72, close to Opus at 0.71, at far lower per-call cost. Trade-off: Head-to-head versus Opus was underpowered at n=96.
- **Use three strong decorrelated judges with unanimity routing for high-stakes runs.** — Agreement reached kappa 0.79. Trade-off: Only 89.7% auto-coverage; residual cases need routing.
- **Test a no-preview prompt variant for the weak judge.** — Removing result-row preview reduced Grade-Hallucination. Trade-off: Kappa rose only to 0.37 and under-flagging increased.

## Measured outcomes and stack

- **gpt-4o-mini agreement with human gold, disagreement-enriched set**: kappa 0.04 *(first-hand)*
- **Qwen3.6-27B agreement with human gold**: kappa 0.04 → kappa 0.72 *(first-hand)*
- **Qwen per-call cost versus Opus**: roughly 1/300 *(first-hand)*
- **Three-strong unanimity routing agreement and coverage**: kappa 0.79 at 89.7% auto-coverage *(first-hand)*
- **No-preview prompt effect on gpt-4o-mini**: kappa 0.04 → kappa 0.37 *(first-hand)*
- **Stack:** models=gpt-4o-mini, Qwen3.6-27B, Claude Opus 4.7 | orchestration/RAG=Q-Gen, multi-model consensus, debate stage, final faithfulness judge, unanimity routing | enterprise=604,146-row SQLite table with 43 columns

## Playbook steps

- Measure judge agreement against human gold on both uniform-random and disagreement-enriched sets.
- Isolate the dominant failure mechanism before changing prompts or models.
- Run a prompt sweep and record over-flagging and under-flagging separately.
- Replace a weak judge with a calibrated stronger judge for routine traffic.
- Use unanimity routing with three strong decorrelated judges for high-stakes runs.
- Check whether ensembling helps with a disagreement-win diagnostic before deploying it.
- **Trap / anti-pattern:** Deploying an LLM-as-judge without measuring agreement with human annotators.
- **Trap / anti-pattern:** Assuming prompt tuning can close a judge calibration gap.
- **Trap / anti-pattern:** Pairing a weak judge with a strong judge and expecting improvement.
- **Trap / anti-pattern:** Treating a small head-to-head sample as proof of model parity.
- **Ask on scoping call:** What human gold set will define judge correctness?
- **Ask on scoping call:** Will evaluation include disagreement-enriched cases, not only random samples?
- **Ask on scoping call:** Which runs are high-stakes enough to require unanimity routing?
- **Ask on scoping call:** What per-call cost budget applies to routine versus high-stakes judging?

## Key takeaways

- A production judge can show near-zero agreement on hard cases while passing casual checks.

- A self-hosted open model can match a frontier judge on the measured sample at much lower cost.

- Ensembles help only when each member is individually well-calibrated.

- Prompt fixes can reduce one failure mode while creating the opposite failure mode.

## Evidence

**T2** — Named authors report a first-hand production audit with pre-registration and measured agreement.

## Source

[Haowei Liu, Hsin-Tai Wu, Yi Fang](https://arxiv.org/html/2609.30290) · SynCA Research · 2026-09-09
