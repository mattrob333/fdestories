---
id: "notion-enterprise-search-security"
title: "Apply search permissions before the model reads a document"
author: "Nicholas Lui"
organization: "Notion"
date: "2026-03-04"
url: "https://notion.com/en-gb/feature/enterprise-search/enterprise-search-security-the-complete-guide"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["enterprise-search-permissions", "security-compliance-rbac", "prompt-injection-exfiltration", "data-quality-silos"]
software_types: ["rag-enterprise-search", "copilot-assistant"]
platforms_used: ["notion-ai", "microsoft-sharepoint", "slack"]
engagement_phases: ["discovery-scoping", "security-governance", "data-integration", "production-rollout"]
summary: "Notion describes access controls for enterprise search. Removing restricted facts from the final answer still leaves them in the model’s context."
key_takeaways: ["Limit retrieval to documents the caller can read and check access again when opening a citation.", "Confirm that restricted passages never enter the retrieved set."]
evidence_tier: "T2"
evidence_note: "A Notion engineer explains a permission model. Different source systems may propagate access changes at different speeds."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The guide's paradox: enterprise search needs access to nearly everything — documents, tickets, databases, chats, wikis — but broader access raises risk, and a misconfigured index, broken permission sync or insecure AI response can turn search into a breach. The underrated risk is overexposed internal data from misconfigured SaaS, excessive permissions and shadow-IT search tools. AI search raises the stakes because a single natural-language query can surface regulated data that would normally require multiple access checks, and failures expose synthesized interpretations, not just documents.

## What went wrong

- **Permission drift.** Indexed data detaches from source ACLs when permissions are cached without refresh, indexing pipelines ignore ACL changes, or hierarchical permissions are flattened incorrectly.
- **AI context leakage.** Models operating on broad embeddings or cached material can bypass traditional access control; unauthorized content entering the prompt is the failure to prevent.
- **Governance decay.** Controls fail as organizations grow: dozens of systems, each with its own permission model, retention policy and sensitivity levels.

## How to respond

- **Three pillars.** Identity management (centralized SSO SAML 2.0/OIDC, MFA, just-in-time provisioning, automatic de-provisioning); permissions and access (real-time/near-real-time sync, fail-secure defaults, fine-grained object-level ACLs); auditability (queries, clicks, denials, exports logged, immutable storage, SIEM ingestion).
- **Permission-aware AI.** Only authorized documents pass into the model context window — access validated before processing — and output is filtered against effective permissions; "Search systems should not rely on post-generation redaction alone."
- **Sensitivity-aware architecture.** Classification metadata (public/internal/confidential/restricted) integrated into ranking, filtering and display, including conditional access by device posture, location or role.
- **Vendor evaluation.** Ten questions: source-of-truth permission enforcement, AI permission-awareness at inference, deletion propagation to indexes/backups/replicas, encryption (TLS 1.2+, AES-256 including indexes), certifications, audit logs, prompt-injection testing, shared responsibility, incident-response SLAs, and independent verification — each with an explicit red-flag answer.

## Playbook steps

1. Test permission changes (revocation, role change, offboarding) explicitly — the index must forget, not just the source system.
2. Gate on query-time enforcement with fail-secure defaults during sync failures.
3. Filter before generation (context window) and after generation (output); require both.
4. Log queries, denials and AI-generated responses; correlate with IAM and endpoint telemetry.

## Key takeaways

- The most common deployment mistake is assuming backend security suffices without securing the search layer — the index becomes a backdoor to sensitive information.
- Deletion is a pipeline property: erasure must propagate to indexes, caches, replicas and backups, with audit trails, not wait for the next full re-index.
- Notion capability statements (HIPAA alignment, customer data not used for training) are vendor claims; the guide's architecture principles are separable from them.

## Evidence

**T2** — A Notion engineer explains a permission model. Different source systems may propagate access changes at different speeds.

## Source

[Nicholas Lui](https://notion.com/en-gb/feature/enterprise-search/enterprise-search-security-the-complete-guide) · Notion · 2026-03-04
