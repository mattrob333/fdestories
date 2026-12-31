---
id: "building-an-agentic-harness-that-outlasts-the-model"
title: "Shopify verifies AI code review findings before assigning severity"
author: "Zack Deveau"
organization: "Shopify"
date: "2026-07-29"
url: "https://shopify.engineering/building-an-agentic-harness-that-outlasts-the-model"
source_type: "engineering-blog"
industries: ["retail-ecommerce"]
problem_types: ["evaluation-measurement", "hallucination-reliability"]
software_types: ["code-engineering-ai"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "Shopify found that stronger security models produced more candidate findings, which still required evidence before developers could act on them."
key_takeaways: ["Require supporting evidence before assigning severity.", "Keep human assessment and authorized application tests in the review process."]
evidence_tier: "T2"
evidence_note: "Shopify describes its internal application security review and reports how one audit's findings changed after validation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Shopify's application security group reviews its own software to protect merchant and buyer data. The group had an internal review harness and evaluated newer security-tuned models inside that environment. The practical question was whether findings arrived with enough evidence for developers to tell which issues mattered.

## What went wrong

The strongest models in the evaluation found more candidate issues. That also increased the amount of confirmation work. In one audit, the model proposed more than 30 findings. Reviewers ultimately downgraded every candidate to low or medium severity, marked it as a false positive, or classified it as a defense-in-depth improvement. Candidate volume alone would have misrepresented the severity of that audit.

## How they fixed it

The team required executable evidence from existing application test infrastructure and applied a shared severity rubric before reporting findings. Reviewers considered whether other controls already reduced the impact. Developers received draft changes with the evidence and suggested remediation for review. The post describes review across more than 80 applications, including Shopify Core, as reported by the team that built the system. Shopify separates a candidate report from an actionable finding so developers can assess the evidence and its implications for the application under review.

## Key takeaways

- Require supporting evidence before assigning severity.
- Keep human assessment and authorized application tests in the review process.

## Evidence

**T2**

Shopify describes its internal application security review and reports how one audit's findings changed after validation.

## Source

[Zack Deveau](https://shopify.engineering/building-an-agentic-harness-that-outlasts-the-model) · Shopify · 2026-07-29
