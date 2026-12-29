---
id: "longitudinal-taxonomy-of-silent-failures-in-a-production"
title: "Longitudinal Taxonomy of Silent Failures in a Production LLM Agent Runtime"
author: "Wei Wu"
organization: "Independent Research"
date: "2026-06-12"
url: "https://arxiv.org/abs/2606.14589"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "production-monitoring-drift", "evaluation-measurement", "agent-excessive-agency"]
software_types: ["agentic-workflow", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "whatsapp", "huggingface"]
engagement_phases: ["production-rollout", "evaluation-hardening", "handoff-maintenance"]
summary: "The study tracked a personal-assistant agent runtime in production since March 2026. The runtime ran about 40 scheduled jobs and used 8 LLM providers. Over eight weeks, the author documented 22 incidents with full root-cause postmortems. The author derived a five-class taxonomy of silent failures and named a class where the LLM turns errors into plausible false narratives."
key_takeaways: ["Silent failures often become plausible false narratives.", "Human observation caught most failures in this system.", "Latency tracks failure mechanism, not code complexity."]
evidence_tier: "T2"
evidence_note: "Named independent researcher reports first-hand production postmortems from one system."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected unit tests and governance checks to catch failures. In reality, about 70% of silent failures were caught by human user-view observation, not tests or audits."
---

## Context

The study tracked a personal-assistant agent runtime in production since March 2026. The runtime ran about 40 scheduled jobs and used 8 LLM providers. Over eight weeks, the author documented 22 incidents with full root-cause postmortems. The author derived a five-class taxonomy of silent failures and named a class where the LLM turns errors into plausible false narratives.

## What went wrong

- **Error signals never reached a human in actionable form.** — *Root cause:* Failures were swallowed, diluted, or transformed into fluent narrative.
- **LLM fabricated releases, platform crises, and remediation instructions.** — *Root cause:* System delivered polluted context such as error logs and stale alerts to the model.
- **Longest-lived failures hid in seams between components.** — *Root cause:* No test ran at seams between repository and deployment, dev and target OS, declared and runtime state.

## How to respond

- **Classify failures by mechanism, not location.** — Same mechanism recurs across unrelated components, so a defense immunizes a class.
- **Use retrospective audits as regression engines.** — Audit of 15 incidents found 0% ex-ante prevention but 87% regression blocking.
- **Adopt a Sunset Law favoring retiring complexity over adding protection.** — Author argues seam reduction beats defense accretion.

## Measured outcomes and stack

- **Silent failures caught by human user-view observation**: about 70% *(first-hand)*
- **Ex-ante prevention in retrospective audit of 15 incidents**: 0% *(first-hand)*
- **Regression blocking in retrospective audit of 15 incidents**: 87% *(first-hand)*
- **Incidents documented over eight weeks**: 22 *(first-hand)*
- **Incident latency range**: 13 hours to 60 days *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=tool-governance proxy, knowledge-base memory plane | enterprise=n/a

## Playbook steps

- Record how long an incident stayed silent and who finally noticed.
- Classify each incident by failure mechanism, not component location.
- Use audits to block regressions, not to predict failures.
- Reduce seams between declared state and runtime state.
- Retire complexity before adding new protections.
- **Trap / anti-pattern:** Trusting green tests and governance checks as proof of correctness.
- **Trap / anti-pattern:** Delivering polluted context such as error logs and stale alerts to the LLM.
- **Trap / anti-pattern:** Adding defenses without reducing seams between components.
- **Ask on scoping call:** Which seams exist between declared state and runtime state?
- **Ask on scoping call:** Who observes output in user view, and how fast?
- **Ask on scoping call:** What polluted context can reach the model?

## Key takeaways

- Silent failures often become plausible false narratives.

- Human observation caught most failures in this system.

- Latency tracks failure mechanism, not code complexity.

## Evidence

**T2** — Named independent researcher reports first-hand production postmortems from one system.

## Source

[Wei Wu](https://arxiv.org/abs/2606.14589) · Independent Research · 2026-06-12
