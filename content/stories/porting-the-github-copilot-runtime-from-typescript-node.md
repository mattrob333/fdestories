---
id: "porting-the-github-copilot-runtime-from-typescript-node"
title: "Porting the GitHub Copilot runtime from TypeScript/Node to Rust with AI agents"
author: "Stephen Toub"
organization: "exA.ai / The Peterman Pod"
date: "2026-11-02"
url: "https://exa.ai/library/podcast/89jhb0h9btv/episode/3h0pgwptkk7"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "legacy-code-modernization"]
software_types: ["legacy-code-modernization", "code-engineering-ai"]
platforms_used: ["github-copilot-cli", "github", "anthropic-claude", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "production-rollout"]
summary: "Stephen Toub ported a 400,000-line GitHub Copilot runtime from TypeScript on Node/V8 to Rust. The goal was embeddability, lower working set, and faster throughput, not Rust for its own sake. He first built small prototypes in several languages and compared performance and embeddability before choosing Rust."
key_takeaways: ["Prototype first and decide on measured embeddability and performance.", "Agent review scales better than human review for a large port.", "A port that was unaffordable before can be feasible with current models."]
evidence_tier: "T2"
evidence_note: "Named Microsoft distinguished engineer describes his own first-hand port."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a rewrite to be unaffordable, as it would have been a year or two earlier. With modern models and harnesses, the port became doable in a short period."
---

## Context

Stephen Toub ported a 400,000-line GitHub Copilot runtime from TypeScript on Node/V8 to Rust. The goal was embeddability, lower working set, and faster throughput, not Rust for its own sake. He first built small prototypes in several languages and compared performance and embeddability before choosing Rust.



- **Other tools mentioned:** Rust, Node.js, TypeScript, V8, Bun, Python, Go, C#, Java

## What went wrong

- **Runtime was hard to embed in consuming applications.** — *Root cause:* Implementation in TypeScript using Node and V8 limited where it could run.
- **Many homegrown agentic harnesses needed constant updates.** — *Root cause:* Each team built its own implementation as AI capabilities changed rapidly.
- **Manual line-by-line review would not prevent bugs.** — *Root cause:* A 400,000-line port exceeds reliable human review capacity.

## How to respond

- **Built 5,000 to 10,000-line end-to-end prototypes in TypeScript, Python, Go, C#, Java, and Rust.** — Data on performance, working set, throughput, and embeddability drove the choice. Trade-off: Required upfront prototype work across six languages.
- **Used AI agents to read code and find regressions.** — Agent reading every line proved more effective than manual reading. Trade-off: Agent review cost tokens and money.
- **Selected Rust after C# with Native AOT tied on performance.** — Both met performance and embeddability goals; Rust fit the port decision from a non-C# base. Trade-off: Rust was not the only viable option.

## Measured outcomes and stack

- **Codebase size ported**: 400,000 lines in TypeScript/Node → Rewritten in Rust *(first-hand)*
- **Token usage**: 136 billion tokens *(first-hand)*
- **Cost**: approximately $120,000 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=GitHub Copilot runtime, Copilot CLI, GitHub App, Copilot cloud agent

## Playbook steps

- Define the real blocker: embeddability, working set, and throughput, not language fashion.
- Prototype a small end-to-end thread in each candidate language.
- Measure performance, working set, throughput, and SDK embeddability under load.
- Eliminate candidates that fail performance or embeddability goals.
- Use agents to read every line and surface regressions.
- Track token use and cost as part of the port budget.
- **Trap / anti-pattern:** Rewriting to Rust because it is fashionable.
- **Trap / anti-pattern:** Assuming manual line-by-line review will catch port bugs.
- **Trap / anti-pattern:** Keeping many homegrown harnesses that all need weekly updates.
- **Ask on scoping call:** What blocks embedding today: runtime, framework, or process model?
- **Ask on scoping call:** Can the runtime run in-process, or only as a spawned process?
- **Ask on scoping call:** What working set and throughput targets must the port meet?
- **Ask on scoping call:** Which language SDKs must bind to the new runtime?

## Key takeaways

- Prototype first and decide on measured embeddability and performance.

- Agent review scales better than human review for a large port.

- A port that was unaffordable before can be feasible with current models.

## Evidence

**T2** — Named Microsoft distinguished engineer describes his own first-hand port.

## Source

[Stephen Toub](https://exa.ai/library/podcast/89jhb0h9btv/episode/3h0pgwptkk7) · exA.ai / The Peterman Pod · 2026-11-02
