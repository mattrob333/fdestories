---
id: "verimig-verification-gated-llm-translation-from-sybase"
title: "VeriMig: Verification-Gated LLM Translation from Sybase ASE to SQL Server"
author: "Prasad Manda, Sharath Chandra Kampili, Pramod Begur Nagaraj"
organization: "Independent Research"
date: "2026-12-02"
url: "https://arxiv.org/html/2612.04670"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["legacy-integration", "hallucination-reliability", "evaluation-measurement"]
software_types: ["legacy-code-modernization"]
platforms_used: ["sap-s4hana", "anthropic-claude", "docker", "ollama", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "VeriMig translates ASE Transact-SQL to SQL Server with four verification gates. Only deployment and lint gates feed the repair loop. The reference translations stay hidden from repair. The study used 46 development cases and 6 held-out procedures across five local models."
key_takeaways: ["Silent traps, not compile errors, dominate migration risk.", "A dialect checklist gave the largest measured gain.", "Hidden differential gates prevent reference leakage.", "Failures were mainly a property of smaller local models."]
evidence_tier: "T2"
evidence_note: "Named authors report first-hand experiments on a released corpus."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected compilation to show translation quality. In reality, many translations compiled and passed lint yet changed behaviour. Silent dialect traps caused most failures."
---

## Context

VeriMig translates ASE Transact-SQL to SQL Server with four verification gates. Only deployment and lint gates feed the repair loop. The reference translations stay hidden from repair. The study used 46 development cases and 6 held-out procedures across five local models.



- **Other tools mentioned:** SAP Adaptive Server Enterprise (ASE), Microsoft SQL Server, SQL Server Migration Assistant (SSMA), AWS Schema Conversion Tool, SQLGlot

## What went wrong

- **Translations compiled but changed behaviour.** — *Root cause:* Silent dialect differences such as NULL handling, outer joins, and GROUP BY extensions.
- **No ASE server was available for ground truth.** — *Root cause:* Expected behaviour came from reviewed reference translations and documented ASE semantics.
- **Held-out procedures performed much worse than development cases.** — *Root cause:* Generalisation gap for smaller local models.

## How they fixed it

- **Added a checklist of known dialect differences to the prompt.** — It exposed silent traps before generation. Trade-off: Checklist improved all five local models, but repair gains were not significant overall.
- **Used four gates: deployment, residual lint, differential execution, and data reconciliation.** — Hidden reference checks measured true agreement. Trade-off: Differential and reconciliation gates did not feed repair, to avoid reference leakage.
- **Used a per-row hash over an unambiguous row encoding for data reconciliation.** — Fault injection showed only this method detected every tested data fault. Trade-off: Requires careful encoding design.

## Measured outcomes and stack

- **Strongest local model agreement, plain prompt to checklist**: 53.0% → 81.1% *(first-hand)*
- **Strongest local model agreement with repair loop**: 53.0% → 87.9% *(first-hand)*
- **Plain-prompt translations that compiled and passed lint yet disagreed**: 40.2% *(first-hand)*
- **Held-out agreement, plain prompt to repair loop**: 33.3% → 66.7% *(first-hand)*
- **Hosted reference model agreement, plain prompt to checklist**: 97.0% → 100.0% *(first-hand)*
- **Stack:** models=5 locally hosted code models (unnamed in excerpt), 1 hosted reference model (unnamed in excerpt) | orchestration/RAG=VeriMig four-gate verification framework, Repair loop using deployment and lint feedback only | enterprise=SAP Adaptive Server Enterprise (ASE), Microsoft SQL Server

## Playbook steps

- Build a taxonomy of dialect differences and label compile, silent, deprecation, and control traps.
- Create reviewed reference translations and link ASE-specific cases to manual pages.
- Run deployment and residual-lint gates inside the repair loop only.
- Score with hidden differential execution and data reconciliation gates.
- Test on held-out procedures before rollout.
- **Trap / anti-pattern:** Treat compilation as proof of correct migration.
- **Trap / anti-pattern:** Feed reference outcomes into the repair loop.
- **Trap / anti-pattern:** Use ambiguous row encodings for reconciliation hashes.
- **Trap / anti-pattern:** Assume local-model results generalise to held-out procedures.
- **Ask on scoping call:** Is an ASE server available for differential testing, or only documented semantics?
- **Ask on scoping call:** Which dialect traps are silent versus compile errors in the target codebase?
- **Ask on scoping call:** Can source code stay local, requiring locally hosted models?
- **Ask on scoping call:** What row encoding makes reconciliation hashes unambiguous?

## Key takeaways

- Silent traps, not compile errors, dominate migration risk.

- A dialect checklist gave the largest measured gain.

- Hidden differential gates prevent reference leakage.

- Failures were mainly a property of smaller local models.

## Evidence

**T2** — Named authors report first-hand experiments on a released corpus.

## Source

[Prasad Manda, Sharath Chandra Kampili, Pramod Begur Nagaraj](https://arxiv.org/html/2612.04670) · Independent Research · 2026-12-02
