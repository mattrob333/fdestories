---
id: "mcp-scanner-detecting-security-risks-in-model-context"
title: "MCP-Scanner: Detecting Security Risks in Model Context Protocol Systems"
author: "Parya Abadeh, Martin Lochner, Taha Ansari, Fattane Zarrinkalam"
organization: "dl.acm.org"
date: "2026-04-12"
url: "https://dl.acm.org/doi/full/10.1145/3786160.3788471"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["prompt-injection-exfiltration", "security-compliance-rbac", "agent-excessive-agency"]
software_types: ["agent-security-guardrails", "llm-evaluation-harness"]
platforms_used: ["mcp", "openai", "anthropic-claude", "langchain", "llamaindex"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance"]
summary: "MCP-Scanner scans MCP servers for vulnerabilities across tools, prompts, and resources. It combines keyword detection, semantic analysis, and LLM evaluation. The authors tested it on custom vulnerable servers and real online MCP servers."
key_takeaways: ["MCP-Scanner is described as the first comprehensive tool for MCP server vulnerabilities.", "Multi-layer detection addresses threats that single-feature scanners miss.", "The implementation is publicly available as open-source software."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed ACM/IEEE workshop paper with named university authors."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Existing scanners focused only on specific features such as tools. MCP-Scanner found gaps in prompts, resources, impersonation, prompt injection, and variable poisoning."
---

## Context

MCP-Scanner scans MCP servers for vulnerabilities across tools, prompts, and resources. It combines keyword detection, semantic analysis, and LLM evaluation. The authors tested it on custom vulnerable servers and real online MCP servers.



- **Other tools mentioned:** MCP-Scanner, MCP-Scan, MCP-Shield

## What went wrong

- **MCP open design creates new attack areas at trust boundaries.** — *Root cause:* Unified AI-to-service access without comprehensive security scanning.
- **Existing scanners only analyzed tools and ignored prompts and resources.** — *Root cause:* Narrow feature coverage in prior tools.
- **Complex threats include variable poisoning, tool poisoning, prompt injection, rug pull attacks, and server impersonation.** — *Root cause:* Semantic and behavioral attacks evade simple checks.

## How to respond

- **Scan tools, prompts, and resources retrieved from a configuration file.** — Covers all MCP features, not only tools.
- **Combine keyword detection, semantic analysis, and LLM evaluation.** — Targets complex threats at each identified trust boundary.
- **Generate a detailed security report for MCP developers.** — Gives developers a usable result from automatic analysis.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=mcp | enterprise=n/a

## Playbook steps

- Connect MCP-Scanner to target servers using a configuration file.
- Retrieve exposed tools, prompts, and resources with descriptions.
- Run keyword detection, semantic analysis, and LLM evaluation.
- Check threats at each identified trust boundary.
- Review the generated security report.
- **Trap / anti-pattern:** Scanning only tools and ignoring prompts and resources.
- **Trap / anti-pattern:** Relying on keyword checks alone for semantic attacks.
- **Trap / anti-pattern:** Missing impersonation and variable poisoning checks.
- **Ask on scoping call:** Which MCP features must the scan cover: tools, prompts, and resources?
- **Ask on scoping call:** Which trust boundaries exist between host, client, and server?
- **Ask on scoping call:** Which threat types must detection cover?

## Key takeaways

- MCP-Scanner is described as the first comprehensive tool for MCP server vulnerabilities.

- Multi-layer detection addresses threats that single-feature scanners miss.

- The implementation is publicly available as open-source software.

## Evidence

**T1** — Peer-reviewed ACM/IEEE workshop paper with named university authors.

## Source

[Parya Abadeh, Martin Lochner, Taha Ansari, Fattane Zarrinkalam](https://dl.acm.org/doi/full/10.1145/3786160.3788471) · dl.acm.org · 2026-04-12
