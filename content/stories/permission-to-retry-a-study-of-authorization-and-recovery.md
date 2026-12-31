---
id: "permission-to-retry-a-study-of-authorization-and-recovery"
title: "Testing whether agent retries stay authorized after a lost acknowledgement"
author: "Deekshith Marla, Kushagra Bhatnagar"
organization: "Arya.ai, an Aurionpro company"
date: "2026-10-22"
url: "https://arxiv.org/abs/2610.31916"
source_type: "research-paper"
industries: ["horizontal-enterprise", "financial-services"]
problem_types: ["agent-excessive-agency", "workflow-orchestration", "audit-evidence-governance", "evaluation-measurement"]
software_types: ["agentic-workflow", "agent-security-guardrails"]
platforms_used: ["langgraph"]
engagement_phases: ["evaluation-hardening", "security-governance"]
summary: "A conformance study of 336 histories on LangGraph and Temporal compared recovery policies when permissions change and outcomes are uncertain. Only retained-ledger reconciliation passed all 42 histories per host."
key_takeaways: ["Treat permission to retry, evidence of an effect and permission to reconcile as separate checks.", "A missing acknowledgement does not prove the action failed.", "Score recovery against what the provider actually did, hidden from the application."]
evidence_tier: "T2"
evidence_note: "A vendor-authored arXiv preprint using a synthetic refund and scripted approvals. The compared policies are the authors' own ablations rather than framework defaults."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Deekshith Marla and Kushagra Bhatnagar of Arya.ai study what happens when a durable agent resumes a consequential action. Their example is an approved refund that the service commits, after which the acknowledgement is lost and the initiating user loses write permission. The campaign crossed 14 schedules, three provider contracts and four application policies on native LangGraph and Temporal hosts, scoring each history against a provider effect ledger the recovering application could not see.

## What went wrong

Resuming from a checkpoint does not settle what the agent may do next. Repeating the request can create a duplicate refund. Treating silence as failure can release an obligation too early, and abandoning every continuation can block legitimate recovery. Of 42 histories per host, cached retry passed 30, revalidation before retry passed 36, and stable-key retry passed 31. Both hosts produced identical checked outcomes across all 168 paired cells, which points to application policy as the deciding factor in this design.

## How they fixed it

The study implemented retained-ledger reconciliation, which passed all 42 histories on each host: 21 checked completions, 15 denials and six unknown outcomes with reservations kept in place. Reconciliation is read-only and uses its own capability that survives write revocation, so it can settle a past effect without authorizing another write. A repeat dispatch needs current write authority plus either a live stable-key deduplication contract or certified closure of the earlier attempt. A separate 16-case component study exercised the InfinityOS authority and recovery code over repository fakes. These results come from a bounded benchmark, not live refunds.

## Key takeaways

- Treat permission to retry, evidence of an effect and permission to reconcile as separate checks.
- A missing acknowledgement does not prove the action failed.
- Score recovery against what the provider actually did, hidden from the application.

## Evidence

**T2**: A vendor-authored arXiv preprint using a synthetic refund and scripted approvals. The compared policies are the authors' own ablations rather than framework defaults.

## Source

[Deekshith Marla, Kushagra Bhatnagar](https://arxiv.org/abs/2610.31916) · Arya.ai, an Aurionpro company · 2026-10-22
