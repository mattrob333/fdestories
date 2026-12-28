---
id: "fiddler-llm-as-judge-production"
title: "A judge may prefer the first answer it sees"
author: "Fiddler Team"
organization: "Fiddler AI"
date: "2026-10-26"
url: "https://www.fiddler.ai/blog/llm-as-a-judge-production-costs-biases"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["llm-as-judge-bias", "evaluation-measurement", "latency-cost", "production-monitoring-drift"]
software_types: ["llm-evaluation-harness", "agentic-workflow"]
platforms_used: ["fiddler-ai", "openai", "anthropic-claude"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Fiddler reviews how language models compare candidate answers. A judge can reverse its preference when the same answers appear in the opposite order."
key_takeaways: ["Score both orderings and send inconsistent pairs for review.", "Compare the judge’s choices with independent human labels."]
evidence_tier: "T2"
evidence_note: "Fiddler reviews published experiments on ordering effects. Bias can vary with the grader and the task."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The post opens with a hypothetical production failure: a frontier-model judge wired to score every trace sends rubric, retrieved context and full response to an external API, the evaluation line exceeds the application's own LLM bill, and the scoring queue trails production. "Where the judge runs has become an architecture decision." The article synthesizes peer-reviewed sources — MT-Bench (Zheng et al.), G-Eval, Anthropic's agent-evaluation guidance, Hamel Husain's judge guidance, length-controlled AlpacaEval, self-preference research, Who&When failure attribution, and OpenTelemetry GenAI conventions — and applies them to judge design.

## What went wrong

- **Systematic biases.** Position bias (GPT-4 consistent verdicts on order swap in only 65.0% of cases, Claude-v1 23.8%), verbosity bias (a repetitive-list padding attack fooled Claude-v1 and GPT-3.5 91.3% of the time, GPT-4 8.7%), self-preference (GPT-4 recognizes its own text 73.5% of the time; self-recognition correlates with self-preference after fine-tuning).
- **The 85% mirage.** MT-Bench's headline 85% GPT-4/human agreement (vs. 81% human-human) excludes tie votes; with ties counted, GPT-4 falls to 66% and human-human to 63–67%. Both describe the same data.
- **Format-order damage.** In one study, 100% of GPT-3.5 Turbo JSON-mode responses put the answer key before the reason, stripping chain-of-thought: GSM8K accuracy fell from 75.99 to 49.25 under a JSON schema constraint.
- **Judge cost and latency.** A judge call pays input (rubric, anchors, context, response) and output (reasoning + JSON); pairwise doubles cost for the order swap; reasoning models add thinking time, so judges cannot sit on the response path.

## How to respond

- **Deterministic first.** Code checks for exact answers (tool name validity, argument schema, JSON well-formedness, DB state); LLM judges only for behavior like faithfulness or open-ended task completion.
- **Rubric discipline.** One criterion per judge with an explicit "Unknown" option; binary pass/fail first, additive scores built from yes/no checks; reasoning field before the verdict field; few-shot anchors sparingly and cached (few-shot raised position consistency 65.0% → 77.5% at 4x prompt cost, with similar human agreement).
- **Pairwise in both orders.** Disagreements recorded as ties — the conservative MT-Bench procedure.
- **Calibration on owned labels.** ~100 labeled examples per failure mode (below ~60, confidence intervals too wide), split between judge-tuning and judge-testing sets; chance-corrected agreement (Cohen's kappa) for binary labels; re-measure whenever judge model, prompt or feature changes.
- **Judge routing by cost.** A frontier model costs about two orders of magnitude more per token than a small model (OpenAI list prices); route 100% traffic to a small in-environment evaluator for narrow criteria (faithfulness, toxicity, PII, tool-argument validity), reserve the frontier judge for open-ended quality, prompt/model pairwise experiments and sampled audits.
- **Span-level scoring for agents.** Code checks on tool spans, LLM judges on LLM spans, outcome judge on agent spans, attached to spans (OpenTelemetry `gen_ai.evaluation.result`) — final-answer-only judging cannot attribute which tool call or retrieval step broke (Who&When: best method identified the responsible agent 53.5% of the time, the step only 14.2%).

## Playbook steps

1. Write the rubric as one criterion, binary first, reasoning before score.
2. Judge pairs twice, swapped; count disagreements as ties; state your tie convention whenever quoting agreement.
3. Never judge with the generating model; never run a model-selection experiment where a candidate is also the judge.
4. Calibrate on your own labeled set, split tune/test, and re-calibrate on every judge change.
5. Budget evaluation TCO: per-call cost × volume × order-swap, plus sampling risk and pipeline overhead.

## Key takeaways

- Research-synthesis post: the bias effect sizes are from cited peer-reviewed studies, not Fiddler experiments; the in-environment Centor Models positioning is vendor product framing.
- The most reusable facts are procedural: reasoning-before-verdict, both-orders pairwise, tie-excluded agreement reporting, and deterministic-first grading.
- Judge placement is an architecture decision: external frontier judges are async and sampled; full-traffic scoring needs a small in-environment evaluator.

## Evidence

**T2** — Fiddler reviews published experiments on ordering effects. Bias can vary with the grader and the task.

## Source

[Fiddler Team](https://www.fiddler.ai/blog/llm-as-a-judge-production-costs-biases) · Fiddler AI · 2026-10-26
