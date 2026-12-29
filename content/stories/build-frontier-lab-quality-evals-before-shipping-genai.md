---
id: "build-frontier-lab-quality-evals-before-shipping-genai"
title: "Build Frontier-Lab Quality Evals Before Shipping GenAI Features"
author: "Daniel McKinnon"
organization: "exa.ai"
date: "2026-07-28"
url: "https://exa.ai/library/podcast/k785m6dvfmg/episode/nlf3l08s3gh"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability"]
software_types: ["llm-evaluation-harness"]
platforms_used: ["openai", "openai-gpt-4", "openai-codex", "anthropic-claude", "claude-code", "huggingface"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Daniel McKinnon argues an eval communicates what a GenAI product should do better than a detailed PRD. He defines an offline eval as a pre-baked set of prompts with answer keys and scoring. Teams should build a baseline eval near 50 percent, then ship only after offline performance predicts online user satisfaction."
key_takeaways: ["An eval is a trivia question set that defines expected model behavior.", "Offline evals are the best proxy for likely user satisfaction before shipping.", "A mid-range baseline eval gives the team a measurable target to improve."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, former Meta and Google PM, speaking first-hand about eval practice."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams assumed a detailed PRD could specify GenAI behavior and shipping to production would reveal quality. In practice, GenAI products do many varied tasks, so example-based offline evals reveal model, harness, or product gaps earlier."
---

## Context

Daniel McKinnon argues an eval communicates what a GenAI product should do better than a detailed PRD. He defines an offline eval as a pre-baked set of prompts with answer keys and scoring. Teams should build a baseline eval near 50 percent, then ship only after offline performance predicts online user satisfaction.



- **Other tools mentioned:** Llama Models

## What went wrong

- **PRDs cannot fully describe how a GenAI product should behave across many possible tasks.** — *Root cause:* GenAI products do far more varied work than previous products, and behavior is hard to specify in prose.
- **Offline eval performance does not always match online user satisfaction.** — *Root cause:* Offline sets are a proxy for real user traffic, not a guarantee.
- **Evals that are too easy or too hard give no useful signal.** — *Root cause:* A 100 percent score leaves no room to optimize; a 0 percent score does not show whether the task is possible with current models.

## How to respond

- **Define success from day zero as performance on an offline eval.** — The eval shows the engineering team the shape of work the model must do well. Trade-off: Requires domain knowledge to write realistic prompts and answer keys.
- **Start with a typical-size prompt set, run it through the model, and target about 50 percent baseline score.** — It leaves room to improve and confirms the task is possible with today's models. Trade-off: A mid-range baseline needs calibration work before the team can optimize.
- **Ship after offline success, then check online performance against offline expectations.** — It catches mismatches between proxy evals and real user satisfaction early in rollout. Trade-off: Online checks still require monitoring after release.

## Measured outcomes and stack

- **Target baseline offline eval score**: about 50% *(unverified)*
- **Stack:** models=n/a | orchestration/RAG=offline eval prompt sets with answer keys and scoring | enterprise=n/a

## Playbook steps

- Write a short product strategy and customer definition.
- Build an offline eval as a set of example prompts with answer keys and scoring.
- Run the set through the model and separate hard prompts from easy prompts.
- Calibrate the eval to a baseline near 50 percent.
- Give the eval to the engineering team and iterate on model, harness, or product.
- Ship only after offline performance is high enough, then compare online results.
- **Trap / anti-pattern:** Do not spend most of the PRD on behavior details that an eval can show by example.
- **Trap / anti-pattern:** Do not use a 100 percent eval; it leaves no room to optimize.
- **Trap / anti-pattern:** Do not use a 0 percent eval; it does not show whether the task is possible today.
- **Trap / anti-pattern:** Do not assume offline success guarantees online user satisfaction.
- **Ask on scoping call:** What does success look like for this GenAI feature, in example prompts?
- **Ask on scoping call:** What is a plausible correct answer and how will scoring work?
- **Ask on scoping call:** What baseline score shows the task is possible but still improvable?
- **Ask on scoping call:** How will online performance be compared with offline expectations?

## Key takeaways

- An eval is a trivia question set that defines expected model behavior.

- Offline evals are the best proxy for likely user satisfaction before shipping.

- A mid-range baseline eval gives the team a measurable target to improve.

## Evidence

**T3** — Named podcast guest, former Meta and Google PM, speaking first-hand about eval practice.

## Source

[Daniel McKinnon](https://exa.ai/library/podcast/k785m6dvfmg/episode/nlf3l08s3gh) · exa.ai · 2026-07-28
