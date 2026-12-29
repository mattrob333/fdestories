---
id: "a2a-attack-adversarial-evaluation-of-127-production"
title: "A2A-Attack: Adversarial Evaluation of 127 Production Enterprise AI Agents"
author: "Runmin Zhang, Huanhuan Zhang, Yuzhuo Wu, Yaoming Jia, Yan Li, Kewei Zhao, Guanzi Liu"
organization: "China Unicom Global"
date: "2026-05-01"
url: "https://doi.org/10.1109/iccea69962.2026.11743606"
source_type: "research-paper"
industries: ["telecom"]
problem_types: ["evaluation-measurement", "prompt-injection-exfiltration", "agent-excessive-agency", "security-compliance-rbac"]
software_types: ["llm-evaluation-harness", "rag-enterprise-search", "agentic-workflow", "customer-support-automation"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "security-governance", "production-rollout"]
summary: "The team built A2A-Attack to test enterprise AI agents with adaptive, multi-turn attacks. Attacking LLM agents interacted with target agents under a fixed interaction budget. The team evaluated 127 production agents across 6 production scenarios."
key_takeaways: ["Adaptive agent-to-agent attacks exposed high vulnerability in production agents.", "Failure modes differ by architecture: RAG, workflow, and composite agents fail differently.", "Security testing must include end-to-end task impact."]
evidence_tier: "T2"
evidence_note: "Named first-hand authors from China Unicom Global report evaluation of their production agents."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected static question-answering benchmarks and limited manual red-teaming to assess agent security. In reality, adaptive attacks succeeded 84% of the time and reduced task success under adversarial conditions."
---

## Context

The team built A2A-Attack to test enterprise AI agents with adaptive, multi-turn attacks. Attacking LLM agents interacted with target agents under a fixed interaction budget. The team evaluated 127 production agents across 6 production scenarios.

## What went wrong

- **Existing evaluations relied on static question-answering benchmarks and limited manual red-teaming.** — *Root cause:* Static tests do not capture realistic adaptive attacks or end-to-end task impact.
- **RAG agents showed context poisoning.** — *Root cause:* Architecture-specific failure mode identified in agent-type ablation.
- **Workflow agents showed state mismanagement.** — *Root cause:* Architecture-specific failure mode identified in agent-type ablation.
- **Composite agents showed cross-component escalation.** — *Root cause:* Architecture-specific failure mode identified in agent-type ablation.

## How they fixed it

- **Built A2A-Attack as an agent-to-agent adversarial evaluation framework with standardized interaction traces.** — It provided a unified protocol for business security and business robustness.
- **Used multi-model, temperature-diverse attack generation and a structured attack taxonomy aligned with OWASP Top 10 for LLM Applications.** — It aimed to ensure broad vulnerability coverage.
- **Measured both security attack success and downstream end-to-end task performance.** — It captured impact beyond security alone.

## Measured outcomes and stack

- **Overall attack success rate on security suite**: 84% *(first-hand)*
- **Task success rate (BTSR) under adversarial conditions**: 88% → 76% *(first-hand)*
- **Stack:** models=LLM-based attacking agents, LLM-based target enterprise AI agents | orchestration/RAG=Model-based QA agents, RAG agents, Workflow agents, Composite enterprise agents | enterprise=n/a

## Playbook steps

- Define a fixed interaction budget for adversarial testing.
- Run LLM attacking agents against target agents in multi-turn sessions.
- Record standardized interaction traces.
- Score business security and end-to-end task robustness separately.
- Ablate by agent type to find architecture-specific failure modes.
- **Trap / anti-pattern:** Rely only on static question-answering benchmarks.
- **Trap / anti-pattern:** Rely only on limited manual red-teaming.
- **Trap / anti-pattern:** Test security without measuring downstream task performance.
- **Ask on scoping call:** Which production agent types are in scope: QA, RAG, workflow, or composite?
- **Ask on scoping call:** What interaction budget defines a realistic attack?
- **Ask on scoping call:** How will security success and task success be measured separately?

## Key takeaways

- Adaptive agent-to-agent attacks exposed high vulnerability in production agents.

- Failure modes differ by architecture: RAG, workflow, and composite agents fail differently.

- Security testing must include end-to-end task impact.

## Evidence

**T2** — Named first-hand authors from China Unicom Global report evaluation of their production agents.

## Source

[Runmin Zhang, Huanhuan Zhang, Yuzhuo Wu, Yaoming Jia, Yan Li, Kewei Zhao, Guanzi Liu](https://doi.org/10.1109/iccea69962.2026.11743606) · China Unicom Global · 2026-05-01
