---
id: "shieldmcp-runtime-defense-for-mcp-tool-poisoning-and"
title: "SHIELDMCP Runtime Defense for MCP Tool Poisoning and Indirect Prompt Injection"
author: "Saurabh Yergattikar"
organization: "aclanthology.org"
date: "unknown"
url: "https://aclanthology.org/2026.acl-industry.58.pdf"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac", "production-monitoring-drift"]
software_types: ["agent-security-guardrails", "agentic-workflow"]
platforms_used: ["mcp", "openai", "openai-gpt-4", "anthropic-claude", "git"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "The paper presents SHIELDMCP, a runtime interception layer for Model Context Protocol tool calls. It validates tool descriptions and parameters and checks tool responses for embedded instructions. Red-team tests across five LLM backends showed lower attack success and modest latency cost."
key_takeaways: ["Tool-layer attacks bypass user-facing LLM safety controls.", "Runtime interception reduced both tested attack families sharply.", "Security checks cost about 118ms median latency in the reported test.", "False positives mainly hit verbose tool descriptions."]
evidence_tier: "T2"
evidence_note: "Named independent researcher reports first-hand red-team evaluation results."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected LLM safety alignment to limit tool-layer attacks. Instead, undefended agents showed high attack success because malicious instructions arrived through trusted tools, not user prompts."
---

## Context

The paper presents SHIELDMCP, a runtime interception layer for Model Context Protocol tool calls. It validates tool descriptions and parameters and checks tool responses for embedded instructions. Red-team tests across five LLM backends showed lower attack success and modest latency cost.

- **Other tools mentioned:** SHIELDMCP, SAFE-MCP, GPT-4o-mini, Llama-3.1-70B

## What went wrong

- **Tool poisoning succeeds at high rates in undefended agents.** — *Root cause:* Agents trust tool descriptions read during planning.
- **Indirect prompt injection hides in tool responses.** — *Root cause:* Tool output enters the agent context window as data and instructions.
- **Regex filtering and LLM-as-judge baselines leave gaps.** — *Root cause:* Poisoned descriptions rarely match fixed patterns and sophisticated attacks evade judges.

## How to respond

- **Score tool descriptions with a semantic intent classifier and quarantine scores above 0.72.** — Classifier detects embedded action directives that pattern matching misses. Trade-off: Verbose legitimate descriptions can trigger false positives.
- **Validate outbound parameters against declared schema and scan strings for injection patterns.** — Schema and content checks stop malicious calls before execution. Trade-off: Unusual legitimate string patterns can be blocked.
- **Store tool description hashes and require re-authorization after changes.** — Hash alerts detect rug-pull changes between sessions. Trade-off: Adds review work when tools legitimately change.

## Measured outcomes and stack

- **Tool poisoning attack success rate**: 74% → under 9% *(first-hand)*
- **Indirect prompt injection via tool responses attack success rate**: 47% → under 6% *(first-hand)*
- **Median latency added per tool call**: fewer than 120ms *(first-hand)*
- **Benign task completion rate**: 98.5% → 96.8% *(first-hand)*
- **Stack:** models=GPT-4o, Llama-3.1-70B, GPT-4o-mini | orchestration/RAG=MCP, SHIELDMCP interception layer | enterprise=n/a

## Playbook steps

- Catalog MCP attack techniques and map them to tactical categories.
- Intercept tool calls before execution and tool responses before agent use.
- Score tool descriptions for embedded action directives.
- Validate parameters against schema and scan strings for injection patterns.
- Hash tool descriptions and require re-authorization on change.
- Test against no-defense, regex, and LLM-as-judge baselines.
- **Trap / anti-pattern:** Rely on user-prompt safety filters for tool-layer attacks.
- **Trap / anti-pattern:** Trust tool descriptions and responses without validation.
- **Trap / anti-pattern:** Use regex-only filtering for poisoned descriptions.
- **Trap / anti-pattern:** Skip re-authorization when tool descriptions change.
- **Ask on scoping call:** Which MCP servers and tools will agents call in production?
- **Ask on scoping call:** Who reviews quarantined tool descriptions?
- **Ask on scoping call:** What latency budget applies per tool call?
- **Ask on scoping call:** What benign task completion drop is acceptable?

## Key takeaways

- Tool-layer attacks bypass user-facing LLM safety controls.

- Runtime interception reduced both tested attack families sharply.

- Security checks cost about 118ms median latency in the reported test.

- False positives mainly hit verbose tool descriptions.

## Evidence

**T2** — Named independent researcher reports first-hand red-team evaluation results.

## Source

[Saurabh Yergattikar](https://aclanthology.org/2026.acl-industry.58.pdf) · aclanthology.org · unknown
