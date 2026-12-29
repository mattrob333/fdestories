---
id: "performance-drift-from-model-switching-in-multi-turn-llm"
title: "Performance Drift from Model Switching in Multi-Turn LLM Systems"
author: "Raad Khraishi, Iman Zafar, Katie Myles, Greig A. Cowan"
organization: "NatWest AI Research / University College London"
date: "2026-03-03"
url: "https://arxiv.org/abs/2603.03111"
source_type: "research-paper"
industries: ["financial-services", "horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "evaluation-measurement", "model-capability-gaps"]
software_types: ["llm-evaluation-harness", "model-routing"]
platforms_used: ["openai", "anthropic-claude", "google-gemini", "github", "huggingface"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The paper measures drift when one model continues a multi-turn dialogue started by another model. A single final-turn handoff changed Multi-IF strict success by -8 to +13 percentage points. The same handoff changed CoQA F1 by about +/-4 points. Drift was directional and not predicted by single-model scores."
key_takeaways: ["A single-turn model handoff can cause significant directional drift.", "Drift size can match the gap between common model tiers.", "Prefix influence and suffix susceptibility explain about 70% of drift variance."]
evidence_tier: "T1"
evidence_note: "Independent university and bank research preprint accepted at ICLR 2026 CAO Workshop."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams may assume a model switch only changes the next model output. The study found the foreign dialogue prefix caused significant, directional drift even on the final turn."
---

## Context

The paper measures drift when one model continues a multi-turn dialogue started by another model. A single final-turn handoff changed Multi-IF strict success by -8 to +13 percentage points. The same handoff changed CoQA F1 by about +/-4 points. Drift was directional and not predicted by single-model scores.



- **Other tools mentioned:** DeepSeek V3.2, Qwen 2.5 72B Instruct, CoQA, Multi-IF

## What went wrong

- **Model handoffs create context mismatch for the suffix model.** — *Root cause:* The suffix model conditions on a dialogue prefix authored by a different model.
- **Single-model benchmarks miss handoff-induced drift.** — *Root cause:* Benchmarks do not test continuation from another model's dialogue history.
- **Some suffix models degrade under nearly any non-self history.** — *Root cause:* Systematic suffix susceptibility to foreign prefixes.

## How to respond

- **Run a prefix model for early turns and a suffix model for the final turn.** — Paired comparison against a no-switch baseline isolates handoff effect from episode variance. Trade-off: Requires testing ordered model pairs, not only single models.
- **Decompose drift into prefix influence and suffix susceptibility terms.** — The two terms accounted for about 70% of variance across benchmarks. Trade-off: Compressed model explains most, not all, variance.

## Measured outcomes and stack

- **Multi-IF strict success rate swing from single-turn handoff**: -8 to +13 percentage points *(independent)*
- **CoQA absolute F1 swing from single-turn handoff**: +/- 4 absolute F1 *(independent)*
- **Variance explained by prefix influence and suffix susceptibility**: ~70% *(independent)*
- **CoQA off-diagonal switches significant at 95%**: 22% (16/72) *(independent)*
- **Multi-IF off-diagonal switches significant at 95%**: 25% (18/72) *(independent)*
- **Stack:** models=GPT-5-nano, GPT-5-mini, GPT-5.2, Gemini 3 Flash, Gemini 2.5 Flash, Claude Haiku 4.5 | orchestration/RAG=Switch-matrix benchmark, Paired episode-level bootstrap confidence intervals | enterprise=n/a

## Playbook steps

- Define ordered prefix to suffix model pairs for each production handoff path.
- Run each pair with the prefix model on early turns and the suffix model on the final turn.
- Compare each switch cell against a no-switch baseline with paired bootstrap intervals.
- Flag suffix models that degrade under foreign prefixes and prefix models with high influence.
- Monitor prefix influence and suffix susceptibility for compressed handoff risk checks.
- **Trap / anti-pattern:** Assume a stronger single-model score predicts safe handoff behavior.
- **Trap / anti-pattern:** Test only self-history continuations and miss foreign-prefix drift.
- **Trap / anti-pattern:** Treat handoff effects as symmetric between model pairs.
- **Ask on scoping call:** Which model pairs can switch mid-interaction in production?
- **Ask on scoping call:** Does the suffix model degrade under foreign prefixes on your tasks?
- **Ask on scoping call:** What final-turn metric defines acceptable drift for your use case?

## Key takeaways

- A single-turn model handoff can cause significant directional drift.

- Drift size can match the gap between common model tiers.

- Prefix influence and suffix susceptibility explain about 70% of drift variance.

## Evidence

**T1** — Independent university and bank research preprint accepted at ICLR 2026 CAO Workshop.

## Source

[Raad Khraishi, Iman Zafar, Katie Myles, Greig A. Cowan](https://arxiv.org/abs/2603.03111) · NatWest AI Research / University College London · 2026-03-03
