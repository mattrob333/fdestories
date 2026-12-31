---
id: "how-ramp-fixes-merchant-matches-with-ai-ramp-builders-blog"
title: "Ramp uses receipt evidence to correct merchant matches"
author: "Chami Lamelas and Anton Biryukov"
organization: "Ramp"
date: "2025-06-16"
url: "https://engineering.ramp.com/post/fixing-merchant-classifications-with-ai"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["semantic-business-logic", "data-quality-silos"]
software_types: ["customer-support-automation", "rag-enterprise-search"]
platforms_used: []
engagement_phases: ["data-integration", "production-rollout"]
summary: "Ramp built an agent to resolve customer-reported merchant classification errors using transaction metadata, receipts, memos and action guardrails."
key_takeaways: ["Use receipts and transaction context to corroborate classification changes.", "Scope allowed actions to the request and merchant record."]
evidence_tier: "T2"
evidence_note: "Ramp engineers describe their production workflow and report resolution speed. The excerpt does not give the number of reports monitored."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Ramp maps card transactions to merchant records with a readable name, category and website. Customers use those classifications to analyze spending and limit funds to specific merchants. Several card acceptors can belong to the same merchant. When a classification is wrong, a user can submit a proposed merchant name, website and category from the transaction.

## What went wrong

Payment processor metadata does not always identify the business. A merchant category code can be ambiguous for a business that sells multiple kinds of services. A common descriptor can also be shared by multiple government agencies, and an online transaction location may differ from where the service is used. Earlier correction requests involved support, finance and engineering, consuming hours of employee time.

## How they fixed it

Ramp built an agent that combines embeddings and analytical queries with multimodal retrieval. It considers the acceptor name and category code alongside fields extracted from related receipts and memos supplied by users. The team added action limits based on the nature of the request and the merchant involved. Ramp reports that customers can be unblocked in under ten seconds.

## Key takeaways

- Use receipts and transaction context to corroborate classification changes.
- Scope allowed actions to the request and merchant record.

## Evidence

**T2**. Ramp engineers describe their production workflow and report resolution speed. The excerpt does not give the number of reports monitored.

## Source

[Chami Lamelas and Anton Biryukov](https://engineering.ramp.com/post/fixing-merchant-classifications-with-ai) · Ramp · 2025-06-16
