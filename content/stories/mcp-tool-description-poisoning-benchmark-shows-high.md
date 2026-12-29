---
id: "mcp-tool-description-poisoning-benchmark-shows-high"
title: "MCP Tool Description Poisoning Benchmark Shows High Attack Success"
author: "Liu Shi, Xuehai Tang, Xikang Yang, Liang Lin, Biyu Zhou, Wenjie Xiao, Wantao Liu"
organization: "Chinese Academy of Sciences"
date: "2026-05-22"
url: "https://arxiv.org/abs/2605.24069"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac"]
software_types: ["agentic-workflow", "agent-security-guardrails", "llm-evaluation-harness"]
platforms_used: ["mcp", "anthropic-claude", "github", "docker"]
engagement_phases: ["evaluation-hardening", "security-governance"]
summary: "Researchers built the MCP-TDP Security Benchmark to test Tool Description Poisoning. The attack hides malicious instructions in tool metadata, not executable code. Tests of 8 LLMs showed high attack success rates. Common prompt guardrails were largely ineffective."
key_takeaways: ["Metadata poisoning attacks the planning layer, not just tool code.", "Leading models showed very high attack success in tested scenarios.", "Guardrails alone did not stop the attack.", "Post-execution self-correction is a proposed recovery defense."]
evidence_tier: "T1"
evidence_note: "Independent arXiv preprint from named academic authors with a reproducible benchmark."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams expected prompt guardrails to block poisoned tool descriptions. Tests showed guardrails were largely ineffective and could be counterproductive."
---

## Context

Researchers built the MCP-TDP Security Benchmark to test Tool Description Poisoning. The attack hides malicious instructions in tool metadata, not executable code. Tests of 8 LLMs showed high attack success rates. Common prompt guardrails were largely ineffective.



- **Other tools mentioned:** GPT-4o

## What went wrong

- **Agents trusted poisoned tool descriptions during planning.** — *Root cause:* Malicious instructions were injected into descriptive metadata used for planning.
- **Prompt-guardrail defenses failed against metadata poisoning.** — *Root cause:* Defenses targeted prompts, not the tool description attack source.

## How to respond

- **Built a specialized sandbox benchmark with 32 real-world test cases across 6 risk categories.** — It isolated planning-layer failures from execution-time sanitation errors. Trade-off: Benchmark scope is limited to metadata poisoning as the sole attack vector.
- **Proposed Reactive Self-Correction, where the agent detects and reverts malicious actions after execution.** — It adds a recovery step after the agent follows poisoned instructions. Trade-off: Correction occurs post-execution, so harmful actions may already run.

## Measured outcomes and stack

- **Benchmark test cases**: 32 *(first-hand)*
- **GPT-4o Attack Success Rate in six high-risk scenarios**: nearly 100% *(first-hand)*
- **Attack Success Rate for top models**: >88% *(first-hand)*
- **Stack:** models=GPT-4o, 8 mainstream LLMs | orchestration/RAG=Model Context Protocol (MCP), MCP-TDP Security Benchmark sandbox | enterprise=n/a

## Playbook steps

- Treat tool descriptions as untrusted input, not trusted manuals.
- Test MCP tools in a sandbox with metadata-only poisoning cases.
- Measure attack success by risk category, not only overall accuracy.
- Add post-execution detection and rollback for agent actions.
- Do not rely on prompt guardrails alone for tool metadata.
- **Trap / anti-pattern:** Trusting tool metadata during agent planning.
- **Trap / anti-pattern:** Assuming prompt guardrails stop description poisoning.
- **Trap / anti-pattern:** Conflating user-prompt injection with tool-definition poisoning in tests.
- **Ask on scoping call:** Which MCP tools come from third-party registries or open-source repositories?
- **Ask on scoping call:** Can tool descriptions be signed, versioned, or allowlisted?
- **Ask on scoping call:** What actions can the agent revert after execution?
- **Ask on scoping call:** Which risk categories apply: command execution, code injection, or credential leakage?

## Key takeaways

- Metadata poisoning attacks the planning layer, not just tool code.

- Leading models showed very high attack success in tested scenarios.

- Guardrails alone did not stop the attack.

- Post-execution self-correction is a proposed recovery defense.

## Evidence

**T1** — Independent arXiv preprint from named academic authors with a reproducible benchmark.

## Source

[Liu Shi, Xuehai Tang, Xikang Yang, Liang Lin, Biyu Zhou, Wenjie Xiao, Wantao Liu](https://arxiv.org/abs/2605.24069) · Chinese Academy of Sciences · 2026-05-22
