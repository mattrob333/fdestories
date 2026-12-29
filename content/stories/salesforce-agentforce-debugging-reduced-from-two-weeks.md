---
id: "salesforce-agentforce-debugging-reduced-from-two-weeks"
title: "Salesforce Agentforce Debugging Reduced from Two Weeks to One Day with Query-Driven Observability"
author: "Kishore Chaganti"
organization: "Salesforce"
date: "2026-04-13"
url: "https://engineering.salesforce.com/reducing-agentforce-ai-debugging-from-two-weeks-to-same-day-with-query-driven-observability/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["production-monitoring-drift", "evaluation-measurement", "unstructured-documents", "security-compliance-rbac", "handoff-maintainability"]
software_types: ["rag-enterprise-search", "agent-security-guardrails"]
platforms_used: ["salesforce-agentforce", "salesforce-data-cloud", "salesforce"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Salesforce engineers built query-driven observability for Agentforce using Einstein Notebooking. Engineers query production chunks, embeddings, and session data directly. The team reports investigation time fell from two weeks to one day."
key_takeaways: ["Query-driven access exposes agent inputs that logs hide.", "Production data access shortens the debug loop for RAG failures.", "Tenant-scoped notebooks allow investigation without bypassing compliance controls."]
evidence_tier: "T4"
evidence_note: "Vendor engineering blog with first-hand team claims and no independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected logs and metrics to explain incorrect agent responses. Logs hid the retrieved data and inputs, so engineers could not trace retrieval, chunking, or generation."
---

## Context

Salesforce engineers built query-driven observability for Agentforce using Einstein Notebooking. Engineers query production chunks, embeddings, and session data directly. The team reports investigation time fell from two weeks to one day.



- **Other tools mentioned:** Einstein Notebooking, Spark, LlamaParse

## What went wrong

- **Engineers lacked visibility into retrieved chunks, embeddings, and retrieval paths.** — *Root cause:* Logs recorded final outputs only and hid execution inputs.
- **Staging environments could not reproduce production failures.** — *Root cause:* Staging lacked production data, embeddings, and tenant configurations.
- **Minor chunking fixes took at least two weeks to reach customers.** — *Root cause:* Outer loop required PRs across three to four repositories and multiple deployment pipelines.
- **Nested tables produced garbled context for the LLM.** — *Root cause:* Chunking errors changed the meaning of structured document content.

## How they fixed it

- **Enabled direct query access to production indexes in a controlled notebook environment.** — Engineers inspected the exact inputs used for specific requests and tenants. Trade-off: Required tenant-scoped access, IAM, mutual TLS, and audit controls.
- **Built a notebook-based inner loop to query chunks, re-parse documents, generate embeddings, and re-run queries.** — Engineers validated chunking and retrieval without full deployment cycles. Trade-off: Sandbox-first write-back was required to control experimentation.
- **Unified fragmented signals across Data 360 and Agentforce foundation services.** — Engineers traced ingestion, chunking, retrieval, and generation in one workflow. Trade-off: Required a gRPC gateway and distributed compute services.

## Measured outcomes and stack

- **Investigation time**: two weeks → single day *(vendor-claimed)*
- **Agentforce features covered**: more than 60 *(vendor-claimed)*
- **Users**: 600 *(vendor-claimed)*
- **Dataset scale**: exceeding 400 million records and 800 GB *(vendor-claimed)*
- **Manual steps for minor fixes**: roughly 10 manual steps → n/a *(vendor-claimed)*
- **Stack:** models=n/a | orchestration/RAG=Spark DataFrame interface, vector, keyword, and hybrid search, gRPC gateway | enterprise=Data 360, Agentforce

## Playbook steps

- Query production indexes directly instead of relying on logs alone.
- Inspect document chunks, embeddings, and retrieval results for the failing request.
- Reproduce the issue with production tenant data and configuration.
- Re-parse source documents and regenerate embeddings in a notebook.
- Re-run the query and validate behavior before deployment.
- Enforce tenant-scoped access and audit all notebook activity.
- **Trap / anti-pattern:** Debugging from final outputs only.
- **Trap / anti-pattern:** Reproducing production issues in staging without production embeddings.
- **Trap / anti-pattern:** Correlating fragmented logs and session data manually.
- **Trap / anti-pattern:** Shipping small chunking fixes through multi-repository deployment pipelines.
- **Ask on scoping call:** Can engineers query production chunks and embeddings for a specific tenant and timeframe?
- **Ask on scoping call:** Does staging contain production-equivalent data, embeddings, and tenant configuration?
- **Ask on scoping call:** How many repositories and pipelines block a minor chunking fix?
- **Ask on scoping call:** What access controls enforce tenant isolation during debugging?

## Key takeaways

- Query-driven access exposes agent inputs that logs hide.

- Production data access shortens the debug loop for RAG failures.

- Tenant-scoped notebooks allow investigation without bypassing compliance controls.

## Evidence

**T4** — Vendor engineering blog with first-hand team claims and no independent verification.

## Source

[Kishore Chaganti](https://engineering.salesforce.com/reducing-agentforce-ai-debugging-from-two-weeks-to-same-day-with-query-driven-observability/) · Salesforce · 2026-04-13
