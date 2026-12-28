---
id: "ai-agent-evaluation-pipeline-with-braintrust-and-github"
title: "AI Agent Evaluation Pipeline With Braintrust and GitHub Actions"
author: "ToolBrain team"
organization: "toolbrain.net"
date: "2026-05-18"
url: "https://toolbrain.net/blog/build-log-eval-pipeline-braintrust/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "production-monitoring-drift", "llm-as-judge-bias"]
software_types: ["customer-support-automation", "llm-evaluation-harness"]
platforms_used: ["braintrust", "github", "langchain", "openai", "anthropic-claude", "ollama"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The team built a CI/CD evaluation pipeline for a LangChain customer support agent. GitHub Actions ran 12 Braintrust scorers on every pull request. A quality gate blocked PRs that fell below scorer thresholds. Production traces could convert to test cases with one click."
key_takeaways: ["Automated gates catch regressions before deploy.", "Production traces grow test coverage without manual curation.", "Judge scorers need pinned versions and weekly calibration."]
evidence_tier: "T4"
evidence_note: "Vendor blog build log with named first-hand claims but no independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected manual happy-path testing to catch prompt and model changes. In reality, regressions took 2-3 support tickets and averaged 4.8 hours to diagnose and fix."
---

## Context

The team built a CI/CD evaluation pipeline for a LangChain customer support agent. GitHub Actions ran 12 Braintrust scorers on every pull request. A quality gate blocked PRs that fell below scorer thresholds. Production traces could convert to test cases with one click.

## What went wrong

- **LLM-as-a-judge hallucination scorer passed everything after scorer prompt update.** — *Root cause:* Judge model gpt-4o-mini followed degraded instruction and calibration changed.
- **CI timeout on large eval runs over 45 minutes.** — *Root cause:* Test dataset grew past 200 cases without parallel execution.
- **New order modification tool had zero test cases for 10 days.** — *Root cause:* Test dataset did not exercise new tool path.

## How to respond

- **Pinned judge model version and added weekly calibration check with known-hallucinated examples.** — Restored scorer calibration after prompt change. Trade-off: Requires about 2 hours per week for calibration review.
- **Added max_concurrency=8, batched eval into 3 groups, reduced CI set to 100 cases.** — Reduced PR check time so developers waited for results. Trade-off: Full 417-case set runs only in offline experiments.
- **Added coverage analyzer alerting when tool coverage drops below 80%.** — Flagged untested new tool path.

## Measured outcomes and stack

- **Regression catch rate**: ~30% → 94% *(vendor-claimed)*
- **Mean time to detect regression**: 4.8 hours → 11 minutes *(vendor-claimed)*
- **Iteration cycle**: 2-3 days → ~6 hours *(vendor-claimed)*
- **Test dataset size**: ~30 curated cases → 417 cases *(vendor-claimed)*
- **Weekly manual QA hours**: ~40 hours → ~12 hours *(vendor-claimed)*
- **Stack:** models=gpt-4o, Claude Sonnet, gpt-4o-mini | orchestration/RAG=LangChain, Braintrust Python SDK, GitHub Actions | enterprise=n/a

## Playbook steps

- Start with 30 high-leverage test cases.
- Run Braintrust scorers on every pull request via GitHub Actions.
- Block PRs below per-scorer thresholds.
- Convert low-scoring production traces to test cases.
- Pin model versions in eval configs.
- Run weekly calibration checks for LLM-as-a-judge scorers.
- **Trap / anti-pattern:** Building a 150-case dataset before pipeline runs.
- **Trap / anti-pattern:** Treating scorer calibration as one-time setup.
- **Trap / anti-pattern:** Allowing silent model updates in eval configs.
- **Trap / anti-pattern:** Merging PRs without waiting for long CI eval runs.
- **Ask on scoping call:** Which tools and ticket types need coverage first?
- **Ask on scoping call:** What thresholds define pass for accuracy, hallucination, and cost?
- **Ask on scoping call:** How many cases fit CI time limits?

## Key takeaways

- Automated gates catch regressions before deploy.

- Production traces grow test coverage without manual curation.

- Judge scorers need pinned versions and weekly calibration.

## Evidence

**T4** — Vendor blog build log with named first-hand claims but no independent verification.

## Source

[ToolBrain team](https://toolbrain.net/blog/build-log-eval-pipeline-braintrust/) · toolbrain.net · 2026-05-18
