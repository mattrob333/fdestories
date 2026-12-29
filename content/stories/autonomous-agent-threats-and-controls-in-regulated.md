---
id: "autonomous-agent-threats-and-controls-in-regulated"
title: "Autonomous-Agent Threats and Controls in Regulated Financial KYC Systems"
author: "Krishna Mohan Guda Nagavenkata Srinivasa"
organization: "VectorTech Consulting Inc"
date: "unknown"
url: "https://arxiv.org/pdf/2606.29142v1"
source_type: "research-paper"
industries: ["financial-services"]
problem_types: ["prompt-injection-exfiltration", "security-compliance-rbac", "audit-evidence-governance", "agent-excessive-agency", "data-quality-silos"]
software_types: ["kyc-aml-screening", "rag-enterprise-search", "agentic-workflow"]
platforms_used: ["mcp"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The paper maps six agentic threat categories to US and EU financial regulation obligations. It reports four architectural patterns from a production Know Your Customer deployment for a consumer credit product. The patterns moved a multi-day manual process to same-day automated resolution for roughly four in five cases."
key_takeaways: ["Regulation amplifies agentic threats through legal accountability, audit obligation, and data protection law.", "Production security depends on auditability, least-privilege authorization, and boundary policy enforcement.", "Internal audit surfaced control failures that other testing missed."]
evidence_tier: "T2"
evidence_note: "Named author reports first-hand production KYC deployment; source is an arXiv preprint, not peer-reviewed."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected laboratory threat models and practitioner compliance guidance to connect. In production, auditability, least-privilege authorization, and boundary policy enforcement had to be built at scale, and two control failures surfaced only by internal audit."
---

## Context

The paper maps six agentic threat categories to US and EU financial regulation obligations. It reports four architectural patterns from a production Know Your Customer deployment for a consumer credit product. The patterns moved a multi-day manual process to same-day automated resolution for roughly four in five cases.



- **Other tools mentioned:** A2A

## What went wrong

- **Indirect prompt injection in untrusted external documents could shift decisioning path and create inaccurate adverse-action reasons.** — *Root cause:* Compliance pipelines process untrusted external input at scale; injection changes factors actually considered.
- **Two control failures surfaced only by internal audit.** — *Root cause:* Not stated in excerpt.
- **A population of legitimate applicants the automated pipeline cannot serve.** — *Root cause:* Not stated in excerpt.

## How they fixed it

- **Use A2A compliance choreography, grounded-RAG-for-audit, case-ID propagation, and an inference-boundary redaction proxy.** — Patterns supported same-day automated resolution for roughly four in five cases.
- **Shift defensive posture from prevention alone to prevention plus per-decision attributability.** — Required to detect and remediate adverse-action notices already issued on an inaccurate basis.

## Measured outcomes and stack

- **KYC process duration**: multi-day manual process → same-day automated resolution *(first-hand)*
- **Share of cases automated**: roughly four in five cases *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=MCP, RAG, A2A compliance choreography, grounded-RAG-for-audit, case-ID propagation, inference-boundary redaction proxy | enterprise=n/a

## Playbook steps

- Map each agentic threat category to the specific regulatory control obligation it amplifies.
- Keep raw documents from reaching the model directly; enforce an inference-boundary redaction proxy.
- Propagate a case ID through the workflow for per-decision attributability.
- Use grounded RAG for audit evidence.
- Enforce least-privilege authorization and boundary policy enforcement at production scale.
- Test controls with internal audit, not only prevention tests.
- **Trap / anti-pattern:** Treating a successful injection as only a security incident to contain, not a compliance breach requiring post-hoc detection and remediation.
- **Trap / anti-pattern:** Relying on laboratory threat taxonomies without mapping them to legal accountability and audit obligations.
- **Trap / anti-pattern:** Assuming current agent frameworks provide auditability and least-privilege authorization by default.
- **Ask on scoping call:** Which adverse-action and audit obligations apply to each agent decision?
- **Ask on scoping call:** Which applicant populations cannot be served by the automated pipeline?
- **Ask on scoping call:** How will per-decision attributability be proven after an injection or failure?
- **Ask on scoping call:** Where is the inference boundary, and what data may cross it?

## Key takeaways

- Regulation amplifies agentic threats through legal accountability, audit obligation, and data protection law.

- Production security depends on auditability, least-privilege authorization, and boundary policy enforcement.

- Internal audit surfaced control failures that other testing missed.

## Evidence

**T2** — Named author reports first-hand production KYC deployment; source is an arXiv preprint, not peer-reviewed.

## Source

[Krishna Mohan Guda Nagavenkata Srinivasa](https://arxiv.org/pdf/2606.29142v1) · VectorTech Consulting Inc · unknown
