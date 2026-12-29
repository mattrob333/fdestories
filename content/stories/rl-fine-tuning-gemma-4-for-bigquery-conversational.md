---
id: "rl-fine-tuning-gemma-4-for-bigquery-conversational"
title: "RL Fine-Tuning Gemma 4 for BigQuery Conversational Analytics"
author: "Sravan Bodapati, Shashwat Singh Jamwal, Ganesh Kumar Gella, Tianshu Bao, Weiren Yu"
organization: "developers.googleblog.com"
date: "2026-12-18"
url: "https://developers.googleblog.com/thinking-less-answering-faster-rl-fine-tuning-gemma-4-for-bigquery-conversational-analytics-with-tunix-on-tpus/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "hallucination-reliability", "evaluation-measurement"]
software_types: ["text-to-sql-analytics", "fine-tuning-mlops", "llm-evaluation-harness"]
platforms_used: ["google-gemini", "bigquery", "kubernetes", "vllm", "huggingface", "github"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Google teams used reinforcement learning to tune Gemma 4 31B for multi-turn BigQuery SQL analytics. The tuned model used fewer thinking tokens and fewer wasted turns. Accuracy improved while matched-hardware latency fell."
key_takeaways: ["Reward design mattered more than length pressure for efficiency.", "Asynchronous rollout kept TPUs busy during SQL waits.", "LoRA-only training reduced weight sync and memory cost.", "Fewer thinking tokens coincided with higher first-query solve rate."]
evidence_tier: "T4"
evidence_note: "Named Google authors on vendor blog; results from internal proxy workload."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected naive length penalties to cut cost. The penalties traded accuracy for brevity and failed. A two-pool reward kept correct answers ahead of fast wrong answers."
---

## Context

Google teams used reinforcement learning to tune Gemma 4 31B for multi-turn BigQuery SQL analytics. The tuned model used fewer thinking tokens and fewer wasted turns. Accuracy improved while matched-hardware latency fell.



- **Other tools mentioned:** Tunix, Gemma 4, Google Kubernetes Engine, Cloud TPU v6e Trillium

## What went wrong

- **Reasoning models generated thinking tokens before every tool call and verification step.** — *Root cause:* Verbose chains in multi-turn agent loop.
- **Naive length penalties reduced accuracy.** — *Root cause:* Model traded correctness for brevity.
- **Synchronous RL loop would leave TPUs idle while waiting for SQL results.** — *Root cause:* Agent must wait for each SQL result before continuing.

## How to respond

- **Used two-pool GRPO reward with Pool C for correct rollouts and Pool W for partial shaping.** — Pool C scores stayed above Pool W scores. Model could not gain by answering quickly and wrongly. Trade-off: Complex reward design required tuning to prevent gaming.
- **Ran training as three disaggregated GKE JobSets: rollout workers, trainer, and CPU orchestrator.** — Rollout workers executed SQL asynchronously on host CPU while TPUs kept generating. Trade-off: Added distributed orchestration complexity.
- **Trained only LoRA adapters with rank and alpha 64.** — Weight sync shipped only updated adapters. No second 31B copy was needed in HBM. Trade-off: Limited to adapter updates.

## Measured outcomes and stack

- **Mean thinking tokens**: -44.4% across both benchmarks *(vendor-claimed)*
- **Wasted non-tool LLM turns**: -75.4% on average *(vendor-claimed)*
- **Single-SQL Solve Rate**: 46.2% → 50.2% *(vendor-claimed)*
- **Multi-turn latency BIRD-dev**: 21.2 min → 15.6 min *(vendor-claimed)*
- **Exact Execution Accuracy BIRD-dev**: 55.53% → 58.01% *(vendor-claimed)*
- **Stack:** models=google/gemma-4-31B-it, Gemma-RLFT | orchestration/RAG=Tunix distributed RL runtime, GRPO, vLLM rollouts, execute_sql tool, submit_final_response tool | enterprise=BigQuery, SQLite local databases

## Playbook steps

- Cast the SQL agent as a multi-turn problem with execute_sql and submit_final_response tools.
- Score the full trajectory against verifiable SQL execution outcomes.
- Separate correct rollouts from partial rollouts in the reward pools.
- Keep correct-pool scores above partial-pool scores to block fast wrong answers.
- Run rollout, training, and orchestration as separate asynchronous jobs.
- Train LoRA adapters only and sync adapters to rollout workers.
- **Trap / anti-pattern:** Do not use naive length penalties alone. They trade accuracy for brevity.
- **Trap / anti-pattern:** Do not use a synchronous RL loop for tool-waiting agents. TPUs stay idle.
- **Trap / anti-pattern:** Do not treat decode-bound latency as production wall-clock gain. Live BigQuery time varies.
- **Ask on scoping call:** What SQL execution outcomes can verify each trajectory?
- **Ask on scoping call:** What counts as a wasted non-tool turn in your agent loop?
- **Ask on scoping call:** What concurrency and hardware will define matched latency tests?
- **Ask on scoping call:** Can you run proxy tasks on local databases without customer data?

## Key takeaways

- Reward design mattered more than length pressure for efficiency.

- Asynchronous rollout kept TPUs busy during SQL waits.

- LoRA-only training reduced weight sync and memory cost.

- Fewer thinking tokens coincided with higher first-query solve rate.

## Evidence

**T4** — Named Google authors on vendor blog; results from internal proxy workload.

## Source

[Sravan Bodapati, Shashwat Singh Jamwal, Ganesh Kumar Gella, Tianshu Bao, Weiren Yu](https://developers.googleblog.com/thinking-less-answering-faster-rl-fine-tuning-gemma-4-for-bigquery-conversational-analytics-with-tunix-on-tpus/) · developers.googleblog.com · 2026-12-18
