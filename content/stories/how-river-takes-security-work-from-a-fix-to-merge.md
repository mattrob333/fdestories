---
id: "how-river-takes-security-work-from-a-fix-to-merge"
title: "How Shopify River verifies security fixes through merge"
author: "Erin Son and Kaiyi Li"
organization: "Shopify"
date: "2026-09-02"
url: "https://shopify.engineering/river-vulnerability-remediation"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["workflow-orchestration", "security-compliance-rbac"]
software_types: ["agent-security-guardrails", "agentic-workflow"]
platforms_used: ["shopify", "github", "slack"]
engagement_phases: ["production-rollout", "evaluation-hardening"]
summary: "Shopify added a remediation workflow that reconciles findings with current repository state, checks fresh CI results, and verifies that approved merges resolve the issue."
key_takeaways: ["Tie CI results to the commit under review.", "Confirm remediation against the repository after the merge."]
evidence_tier: "T2"
evidence_note: "Shopify's engineering account reports live workflow examples and an approximately 70% reduction in its open dependency backlog in the first 11 days."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Shopify already had systems that could draft patches for dependencies and application code. River, an AI agent used in Slack, coordinates the work that follows a draft. It tracks the repository, pull request, vulnerability record, and handoff to the engineers who own the code.

## What went wrong

A draft patch could become stale while waiting for review. In one batch, replaying old lockfiles would have undone unrelated upgrades. CI notifications could arrive for a commit that had already been superseded by a rebase. A ledger entry could also keep listing a pull request as open after its status had changed.

## How they fixed it

River reconciles its ledger with live records and checks whether a finding still needs action. It updates eligible dependency changes using the current lockfile and checks that CI results correspond to the new commit. It preserves branches taken over by humans, presents the outstanding decision and supporting evidence to owners, and checks repository and dependency state after a merge.

## Key takeaways

- Tie CI results to the commit under review.
- Confirm remediation against the repository after the merge.

## Evidence

**T2**. Shopify's engineering account reports live workflow examples and an approximately 70% reduction in its open dependency backlog in the first 11 days.

## Source

[Erin Son and Kaiyi Li](https://shopify.engineering/river-vulnerability-remediation) · Shopify · 2026-09-02
