---
id: "byollm-gateway-for-healthcare-enforced-model-routing"
title: "BYOLLM Gateway for Healthcare: Enforced Model Routing and Audit"
author: "Raj Sanghvi"
organization: "bitcot.com"
date: "unknown"
url: "https://www.bitcot.com/byollm-gateway-healthcare/"
source_type: "playbook"
industries: ["healthcare"]
problem_types: ["security-compliance-rbac", "evaluation-measurement", "stakeholder-alignment", "data-quality-silos"]
software_types: ["agent-security-guardrails", "ambient-clinical-documentation"]
platforms_used: ["openai", "anthropic-claude", "azure-openai", "vertex-ai", "aws-bedrock", "azure", "salesforce", "bigquery", "google-gemini", "vllm"]
engagement_phases: ["discovery-scoping", "data-integration", "evaluation-hardening", "security-governance"]
summary: "A BYOLLM gateway is a single endpoint inside the health system cloud. It enforces identity, data class, redaction, routing, budgets, and audit logging for all model calls. The article presents a seven-step build: inventory call paths, define data-class routing, select BAA-covered substrates, build redaction, treat audit logs as evidence, require vendors to use the endpoint, and close bypass paths."
key_takeaways: ["Enforce one endpoint so model, data class, agreement, region, and authority are provable per request.", "Fix order: redaction before routing, routing before egress, audit on every outcome.", "Design redaction for detector failure, not perfect detection.", "A gateway makes safeguards enforceable and evidence producible; it does not by itself make the deployment compliant."]
evidence_tier: "T4"
evidence_note: "Named author on vendor blog; claims are vendor assessments, not independent evidence."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Teams assumed governance committees knew their model usage. Assessments found three to five times as many live call paths as listed. The gap came from feature flags and vendor defaults, not malicious use."
---

## Context

A BYOLLM gateway is a single endpoint inside the health system cloud. It enforces identity, data class, redaction, routing, budgets, and audit logging for all model calls. The article presents a seven-step build: inventory call paths, define data-class routing, select BAA-covered substrates, build redaction, treat audit logs as evidence, require vendors to use the endpoint, and close bypass paths.

## What went wrong

- **Vendor defaults used pooled models with no per-note model visibility.** — *Root cause:* BAA covered the vendor and subprocessor list, but the health system could not enumerate model use.
- **Shadow AI exposed member IDs in consumer chatbots with no BAA or log.** — *Root cause:* No enforced single path for model access.
- **Model identifier changes inside an approved provider could leave BAA coverage.** — *Root cause:* HIPAA eligibility depends on account configuration and region, not provider logo.
- **Redaction detectors miss unusual names, free-text identifiers, and scanned documents.** — *Root cause:* Named entity recognition on clinical text is imperfect.

## How to respond

- **Inventory every call path with owner, application, data class, provider, model, region, BAA status, and monthly spend.** — The register turned abstract governance discussion into a concrete, prioritized list.
- **Route by data class claim, not developer model choice.** — Policy, not individual choice, determined which model tier a request could reach.
- **Use deterministic tokens for redaction and rehydrate only for the caller.** — The provider never saw real values while the caller saw restored values.
- **Use two detectors, run a residual scan, and fail closed to Tier A on residual hits.** — Imperfect detection rerouted to a BAA-covered tier instead of leaking outside coverage. Trade-off: Rerouting adds cost and latency.
- **Run redaction in log-only mode for several weeks and publish precision and recall to the privacy office.** — Measured performance on own clinical text built trust before enforcement.

## Measured outcomes and stack

- **Live model call paths found vs governance committee list**: three to five times as many *(vendor-claimed)*
- **Stack:** models=OpenAI models, Anthropic models, Azure OpenAI models, Google Vertex AI models, AWS Bedrock models | orchestration/RAG=OpenAI-compatible gateway endpoint, deterministic token redaction layer, data class routing table | enterprise=n/a

## Playbook steps

- Inventory every existing model call path and record BAA status and region.
- Write a data class routing table that selects the model tier.
- Pick substrates covered by the BAA for the exact product and configuration.
- Build deterministic-token redaction before routing and egress.
- Fail closed on residual PHI hits and reroute to Tier A.
- Emit an audit event for success, block, and timeout.
- **Trap / anti-pattern:** Treat BYOK as control; it moves billing, not model choice.
- **Trap / anti-pattern:** Treat HIPAA eligible as HIPAA compliant.
- **Trap / anti-pattern:** Treat gateway redaction as formal de-identification for release.
- **Trap / anti-pattern:** Allow direct model access alongside the gateway.
- **Trap / anti-pattern:** Use a hosted gateway that proxies PHI through vendor infrastructure.
- **Ask on scoping call:** Which applications call models today, including feature-flagged AI features?
- **Ask on scoping call:** Which data classes can each application touch?
- **Ask on scoping call:** Which provider products and regions are named in the BAA?
- **Ask on scoping call:** Can each vendor point BYOLLM settings at your endpoint?
- **Ask on scoping call:** What precision and recall does redaction achieve on your clinical text?

## Key takeaways

- Enforce one endpoint so model, data class, agreement, region, and authority are provable per request.

- Fix order: redaction before routing, routing before egress, audit on every outcome.

- Design redaction for detector failure, not perfect detection.

- A gateway makes safeguards enforceable and evidence producible; it does not by itself make the deployment compliant.

## Evidence

**T4** — Named author on vendor blog; claims are vendor assessments, not independent evidence.

## Source

[Raj Sanghvi](https://www.bitcot.com/byollm-gateway-healthcare/) · bitcot.com · unknown
