---
id: "practical-llm-security-advice-from-the-nvidia-ai-red-team"
title: "How retrieval systems lose document permissions"
author: "Rich Harang"
organization: "NVIDIA"
date: "2025-10-02"
url: "https://developer.nvidia.com/blog/practical-llm-security-advice-from-the-nvidia-ai-red-team/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["enterprise-search-permissions", "prompt-injection-exfiltration"]
software_types: ["rag-enterprise-search", "agent-security-guardrails"]
platforms_used: []
engagement_phases: ["security-governance", "data-integration"]
summary: "NVIDIA reviewers found that broad read credentials and delayed permission updates could expose restricted information through retrieval systems."
key_takeaways: ["Compare a user's search results with their current access in the original application.", "Consider who can supply documents as well as who can read them."]
evidence_tier: "T2"
evidence_note: "NVIDIA reports recurring assessment findings and design recommendations. The article gives no remediation outcome for a named deployment."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

An employee asking a question about workplace records depends on access decisions made in the original document store. NVIDIA's AI Red Team describes recurring weaknesses across application reviews, including systems that copy material from collaboration tools into a separate retrieval store.

## What went wrong

A document shared too widely at its source can carry that mistake into the index. Even when the original permissions are correct, ingestion can use credentials with broader access than the person asking the question. Changes to access rights can also arrive late.

The retrieval store sometimes failed to preserve the source system's effective permissions for each user, including recent revocations.

## Response and open gaps

Write access creates a separate concern. Incoming mail can introduce untrusted content into a result even when the recipient has permission to read it. The reviewers suggest separating external mail and letting users narrow document sources by ownership or organization.

The authors recommend reviewing delegated authorization so retrieval respects the requesting user's access to each source.

## Key takeaways

- Compare a user's search results with their current access in the original application.
- Consider who can supply documents as well as who can read them.

## Evidence

**T2** NVIDIA reports recurring assessment findings and design recommendations. The article gives no remediation outcome for a named deployment.

## Source

[Rich Harang](https://developer.nvidia.com/blog/practical-llm-security-advice-from-the-nvidia-ai-red-team/) · NVIDIA · 2025-10-02
