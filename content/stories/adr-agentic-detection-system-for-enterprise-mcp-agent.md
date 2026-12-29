---
id: "adr-agentic-detection-system-for-enterprise-mcp-agent"
title: "ADR: Agentic Detection System for Enterprise MCP Agent Security at Uber"
author: "Chenning Li, Pan Hu, Justin Xu, Baris Ozbas, Olivia Liu, Caroline Van, Manxue Li, Wei Zhou, Mohammad Alizadeh, Pengyu Zhang, KK Sriramadhesikan, Ming Zhang"
organization: "arxiv.org"
date: "2026-05-17"
url: "https://arxiv.org/abs/2605.17380"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac", "latency-cost", "evaluation-measurement"]
software_types: ["agent-security-guardrails", "llm-evaluation-harness"]
platforms_used: ["mcp", "openai", "anthropic-claude", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "security-governance"]
summary: "ADR secures AI agents that use the Model Context Protocol. The system collects agent telemetry, runs pre-deployment red teaming, and uses two-tier online detection. Uber ran ADR in production for over ten months across more than 7,200 hosts."
key_takeaways: ["Agent security needs reasoning and prompt telemetry, not only file and network events.", "Two-tier detection balances cost and context-aware reasoning.", "Precision matters more than recall for production viability when false alarms trigger incident response."]
evidence_tier: "T2"
evidence_note: "Named authors report first-hand Uber production deployment in a preprint."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected existing EDR tools and static rules to secure agents. Those tools missed agent reasoning and prompts, and static rules failed to generalize across attack types."
---

## Context

ADR secures AI agents that use the Model Context Protocol. The system collects agent telemetry, runs pre-deployment red teaming, and uses two-tier online detection. Uber ran ADR in production for over ten months across more than 7,200 hosts.



- **Other tools mentioned:** ADR Sensor, ADR Explorer, ADR Detector, ADR-Bench, AgentDojo, ALRPHFS, GuardAgent, LlamaFirewall

## What went wrong

- **EDR tools see file writes but not agent reasoning, prompts, or causal chains linking intent to execution.** — *Root cause:* EDR was built for endpoints, not agent decision traces.
- **Static defenses constrained by pre-defined rules fail to generalize across diverse attack techniques.** — *Root cause:* Rule sets do not cover prompt injection, tool manipulation, and credential exfiltration variants.
- **LLM-based inference is prohibitively expensive at scale.** — *Root cause:* Full LLM reasoning for every session does not scale for online detection.

## How to respond

- **Built ADR Sensor for high-fidelity agentic telemetry.** — Sensor captures prompts, reasoning steps, and intent-to-execution chains that EDR misses.
- **Built ADR Explorer for systematic pre-deployment red teaming and hard-example generation.** — Explorer creates hard examples before deployment to improve generalization.
- **Built ADR Detector with fast triage plus context-aware reasoning in two tiers.** — Fast triage controls cost while second tier adds context for ambiguous cases. Trade-off: Two tiers add complexity versus single-pass detection.

## Measured outcomes and stack

- **Unique hosts**: over 7,200 unique hosts *(first-hand)*
- **Agent sessions daily**: over 10,000 agent sessions daily *(first-hand)*
- **Shift-left prevention precision**: 97.2% precision, 206 detected credentials *(first-hand)*
- **ADR-Bench attack detection**: 67% of attacks, zero false positives *(first-hand)*
- **ADR-Bench F1 vs baselines**: 2-4x higher F1-score *(first-hand)*
- **AgentDojo false alarms**: three false alarms out of 93 tasks, all attacks detected *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=MCP Host, MCP Servers, ADR Sensor, ADR Explorer, ADR Detector | enterprise=n/a

## Playbook steps

- Collect agent telemetry including prompts, reasoning, and tool calls.
- Run pre-deployment red teaming to generate hard examples.
- Apply fast triage first, then context-aware reasoning for flagged sessions.
- Prioritize precision to avoid expensive false incident response.
- Use production findings to build a shift-left prevention layer.
- **Trap / anti-pattern:** Rely on EDR alone for agent security.
- **Trap / anti-pattern:** Rely on static pre-defined rules for diverse agentic attacks.
- **Trap / anti-pattern:** Use full LLM inference for every session at scale.
- **Trap / anti-pattern:** Accept high false positive rates in production detection.
- **Ask on scoping call:** Which MCP hosts and servers must the sensor cover?
- **Ask on scoping call:** What telemetry can the host expose without breaking agent workflows?
- **Ask on scoping call:** What precision level is required before blocking actions?
- **Ask on scoping call:** What attack techniques must red teaming cover?

## Key takeaways

- Agent security needs reasoning and prompt telemetry, not only file and network events.

- Two-tier detection balances cost and context-aware reasoning.

- Precision matters more than recall for production viability when false alarms trigger incident response.

## Evidence

**T2** — Named authors report first-hand Uber production deployment in a preprint.

## Source

[Chenning Li, Pan Hu, Justin Xu, Baris Ozbas, Olivia Liu, Caroline Van, Manxue Li, Wei Zhou, Mohammad Alizadeh, Pengyu Zhang, KK Sriramadhesikan, Ming Zhang](https://arxiv.org/abs/2605.17380) · arxiv.org · 2026-05-17
