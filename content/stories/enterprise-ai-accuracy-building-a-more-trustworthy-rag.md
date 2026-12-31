---
id: "enterprise-ai-accuracy-building-a-more-trustworthy-rag"
title: "Salesforce traced retrieval errors back to document parsing"
author: "Sivakumar Shanmugam, Kartik Muktinutalapati and Palani Ramanathan"
organization: "Salesforce"
date: "2026-09-09"
url: "https://engineering.salesforce.com/enterprise-ai-accuracy-building-a-more-trustworthy-rag-application/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["unstructured-documents", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "document-extraction-idp"]
platforms_used: []
engagement_phases: ["data-integration", "evaluation-hardening"]
summary: "Salesforce measured about 46% accuracy on complex enterprise documents with a pipeline that exceeded 90% on standard text retrieval tests."
key_takeaways: ["Trace a missing table heading back through retrieval and ingestion.", "Keep staged parsing results separate from the full enterprise benchmark."]
evidence_tier: "T2"
evidence_note: "The engineers describe two different evaluations. The staged result cannot establish the gain from the broader 46% baseline."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Customer documents included information whose meaning depended on layout. A value in a table could depend on a merged header, a row label and text on another page. A retrieval benchmark built around clean prose gave the team little information about whether those relationships survived ingestion.

## What went wrong

When a parser treated the continuation of a table as a separate object, the second page could lose the headings needed to interpret its values. Splitting the remaining rows at a token limit could further separate related material. A search could then return a relevant fragment that lacked the information needed to answer the question.

## How they fixed it

Salesforce worked backward from incorrect answers. The team checked whether the model had received sufficient evidence, whether retrieval had returned the required chunks and whether those chunks ever contained the original information. Its Intelligent Parsing implementation selected processing by page complexity. In a separate staged test, adding that component raised accuracy from 65.1% to 84.4%.

## Key takeaways

- Trace a missing table heading back through retrieval and ingestion.
- Keep staged parsing results separate from the full enterprise benchmark.

## Evidence

**T2** The engineers describe two different evaluations. The staged result cannot establish the gain from the broader 46% baseline.

## Source

[Sivakumar Shanmugam, Kartik Muktinutalapati and Palani Ramanathan](https://engineering.salesforce.com/enterprise-ai-accuracy-building-a-more-trustworthy-rag-application/) · Salesforce · 2026-09-09
