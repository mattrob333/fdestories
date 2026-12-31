---
id: "text-to-sql-for-enterprise-data-analytics"
title: "LinkedIn grounds enterprise SQL in a knowledge graph"
author: "Albert Chen"
organization: "LinkedIn"
date: "2025-07-18"
url: "https://arxiv.org/pdf/2507.14372"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["semantic-business-logic", "hallucination-reliability"]
software_types: ["text-to-sql-analytics"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "LinkedIn built a SQL chatbot that uses domain context and correction steps to cope with overlapping tables and changing data semantics."
key_takeaways: ["Use team context to rank relevant tables and examples.", "Track business meaning separately from SQL validity."]
evidence_tier: "T2"
evidence_note: "The arXiv deployment paper reports internal adoption and expert grading on an internal benchmark."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

LinkedIn built an internal chatbot for product managers, engineers, and operations staff to find data, write Trino SQL, and debug queries. Users included people familiar with business intelligence charts who had limited knowledge of the raw data. The same assistant needed to serve multiple areas of the company as tables and documentation changed.

## What went wrong

The data lake contains millions of tables. Some overlap, and some are regularly deprecated. A question about click-through rate can refer to different definitions in notifications and search. The query writer can also hallucinate table or column names. Even on the internal benchmark, experts rated only 53% of responses as correct or close to correct.

## How they fixed it

LinkedIn built a refreshed knowledge graph combining schema metadata, query logs, wikis, code, and domain knowledge. It grouped related tables and associated them with product areas. The query writer retrieves and ranks this context, and a research agent retrieves additional details when table or column references need correction. The chat interface supports follow-up clarification as well as data discovery and debugging. The paper reports over 300 weekly users. In addition to schema metadata, the graph incorporates historical query examples and domain knowledge contributed through the chatbot interface.

## Key takeaways

- Use team context to rank relevant tables and examples.
- Track business meaning separately from SQL validity.

## Evidence

**T2**

The arXiv deployment paper reports internal adoption and expert grading on an internal benchmark.

## Source

[Albert Chen](https://arxiv.org/pdf/2507.14372) · LinkedIn · 2025-07-18
