---
id: "salesforce-agentic-testing-evolved-through-four-phases"
title: "Salesforce Agentic Testing Evolved Through Four Phases"
author: "John Liang"
organization: "Salesforce / TestMu AI"
date: "2026-09-05"
url: "https://www.testmuai.com/blog/salesforce-agentic-testing-phases/"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "latency-cost", "data-quality-silos", "workflow-orchestration"]
software_types: ["llm-evaluation-harness", "customer-support-automation"]
platforms_used: ["salesforce", "salesforce-agentforce", "mcp", "playwright"]
engagement_phases: ["evaluation-hardening", "production-rollout", "data-integration"]
summary: "Salesforce rebuilt Service Cloud agent testing in four phases. The team moved from step validation to representative customer scenarios, agent-to-agent voice tests, and packaged tooling. Deterministic tests remained in use alongside LLM judges and trace checks."
key_takeaways: ["Validate steps and outcomes, not responses alone.", "Make the test environment representative from the start.", "Use AI test agents to expand scenarios beyond manual testing.", "Put evaluations in CI/CD because accuracy fluctuates during development."]
evidence_tier: "T2"
evidence_note: "Named Salesforce engineering leader speaking first-hand at TestMu Conf 2026."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected internal lab scenarios to cover customer use. Real deployments exposed industry terms and multi-question inquiries the lab had not modelled."
---

## Context

Salesforce rebuilt Service Cloud agent testing in four phases. The team moved from step validation to representative customer scenarios, agent-to-agent voice tests, and packaged tooling. Deterministic tests remained in use alongside LLM judges and trace checks.



- **Other tools mentioned:** TestMu AI, LambdaTest

## What went wrong

- **Agents reported success without completing the underlying task.** — *Root cause:* Output-only checks did not confirm state changes or retrieved metrics.
- **Internal tests missed airline customer patterns.** — *Root cause:* Lab scenarios lacked industry terminology and multi-question emails.
- **Single-turn tests passed while full journeys failed.** — *Root cause:* A later turn could fail after an earlier turn succeeded.
- **Agents retrieved the wrong similar knowledge article.** — *Root cause:* Retrieval among similar documents remained weak despite grounding and prompts.

## How they fixed it

- **Validated each step, traces, retrieved metrics, and actual goal completion.** — Tests confirmed work was done, not only reported as done. Trade-off: Testing work doubled because task completion and conversation quality needed separate checks.
- **Built an agent-to-agent framework to generate dynamic voice scenarios and handoffs.** — Test agents followed developing intent and changed actions mid-conversation. Trade-off: Programmatic scenario generation could not cover accents, noise, frustration, and interruptions.
- **Simulated call volume and evaluated a sample in depth.** — The team could test scale without placing real phone calls. Trade-off: Sample evaluation did not replace full-volume checks.

## Measured outcomes and stack

- **Calls sampled for in-depth evaluation**: 50 to 60 *(first-hand)*
- **Simulated call volume example**: 5,000 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=agent-to-agent testing framework | enterprise=Salesforce Service Cloud, Salesforce Agentforce

## Playbook steps

- Keep deterministic assertions and add evaluations and agentic tests.
- Confirm state changes and retrieved metrics, not only agent responses.
- Build test scenarios from real customer deployments and industry language.
- Test full journeys across turns, not single turns.
- Use test agents to create voice variation and agent handoffs.
- Simulate load and compare accuracy and latency under pressure.
- **Trap / anti-pattern:** Treat a successful-sounding response as proof of success.
- **Trap / anti-pattern:** Replace deterministic assertions with an LLM judge.
- **Trap / anti-pattern:** Test only internally built scenarios before customer deployment.
- **Trap / anti-pattern:** Judge a journey by individual successful turns.
- **Ask on scoping call:** Which customer industries and terms will the agent face?
- **Ask on scoping call:** Can tests confirm the underlying record or booking changed?
- **Ask on scoping call:** Does the journey require handoffs between agents?
- **Ask on scoping call:** What voice variables must tests cover?
- **Ask on scoping call:** How many calls must run concurrently under load?

## Key takeaways

- Validate steps and outcomes, not responses alone.

- Make the test environment representative from the start.

- Use AI test agents to expand scenarios beyond manual testing.

- Put evaluations in CI/CD because accuracy fluctuates during development.

## Evidence

**T2** — Named Salesforce engineering leader speaking first-hand at TestMu Conf 2026.

## Source

[John Liang](https://www.testmuai.com/blog/salesforce-agentic-testing-phases/) · Salesforce / TestMu AI · 2026-09-05
