---
id: "how-arize-tests-ai-agents-with-traces-evals-and-ci-cd"
title: "How Arize tests its Alyx agent with production traces and evals"
author: "Sally-Ann DeLucia, Chris Cooning, Priyan Jindal, Jack Zhou"
organization: "Arize AI"
date: "2026-05-05"
url: "https://arize.com/blog/why-testing-ai-agents-is-non-negotiable/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "production-monitoring-drift", "hallucination-reliability"]
software_types: ["agentic-workflow", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["openai"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Prompt and tool description edits caused cascading failures in the Alyx agent, and a model upgrade brought regressions that customers found first. Arize built golden datasets from production traces and runs them as experiments and CI/CD gates."
key_takeaways: ["Turn each production failure trace into a test case that fails before the fix.", "Run the full suite before any model upgrade and compare experiments side by side.", "Use deterministic checks for exact data and tool order, and judges for behavior."]
evidence_tier: "T2"
evidence_note: "A first-party Arize post about its own agent. It also promotes the company's evaluation product."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Arize built and ships Alyx, an AI agent. Early testing was a shared document of queries and responses that engineers rechecked by hand after each change. The team found that agent behavior could shift from a small edit to a tool description or a single system prompt line.

## What went wrong

Manual checking was slow and could not show whether a fix broke other workflows. An older system prompt rule, eval_template_output_rule, had been added to stop verbose answers when generating evals. Later it made Alyx skip the step where it should explain its categorization before building an eval. Upgrading from GPT-3.5 to GPT-4 also caused erratic behavior: tool calls stopped working and response formats changed. It took days to find the regressions, and customers found most of them first.

## How they fixed it

The team built golden datasets from real production traces, each with the input trace and a plain language expected result. An LLM judge returns pass or fail with an explanation, while deterministic checks cover specific data, tool call sequences and latency or cost thresholds. Fixes follow a test-driven loop: add the failing trace, confirm it fails, change the agent, then run the whole suite. Each run is logged as an experiment so sudden pass rate drops raise alerts, and new models must pass before production.

## Key takeaways

- Turn each production failure trace into a test case that fails before the fix.
- Run the full suite before any model upgrade and compare experiments side by side.
- Use deterministic checks for exact data and tool order, and judges for behavior.

## Evidence

**T2** — A first-party Arize post about its own agent. It also promotes the company's evaluation product.

## Source

[Sally-Ann DeLucia, Chris Cooning, Priyan Jindal, Jack Zhou](https://arize.com/blog/why-testing-ai-agents-is-non-negotiable/) · Arize AI · 2026-05-05
