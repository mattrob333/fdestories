---
id: "how-amazon-uses-ai-agents-to-support-compliance-screening"
title: "Amazon separates sanctions screening from case investigation"
author: "Damodar Shetyo"
organization: "Amazon"
date: "2025-11-19"
url: "https://aws.amazon.com/blogs/machine-learning/how-amazon-uses-ai-agents-to-support-compliance-screening-of-billions-of-transactions-per-day/"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["workflow-orchestration", "security-compliance-rbac", "data-quality-silos"]
software_types: ["kyc-aml-screening", "agentic-workflow"]
platforms_used: ["aws-bedrock", "aws-bedrock-agentcore", "strands-agents"]
engagement_phases: ["production-rollout", "security-governance"]
summary: "Amazon routes potential sanctions matches through high-recall screening, machine learning filters and specialized investigation agents, escalating inconclusive cases to people."
key_takeaways: ["Keep high-recall candidate screening separate from investigation.", "Escalate cases when evidence is insufficient for a determination."]
evidence_tier: "T2"
evidence_note: "Amazon describes its own compliance system. The headline transaction volume covers the screening system as a whole."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Amazon screens customers and transactions across its global businesses and subsidiaries using sanctions lists from multiple jurisdictions. Its compliance system screens approximately two billion transactions daily across more than 160 businesses. Screening compares input entities to entries on government lists. Case investigation then determines whether a candidate match warrants action.

## What went wrong

Broad initial matching is designed to capture potential matches, including false positives. The subsequent review requires evidence across different sources because names can differ in script, word order or transliteration, and addresses can vary by format. Amazon reports that manual review cycles could take days, affecting customers through transaction delays, account holds and disruptions to fulfillment.

## How they fixed it

The deployed system uses fuzzy matching and embeddings for recall, followed by conventional models that remove low-quality matches. Specialized agents review the remaining cases under investigation procedures. Separate agents examine names, addresses, entity types and identity records. A recommendation agent combines the evidence into a case summary. The orchestration agent coordinates dependencies, and human investigators handle cases with insufficient evidence or exceptional circumstances.

## Key takeaways

- Keep high-recall candidate screening separate from investigation.
- Escalate cases when evidence is insufficient for a determination.

## Evidence

**T2**. Amazon describes its own compliance system. The headline transaction volume covers the screening system as a whole.

## Source

[Damodar Shetyo](https://aws.amazon.com/blogs/machine-learning/how-amazon-uses-ai-agents-to-support-compliance-screening-of-billions-of-transactions-per-day/) · Amazon · 2025-11-19
