---
id: "ai-assisted-legacy-modernization-in-a-brazilian-bank"
title: "AI-Assisted Legacy Modernization in a Brazilian Bank"
author: "Bruno Pereira Soares; Manoel Valerio da Silveira Neto"
organization: "Banco Bradesco S.A."
date: "unknown"
url: "https://cbsoft.sbc.org.br/2026/data/papers/sbes/AI-Assisted%20Legacy%20Modernization%20in%20a%20Brazilian%20Bank.pdf"
source_type: "research-paper"
industries: ["financial-services"]
problem_types: ["legacy-integration", "legacy-code-modernization", "handoff-maintainability", "stakeholder-alignment", "evaluation-measurement"]
software_types: ["legacy-code-modernization", "code-engineering-ai"]
platforms_used: ["jira", "confluence"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Banco Bradesco used AI agents with human review and governance for legacy modernization. The program covered 252 business services across seven business units. AI focused on reverse engineering, dependency mapping, and technology upgrading."
key_takeaways: ["AI helped most with system understanding, knowledge recovery, and intermediate artifacts.", "Governance and human oversight were required for critical legacy systems.", "Initial gains were measured in specific activities, not total modernization schedule."]
evidence_tier: "T2"
evidence_note: "Named first-hand authors from Banco Bradesco report an industry experience."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI to support knowledge-intensive modernization only with traceability and human oversight. Initial measured gains appeared in reverse engineering and repetitive technology upgrades, not yet in total schedule gain."
---

## Context

Banco Bradesco used AI agents with human review and governance for legacy modernization. The program covered 252 business services across seven business units. AI focused on reverse engineering, dependency mapping, and technology upgrading.



- **Other tools mentioned:** Angular, BIAN, COBOL

## What went wrong

- **Legacy business rules were embedded in code with incomplete documentation and tacit knowledge.** — *Root cause:* Critical, highly connected legacy systems with scarce technical knowledge.
- **High reverse-engineering effort and decision inconsistencies in a prior pilot.** — *Root cause:* Need for standardized architectural evidence across mainframe and cloud-native squads.
- **AI output risk in critical contexts.** — *Root cause:* Semantic preservation, security, traceability, and artifact quality requirements.

## How they fixed it

- **Prioritized AI for reverse engineering, dependency mapping, and technology modernization.** — Focus matched knowledge recovery and repetitive transformation work. Trade-off: AI was not treated as unrestricted automation.
- **Combined AI agents with human review, technical validation, guardrails, and organizational governance.** — Preserved semantic and security controls for critical systems. Trade-off: Added review and approval overhead.
- **Created an AI-Driven Coding Engineering squad, corporate agent catalog, and internal governance platform.** — Standardized agent use across multiple business units and teams. Trade-off: Required central management, evaluation, and approval processes.

## Measured outcomes and stack

- **Hours saved in reverse engineering**: 21,780 hours *(first-hand)*
- **Hours saved in Angular-related technology upgrading**: 11,646 hours *(first-hand)*
- **Total initial hours saved**: 33,426 hours *(first-hand)*
- **Program scope**: 252 Business Services *(first-hand)*
- **Planned development effort**: Approximately 1.4 million development hours *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=AI agents, Corporate catalog of AI agents, Internal platform to manage, evaluate, approve, and communicate AI-supported solutions | enterprise=Jira, Confluence, Legacy mainframe systems, Cloud-native squads

## Playbook steps

- Define modernization scope by business capability, not only by application replacement.
- Prioritize AI for reverse engineering, dependency mapping, and technology upgrading.
- Require human review, technical validation, guardrails, and traceability for AI artifacts.
- Centralize agents in a corporate catalog with evaluation and approval.
- Measure saved hours against historical estimates using logged project hours for agent-invoked tasks.
- **Trap / anti-pattern:** Treating AI as unrestricted automation in critical banking systems.
- **Trap / anti-pattern:** Assuming automated migration preserves behavior without functional-equivalence validation.
- **Trap / anti-pattern:** Treating initial activity savings as total program schedule gain.
- **Ask on scoping call:** Which business services and dependencies are in scope for each modernization wave?
- **Ask on scoping call:** What baseline effort exists for reverse engineering and technology upgrading?
- **Ask on scoping call:** Who reviews AI-generated documentation, refactoring, and dependency maps?
- **Ask on scoping call:** How will functional equivalence be validated after AI-assisted changes?

## Key takeaways

- AI helped most with system understanding, knowledge recovery, and intermediate artifacts.

- Governance and human oversight were required for critical legacy systems.

- Initial gains were measured in specific activities, not total modernization schedule.

## Evidence

**T2** — Named first-hand authors from Banco Bradesco report an industry experience.

## Source

[Bruno Pereira Soares; Manoel Valerio da Silveira Neto](https://cbsoft.sbc.org.br/2026/data/papers/sbes/AI-Assisted%20Legacy%20Modernization%20in%20a%20Brazilian%20Bank.pdf) · Banco Bradesco S.A. · unknown
