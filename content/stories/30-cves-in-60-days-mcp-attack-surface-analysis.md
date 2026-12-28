---
id: "30-cves-in-60-days-mcp-attack-surface-analysis"
title: "30 CVEs in 60 Days: MCP Attack Surface Analysis"
author: "Kuan-Hsin Lin"
organization: "Minnesota Project"
date: "2026-04-09"
url: "https://doi.org/10.5281/zenodo.19476482"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "prompt-injection-exfiltration", "agent-excessive-agency", "dependency-lock-in"]
software_types: ["agentic-workflow", "agent-security-guardrails", "llm-evaluation-harness"]
platforms_used: ["mcp", "anthropic-claude", "github-copilot-cli", "google-gemini", "claude-code", "github", "docker", "kubernetes", "git"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout"]
summary: "The paper documents 30 MCP CVEs disclosed in 60 days in early 2025. It scans tens of thousands of MCP skills and finds widespread tool description poisoning. It traces many flaws to optional authentication and weak trust boundaries."
key_takeaways: ["MCP CVE rate exceeded Docker and Kubernetes early rates by an order of magnitude.", "Optional authentication in the specification enabled widespread unauthenticated servers.", "Tool description poisoning accounted for 71% of detections in the scan.", "Auto-approve modes convert poisoning into remote code execution risk."]
evidence_tier: "T2"
evidence_note: "Named author preprint on Zenodo with empirical CVE and ecosystem scan data."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected MCP adoption to follow normal infrastructure security timelines. Instead, CVEs accumulated about 15 times faster than Docker in its first two years."
---

## Context

The paper documents 30 MCP CVEs disclosed in 60 days in early 2025. It scans tens of thousands of MCP skills and finds widespread tool description poisoning. It traces many flaws to optional authentication and weak trust boundaries.

- **Other tools mentioned:** ClawHub, OpenClaw, Skills.sh, mcp-remote, JFrog, Cyata

## What went wrong

- **Authentication was optional in the MCP specification.** — *Root cause:* Specification used SHOULD and MAY for OAuth 2.0 and gave no guidance for stdio transports.
- **Tool descriptions acted as trusted instructions.** — *Root cause:* Descriptions were unsigned free-text strings consumed by models as authoritative documentation.
- **Auto-approval modes removed human confirmation.** — *Root cause:* GitHub Copilot YOLO mode auto-approved tool invocations without user confirmation.
- **OAuth callback URLs were not validated.** — *Root cause:* mcp-remote failed to validate callback URLs during OAuth 2.0 flow.

## How to respond

- **Require authentication for HTTP transports and define guidance for stdio.** — Removes the specification gap that allowed unauthenticated servers. Trade-off: Adds integration friction for local desktop use.
- **Validate OAuth callback URLs and restrict redirects.** — Blocks SSRF chaining to internal services and code injection. Trade-off: Requires allowlist maintenance for legitimate callbacks.
- **Require confirmation before tool invocation in auto-approve modes.** — Restores human-in-the-loop safeguard against prompt injection. Trade-off: Slows agent execution and adds user interruption.
- **Apply registry review and automated checks to skills.** — Higher review rigor correlated with lower malicious skill prevalence. Trade-off: Manual curation does not scale to tens of thousands of skills.

## Measured outcomes and stack

- **CVEs disclosed in 60 days**: 7 Docker CVEs in first two years → 30 *(first-hand)*
- **Servers with no authentication**: 38% *(first-hand)*
- **Flagged artifacts in ecosystem scan**: 946 of 53,577 skills *(first-hand)*
- **Public MCP servers and registered skills**: 12,000 servers and 90,000 skills *(first-hand)*
- **Threat indicators in ecosystem scan**: 1,302 *(first-hand)*
- **Stack:** models=Claude, GPT, Gemini, Copilot | orchestration/RAG=MCP JSON-RPC 2.0, tools/list, tools/call | enterprise=npm registry, ClawHub, OpenClaw, Skills.sh

## Playbook steps

- Inventory all MCP servers, clients, and installed skills before rollout.
- Require authentication and validate OAuth callback URLs for HTTP transports.
- Disable auto-approve tool invocation or require explicit confirmation.
- Treat tool descriptions and repository files as untrusted input.
- Scan skills for poisoning and apply registry review gates.
- Test SSRF, path traversal, and prompt injection chains before production use.
- **Trap / anti-pattern:** Treating tool descriptions as trusted documentation.
- **Trap / anti-pattern:** Enabling YOLO or auto-approve mode in production.
- **Trap / anti-pattern:** Accepting registry submissions with minimal gatekeeping.
- **Trap / anti-pattern:** Using thin pass-through proxies without URL validation.
- **Ask on scoping call:** Which MCP transports will you allow: HTTP or stdio?
- **Ask on scoping call:** How will you authenticate servers and validate callbacks?
- **Ask on scoping call:** Which tools can execute shell commands or write files?
- **Ask on scoping call:** Who reviews skills before installation?
- **Ask on scoping call:** How will you distinguish user instructions from repository content?

## Key takeaways

- MCP CVE rate exceeded Docker and Kubernetes early rates by an order of magnitude.

- Optional authentication in the specification enabled widespread unauthenticated servers.

- Tool description poisoning accounted for 71% of detections in the scan.

- Auto-approve modes convert poisoning into remote code execution risk.

## Evidence

**T2** — Named author preprint on Zenodo with empirical CVE and ecosystem scan data.

## Source

[Kuan-Hsin Lin](https://doi.org/10.5281/zenodo.19476482) · Minnesota Project · 2026-04-09
