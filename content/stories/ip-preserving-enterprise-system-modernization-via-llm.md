---
id: "ip-preserving-enterprise-system-modernization-via-llm"
title: "IP-Preserving Enterprise System Modernization via LLM-Driven Specification Extraction"
author: "Andreas Biesdorf, Eckhard Seibert, Nicole Wengatz, Bart Carpels, Tom Schoonbaert"
organization: "Siemens / ASE Conference"
date: "2026-10-07"
url: "https://doi.org/10.1145/3832783.3834533"
source_type: "research-paper"
industries: ["logistics-supply-chain"]
problem_types: ["legacy-code-modernization", "security-compliance-rbac", "evaluation-measurement", "legacy-integration"]
software_types: ["legacy-code-modernization", "llm-evaluation-harness"]
platforms_used: ["ollama", "oracle", "anthropic-claude", "claude-code"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The team modernized a port terminal operating system with over 22,000 source files. Local LLMs extracted a four-view specification on-premises. Cloud models then generated target code from the specification only. The pipeline produced 5,451 behavioral tests and two runnable stacks."
key_takeaways: ["A specification boundary can separate local extraction from cloud code generation.", "Prompt engineering dominated legacy documentation in this case.", "Test-first generation created a regression baseline before implementation.", "Validation did not cover production performance, security hardening, or live data."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed conference paper reporting a named industrial deployment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected cloud models and legacy documentation to drive quality. Local extraction with improved prompts instead raised semantic purity, while documentation added almost nothing."
---

## Context

The team modernized a port terminal operating system with over 22,000 source files. Local LLMs extracted a four-view specification on-premises. Cloud models then generated target code from the specification only. The pipeline produced 5,451 behavioral tests and two runnable stacks.



- **Other tools mentioned:** Qwen 2.5 72B Q8, DeepSeek-R1, Python/FastAPI, .NET 8 Blazor, ASP.NET WebForms, arc42

## What went wrong

- **Cloud LLM use would expose proprietary code and tariff logic.** — *Root cause:* Most capable models are cloud services, while industrial code cannot leave the organization.
- **Local models failed structured output generation.** — *Root cause:* Two of seven candidates failed to emit parseable JSON at all.
- **Extraction quality varied by model size and prompt.** — *Root cause:* Size did not predict success; the 70B DeepSeek-R1 scored 0.20.

## How they fixed it

- **Split the pipeline at a trust boundary: local extraction, cloud generation from specification only.** — Proprietary source code stayed entirely on-premises. Trade-off: Cloud models never access legacy code, limiting direct code-level generation.
- **Use a two-pass LLM extraction into structural, behavioral, process, and presentation views.** — It covered 48 bounded contexts and produced 228 specification files. Trade-off: Requires manual intervention at automation boundaries.
- **Generate behavioral tests from specifications before any target implementation.** — Tests acted as a formal contract for both generated stacks. Trade-off: Validation covered generatability, not behavioral equivalence with the legacy system.

## Measured outcomes and stack

- **Legacy source files**: over 22,000 source files *(first-hand)*
- **Structural fidelity, best local model on CRM probe**: 0.83 *(first-hand)*
- **Semantic purity of extracted domain model**: 0.71 → 0.94 *(first-hand)*
- **Behavioral tests generated from specifications**: 5,451 *(first-hand)*
- **Bounded contexts extracted**: 48 *(first-hand)*
- **Effort accounting**: 106.5 person-hours *(first-hand)*
- **Stack:** models=Qwen 2.5 72B Q8, DeepSeek-R1 | orchestration/RAG=two-pass LLM extraction, four-view Domain-Driven Design specification, test-first generation | enterprise=Oracle database, ASP.NET WebForms UI, C# legacy codebase

## Playbook steps

- Keep proprietary source code on-premises and extract a formal specification with local LLMs.
- Generate target implementations in the cloud from the specification only.
- Extract structure, behavior, process state machines, and screen presentations separately.
- Generate behavioral tests from the specification before implementation.
- Validate DSL well-formedness, test execution, and runnable stacks on synthetic data.
- **Trap / anti-pattern:** Sending legacy code directly to cloud models in IP-sensitive industrial settings.
- **Trap / anti-pattern:** Assuming larger local models produce better structured extraction.
- **Trap / anti-pattern:** Assuming legacy documentation improves extraction quality.
- **Trap / anti-pattern:** Treating runnable generated stacks as proof of behavioral equivalence.
- **Ask on scoping call:** Can proprietary source code leave the organization for cloud models?
- **Ask on scoping call:** Which bounded contexts have a curated reference for fidelity measurement?
- **Ask on scoping call:** Is behavioral equivalence required, or only generatability and runnable stacks?
- **Ask on scoping call:** What structured output format must local models reliably emit?

## Key takeaways

- A specification boundary can separate local extraction from cloud code generation.

- Prompt engineering dominated legacy documentation in this case.

- Test-first generation created a regression baseline before implementation.

- Validation did not cover production performance, security hardening, or live data.

## Evidence

**T1** — Peer-reviewed conference paper reporting a named industrial deployment.

## Source

[Andreas Biesdorf, Eckhard Seibert, Nicole Wengatz, Bart Carpels, Tom Schoonbaert](https://doi.org/10.1145/3832783.3834533) · Siemens / ASE Conference · 2026-10-07
