---
id: "17-decision-models-vs-6-llms-on-fixed-choice-tasks"
title: "17 Decision Models vs 6 LLMs on Fixed-Choice Tasks"
author: "Anatoly Zhidon"
organization: "exa.ai"
date: "2026-12-03"
url: "https://exa.ai/library/podcast/lh8wx2dzpns/episode/dpzyqh5fx7p"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["latency-cost", "evaluation-measurement", "hallucination-reliability"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["openai", "anthropic-claude", "google-gemini", "github"]
engagement_phases: ["evaluation-hardening", "prototype-poc"]
summary: "The guest tested 17 decision models against 6 chat LLMs on 4 fixed-choice tasks. Decision models led on accuracy, latency, and cost. Chat models produced more unresolved probability-vector failures."
key_takeaways: ["Dedicated decision models beat cheap chat LLMs on fixed-choice accuracy, latency, and cost in this test.", "Probability-vector format failures create an extra handling path for chat models.", "Use confidence thresholds and local tests, not benchmark averages alone."]
evidence_tier: "T3"
evidence_note: "Named podcast guest reports a first-hand benchmark with code and scores on GitHub."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected stronger chat baselines to match dedicated decision endpoints. Instead, cheap chat models scored far lower and Terra matched leaders at about 52 times SubQ cost."
---

## Context

The guest tested 17 decision models against 6 chat LLMs on 4 fixed-choice tasks. Decision models led on accuracy, latency, and cost. Chat models produced more unresolved probability-vector failures.



- **Other tools mentioned:** SubQ Snap 1.2, Bison 1, Mammoth 1, Liquid D1.2 Ultra, Perplexity Decider v1.3, DeepSeek V4.1 Flash, OpenRouter

## What went wrong

- **Chat models returned invalid or unresolved probability vectors.** — *Root cause:* JSON probability format failures in chat-model responses.
- **Headline accuracy hid task-level and confidence differences.** — *Root cause:* Full-suite mean weighted tasks equally and counted failures as wrong.
- **Leader accuracy differences were not statistically settled.** — *Root cause:* Uncertainty intervals overlapped for top models.

## How to respond

- **Use a dedicated decision model for fixed-choice steps and keep a fallback for low confidence.** — Decision endpoints completed the test with few unresolved failures and lower latency and cost. Trade-off: Requires a labeled local test before production use.
- **Apply a confidence threshold before acting, e.g. draft only when p(reply) >= 0.9.** — At 0.9, SubQ acted on 1,123 of 1,600 items with 97.9% correct. Trade-off: Threshold trades wasted drafts against missed issues.
- **Test priority tiers on paired samples before paying double price.** — Terra P50 fell 32% and Luna P50 fell 19% in paired samples. Trade-off: Fast-tier accuracy was not measured on full runs.

## Measured outcomes and stack

- **SubQ Snap 1.2 latency and cost**: 199 ms; $0.018 per thousand decisions *(first-hand)*
- **Terra cost vs SubQ**: About 52 times as much *(first-hand)*
- **Liquid D1.2 cost**: About $0.008 per thousand decisions *(first-hand)*
- **Stack:** models=SubQ Snap 1.2, Bison 1, Mammoth 1, Liquid D1.2 Ultra, GPT-6.1 Terra, Claude Haiku 5.5 | orchestration/RAG=Fixed-choice API returning probability vector | enterprise=n/a

## Playbook steps

- Define the fixed option list and return a probability vector, not generated text.
- Benchmark decision models and chat baselines on the same items.
- Count unresolved format failures as wrong in operational scores.
- Check calibration, latency, cost, repeat stability, and shuffled option order.
- Pick a model per job and set a confidence threshold from local labeled data.
- Route low-confidence cases to a stronger model or a human.
- **Trap / anti-pattern:** Do not choose between Bison and Mammoth on a small accuracy gap with overlapping intervals.
- **Trap / anti-pattern:** Do not extrapolate fast-tier latency to full-run accuracy without measuring it.
- **Trap / anti-pattern:** Do not rely on a high average; test confusable intents and expensive misroutes locally.
- **Ask on scoping call:** What fixed choices must the agent make at this step?
- **Ask on scoping call:** What labeled local examples exist for calibration and threshold tuning?
- **Ask on scoping call:** What is the cost of a wrong choice versus a wasted draft or missed item?
- **Ask on scoping call:** What fallback handles low confidence or invalid responses?

## Key takeaways

- Dedicated decision models beat cheap chat LLMs on fixed-choice accuracy, latency, and cost in this test.

- Probability-vector format failures create an extra handling path for chat models.

- Use confidence thresholds and local tests, not benchmark averages alone.

## Evidence

**T3** — Named podcast guest reports a first-hand benchmark with code and scores on GitHub.

## Source

[Anatoly Zhidon](https://exa.ai/library/podcast/lh8wx2dzpns/episode/dpzyqh5fx7p) · exa.ai · 2026-12-03
