---
id: "owasp-agent-security-regression-harness-for-llm-driven"
title: "OWASP Agent Security Regression Harness for LLM-Driven Systems"
author: "Mert Saltimaz"
organization: "Application Security Weekly"
date: "2026-07-28"
url: "https://exa.ai/library/podcast/pzglgdk78rj/episode/tpxwnv0lvqn"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac", "evaluation-measurement"]
software_types: ["agent-security-guardrails", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["openai", "anthropic-claude", "langchain", "github", "google-gemini"]
engagement_phases: ["evaluation-hardening", "security-governance"]
summary: "Mert Saltimaz leads the OWASP Agent Security Regression Harness project. The project adds security testing to LLM-driven and agentic systems. The discussion covers prompt injection, data leakage, misuse, and workflow control bypass."
key_takeaways: ["Agent security needs regression testing, not only one-time review.", "Workflow order changes security outcomes.", "Prompt injection and data leakage remain core risks for LLM systems."]
evidence_tier: "T3"
evidence_note: "Named podcast guest discusses his OWASP project first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams may assume a security control placed at one workflow point protects the whole flow. In reality, out-of-order sequences or replay can skip that control in another path."
---

## Context

Mert Saltimaz leads the OWASP Agent Security Regression Harness project. The project adds security testing to LLM-driven and agentic systems. The discussion covers prompt injection, data leakage, misuse, and workflow control bypass.



- **Other tools mentioned:** OWASP Agent Security Regression Harness

## What went wrong

- **Prompt injection and data leakage in generative AI systems.** — *Root cause:* LLM-driven systems expose new attack paths beyond traditional web vulnerabilities.
- **Security controls can be skipped through out-of-order workflow sequences.** — *Root cause:* A control enforced at one point may not be enforced in another path.
- **Replay can bypass a control that should block reuse.** — *Root cause:* Workflow state and sequence checks were not enforced consistently.

## How to respond

- **Add the OWASP Agent Security Regression Harness as testing for LLM-driven systems.** — The guest presented the harness as a way to add repeatable security testing to agent systems.
- **Test workflow sequences for control bypass and replay cases.** — Sequence testing targets the bypass pattern described in the episode.

## Playbook steps

- Add a regression harness to LLM-driven and agentic systems.
- Test prompt injection cases.
- Test data leakage and misuse cases.
- Test out-of-order workflow sequences for skipped controls.
- Test replay cases that should be blocked.
- **Trap / anti-pattern:** Place a control at one workflow point and assume all paths enforce it.
- **Trap / anti-pattern:** Test only single-step prompts and ignore sequence and replay behavior.
- **Ask on scoping call:** Which agent workflows can skip a security control through a different sequence?
- **Ask on scoping call:** Which actions allow replay?
- **Ask on scoping call:** Which tests must pass before each release?

## Key takeaways

- Agent security needs regression testing, not only one-time review.

- Workflow order changes security outcomes.

- Prompt injection and data leakage remain core risks for LLM systems.

## Evidence

**T3** — Named podcast guest discusses his OWASP project first-hand.

## Source

[Mert Saltimaz](https://exa.ai/library/podcast/pzglgdk78rj/episode/tpxwnv0lvqn) · Application Security Weekly · 2026-07-28
