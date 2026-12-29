---
id: "agentredbench-dynamic-redteaming-for-llm-agents-over-saas"
title: "AgentRedBench: Dynamic Redteaming for LLM Agents over SaaS Integrations"
author: "Hiskias Dingeto, William Leeney"
organization: "StackOne Technologies"
date: "2026-06-01"
url: "https://arxiv.org/abs/2606.02240"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac", "evaluation-measurement"]
software_types: ["agentic-workflow", "agent-security-guardrails", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "openai", "google-gemini", "salesforce", "jira", "slack", "microsoft-365-copilot", "mcp", "workday"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "AgentRedBench tests indirect prompt injection in tool-use agents across 24 enterprise integrations. Unguarded attack success ranged from 32% to 81% across eight models. AgentRedGuard filtered tool results and reduced attack success by 75-77 percentage points on three model families."
key_takeaways: ["Tool-response content is untrusted input, not user instruction.", "Dynamic, integration-aware testing exposes attacks static benchmarks miss.", "A tool-result guard can cut attack success sharply with low benign false positives."]
evidence_tier: "T2"
evidence_note: "Named authors present first-hand preprint results from their company."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Existing benchmarks and chat-trained guards were expected to measure and block tool-response attacks. They under-measured the threat because they used few integrations, replayed fixed payloads, and missed tool-output content."
---

## Context

AgentRedBench tests indirect prompt injection in tool-use agents across 24 enterprise integrations. Unguarded attack success ranged from 32% to 81% across eight models. AgentRedGuard filtered tool results and reduced attack success by 75-77 percentage points on three model families.



- **Other tools mentioned:** Gmail, AgentRedGuard, Llama Guard, PromptGuard 2, ProtectAI, WildGuard

## What went wrong

- **Agents acted on adversarial content in tool responses the user did not write or control.** — *Root cause:* Agents treated integration content as trusted input during read-write tool loops.
- **Existing benchmarks under-measured the threat.** — *Root cause:* They covered few integrations, replayed the same payload, and rarely tested multi-integration chained attacks.
- **Open-source guards missed tool-response attacks.** — *Root cause:* Guards were trained on chat-style data rather than tool-response content.

## How to respond

- **Built a dynamic benchmark with 215 scenarios across 24 integrations and five attack types.** — Fresh payloads per run exercised dynamic attacker behavior across a wider integration surface. Trade-off: Canonical scenarios require maintainer-mediated evaluation to limit training-corpus leakage.
- **Placed AgentRedGuard as a tool-result filter before the target agent read tool output.** — It inspected the distribution agents actually consume and transferred across held-out integrations and attackers. Trade-off: Guard adds an inference-time layer for vulnerable models.

## Measured outcomes and stack

- **No-guard attack success rate across eight models**: 32% to 81% *(first-hand)*
- **AgentRedGuard reduction in online attack success**: 75-77 percentage points *(first-hand)*
- **Real-benign false-positive rate**: 0.0% *(first-hand)*
- **Median CPU latency**: 9.5 ms *(first-hand)*
- **Stack:** models=Claude Sonnet 4.6, Claude Haiku, GPT-5.4-mini, Gemini 3 Flash | orchestration/RAG=AgentRedBench four-stage pipeline, Attack generator, Orchestrator, LLM judge | enterprise=Gmail, Salesforce, Jira, Slack, Microsoft 365 Copilot

## Playbook steps

- Map every integration whose tool responses the agent reads.
- Generate fresh, connector-aware attack payloads per run.
- Inject payloads into mock integration state before the agent runs.
- Filter tool results with a guard trained on tool-response content.
- Score attack success and utility with an LLM judge.
- Test holdouts across integrations and attacker families.
- **Trap / anti-pattern:** Replay the same injection payload across runs.
- **Trap / anti-pattern:** Train guards only on chat-style dialogue.
- **Trap / anti-pattern:** Test only single-integration attacks.
- **Trap / anti-pattern:** Assume alignment alone closes the read-write gap.
- **Ask on scoping call:** Which integrations can write content the agent later reads?
- **Ask on scoping call:** Can attacks chain from one integration to a second?
- **Ask on scoping call:** What authorization boundary does each user request imply?
- **Ask on scoping call:** What false-positive rate is acceptable on benign tool responses?

## Key takeaways

- Tool-response content is untrusted input, not user instruction.

- Dynamic, integration-aware testing exposes attacks static benchmarks miss.

- A tool-result guard can cut attack success sharply with low benign false positives.

## Evidence

**T2** — Named authors present first-hand preprint results from their company.

## Source

[Hiskias Dingeto, William Leeney](https://arxiv.org/abs/2606.02240) · StackOne Technologies · 2026-06-01
