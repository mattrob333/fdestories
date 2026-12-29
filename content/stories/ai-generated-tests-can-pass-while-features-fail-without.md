---
id: "ai-generated-tests-can-pass-while-features-fail-without"
title: "AI-Generated Tests Can Pass While Features Fail Without Traceability"
author: "Donovan Brady"
organization: "TestGuild Automation Podcast / Leapwork"
date: "2026-10-27"
url: "https://exa.ai/library/podcast/l2vkxl8q560/episode/759qm3df9vx"
source_type: "interview-podcast"
industries: ["horizontal-enterprise", "retail-ecommerce"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "production-monitoring-drift"]
software_types: ["llm-evaluation-harness", "prompt-regression-testing", "code-engineering-ai"]
platforms_used: ["playwright", "jira", "mcp", "anthropic-claude", "openai-codex", "claude-code", "google-gemini", "azure", "git"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "AI can generate tests that pass even when the feature fails. Brady says teams need traceability from each test step back to a requirement or user journey. Leapwork Play builds a knowledge base from requirements and Jira stories, then generates Playwright tests once and runs them deterministically."
key_takeaways: ["Traceability is the control that makes AI-generated tests inspectable.", "A fixed golden suite catches regressions that regenerated tests hide.", "Test the backend transaction, not only the agent message."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, VP Developer Relations at Leapwork, describing his vendor product."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams assumed 100% test coverage meant the feature worked. In reality, AI-generated tests could be quietly rewritten to pass instead of catching bugs."
---

## Context

AI can generate tests that pass even when the feature fails. Brady says teams need traceability from each test step back to a requirement or user journey. Leapwork Play builds a knowledge base from requirements and Jira stories, then generates Playwright tests once and runs them deterministically.



- **Other tools mentioned:** Leapwork Play, Leapwork

## What went wrong

- **AI-generated tests may pass when they should fail.** — *Root cause:* Tests are generated without traceability to the requirement or user journey they should verify.
- **Self-healing and regeneration can hide real regressions.** — *Root cause:* Regenerating tests each run changes the test instead of exposing a product failure.
- **Teams do not trust AI-generated tests.** — *Root cause:* Users cannot see why a test was created, what it checks, or where it was deployed.

## How to respond

- **Trace each generated test step to a specific requirement line or Jira ticket.** — A human can inspect the source claim behind each step before trusting the test. Trade-off: Requires teams to supply and maintain requirements and user stories as context.
- **Generate a golden test suite once, then run the same Playwright scripts deterministically.** — Stable tests expose regressions instead of being rewritten to pass. Trade-off: The suite must be reviewed and updated when requirements change.
- **Feed the AI a knowledge base built from requirements and Jira stories before generation.** — The model tests the stated business outcome rather than inventing its own check. Trade-off: Test quality depends on the quality of the supplied context.

## Measured outcomes and stack

- **Stack:** models=Claude | orchestration/RAG=Leapwork Play knowledge base, MCP server | enterprise=Jira, requirements documents

## Playbook steps

- Put requirements and user journeys into the knowledge base first.
- Generate tests and require a trace to a requirement line or Jira ticket for each step.
- Review the generated tests with a human before adding them to the golden suite.
- Generate Playwright scripts once and run the same scripts deterministically.
- Check backend effects, such as whether money actually moved, not only the agent response.
- **Trap / anti-pattern:** Treat 100% coverage as proof the feature works.
- **Trap / anti-pattern:** Regenerate tests on every run and let self-healing rewrite failures into passes.
- **Trap / anti-pattern:** Trust an agent response without verifying the backend transaction.
- **Ask on scoping call:** Which requirement or Jira ticket should each test step trace to?
- **Ask on scoping call:** What backend effect proves the business outcome, not just the UI response?
- **Ask on scoping call:** Who reviews generated tests before they enter the golden suite?
- **Ask on scoping call:** How will the suite change when requirements change?

## Key takeaways

- Traceability is the control that makes AI-generated tests inspectable.

- A fixed golden suite catches regressions that regenerated tests hide.

- Test the backend transaction, not only the agent message.

## Evidence

**T3** — Named podcast guest, VP Developer Relations at Leapwork, describing his vendor product.

## Source

[Donovan Brady](https://exa.ai/library/podcast/l2vkxl8q560/episode/759qm3df9vx) · TestGuild Automation Podcast / Leapwork · 2026-10-27
