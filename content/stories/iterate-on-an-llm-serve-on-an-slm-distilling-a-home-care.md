---
id: "iterate-on-an-llm-serve-on-an-slm-distilling-a-home-care"
title: "Iterate on an LLM, Serve on an SLM: Distilling a Home-Care Scheduling Agent"
author: "Keegan Wang"
organization: "Carnegie Mellon University"
date: "2026-10-10"
url: "https://arxiv.org/abs/2610.14576"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["latency-cost", "evaluation-measurement", "model-capability-gaps"]
software_types: ["agentic-workflow", "fine-tuning-mlops", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout", "evaluation-hardening"]
summary: "The team iterated a home-care scheduling agent in prompt space on a frontier model. They recorded production decisions and distilled them into a small model with supervised fine-tuning. The tuned 8B model matched recorded decisions more consistently than the teacher and ran faster."
key_takeaways: ["Prompt iteration is faster than retraining while behavior is still changing.", "Recorded production decisions provide better distillation data than synthetic imitations.", "A distilled SLM can be more consistent than its teacher.", "Gate promotion on noise floor and blinded human evaluation, not agreement alone."]
evidence_tier: "T5"
evidence_note: "arXiv preprint with first-hand reported experiments; not peer-reviewed."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected zero-shot small models to handle narrow production tasks and retraining to support iteration. Zero-shot models failed, and retraining for each change was too slow. Prompt iteration on the frontier model converged first, then distillation worked."
---

## Context

The team iterated a home-care scheduling agent in prompt space on a frontier model. They recorded production decisions and distilled them into a small model with supervised fine-tuning. The tuned 8B model matched recorded decisions more consistently than the teacher and ran faster.



- **Other tools mentioned:** GPT-5.4-nano, Qwen3-8B, Qwen3-4B, LoRA

## What went wrong

- **Zero-shot small models failed narrow production tasks.** — *Root cause:* Base 8B produced malformed outputs in 23% of scored cases.
- **Retraining for every behavior change was too slow.** — *Root cause:* Fine-tuning cycles took days or weeks versus minutes for prompt changes.
- **Early agent approved only 2 of 49 candidates.** — *Root cause:* Soft profile tags acted as vetoes.
- **Teacher was inconsistent on its own recorded prompts.** — *Root cause:* Re-run self-agreement was only 72.7%.

## How they fixed it

- **Develop behavior in prompt space on the frontier model with live traffic feedback.** — A one-line prompt change moved approvals from 2 to 40 in the same pool. Trade-off: Frontier inference cost stays high during iteration.
- **Record production decisions, then distill recorded behavior into an SLM with LoRA SFT.** — Tuned 8B reached 0.913 agreement on held-out recorded decisions. Trade-off: Requires converged behavior and a recorded decision store before training.
- **Gate the distilled model on teacher self-agreement noise floor plus blinded human evaluation.** — Blinded professional scheduler sided with the student 48-29 on disagreements. Trade-off: Adds human evaluation effort before serving.

## Measured outcomes and stack

- **Tuned 8B agreement with recorded decisions**: 0.913 *(unverified)*
- **Teacher self-agreement on own recorded prompts**: 72.7% *(unverified)*
- **Median latency, tuned 8B vs teacher**: 7.1 s → 2.9 s *(unverified)*
- **Blinded scheduler preference on disagreements**: student 48-29 *(unverified)*
- **Approvals after one-line prompt change**: 2 of 49 → 40 *(unverified)*
- **Training corpus size**: 11.6k recorded production decisions *(unverified)*
- **Stack:** models=GPT-5.4-nano, Qwen3-8B, Qwen3-4B | orchestration/RAG=fan-out agent per caregiver-shift pair, decision store with byte-exact replay | enterprise=n/a

## Playbook steps

- Decompose agent work into narrow, repetitive subtasks.
- Iterate prompts, skills, and tools on a frontier model with live feedback.
- Record every production decision and trace in a decision store.
- Freeze behavior only after convergence.
- Distill recorded production decisions into an SLM with LoRA SFT.
- Replay held-out prompts byte-exact and gate on teacher noise floor and blinded human review.
- **Trap / anti-pattern:** Do not deploy zero-shot small models on narrow production tasks without testing malformed-output rate.
- **Trap / anti-pattern:** Do not retrain for every behavior change during iteration.
- **Trap / anti-pattern:** Do not distill synthetic imitations instead of recorded production behavior.
- **Trap / anti-pattern:** Do not judge a student only against a noisy teacher without a self-agreement floor.
- **Ask on scoping call:** Can the task be decomposed into narrow yes/no or function-call decisions?
- **Ask on scoping call:** Do you have live traffic feedback during prompt iteration?
- **Ask on scoping call:** Can you record production decisions for later distillation?
- **Ask on scoping call:** What is the teacher self-agreement noise floor?
- **Ask on scoping call:** What false-approve and false-reject rates are acceptable?

## Key takeaways

- Prompt iteration is faster than retraining while behavior is still changing.

- Recorded production decisions provide better distillation data than synthetic imitations.

- A distilled SLM can be more consistent than its teacher.

- Gate promotion on noise floor and blinded human evaluation, not agreement alone.

## Evidence

**T5** — arXiv preprint with first-hand reported experiments; not peer-reviewed.

## Source

[Keegan Wang](https://arxiv.org/abs/2610.14576) · Carnegie Mellon University · 2026-10-10
