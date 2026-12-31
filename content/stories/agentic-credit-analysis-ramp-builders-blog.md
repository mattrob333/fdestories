---
id: "agentic-credit-analysis-ramp-builders-blog"
title: "Ramp recalculates earnings before using agent-extracted financials"
author: "Blake Williams, Rohan Goel, Jake Pappo, Avery Geller, Mueed Rehman"
organization: "Ramp"
date: "2026-10-22"
url: "https://engineering.ramp.com/post/credit-analysis-using-semantics"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["semantic-business-logic", "hallucination-reliability", "unstructured-documents"]
software_types: ["document-extraction-idp", "underwriting-assistant"]
platforms_used: []
engagement_phases: ["data-integration", "evaluation-hardening"]
summary: "Ramp separates financial statement extraction from credit calculations. Code recalculates metrics, flags missing inputs and excludes ambiguous duplicates."
key_takeaways: ["Preserve the source location for every extracted line item.", "Distinguish a reported figure from a calculation that reconciles against its inputs."]
evidence_tier: "T2"
evidence_note: "Ramp reports that a downstream model automated more than 30% of previously manual account reviews. That figure describes review volume and gives no error rate."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Bank activity can miss an unpaid invoice or a loan payment coming due. Ramp needed information from financial statements to fill those gaps in business credit reviews. Analysts had to convert statements with different layouts and accounting practices into a consistent set of figures for comparison.

## What went wrong

The same expense could change the credit assessment depending on how the business classified it. A company might capitalize routine repairs and add depreciation back to adjusted earnings. Ramp analysts could consider those repairs recurring operating costs. Even with a clear definition, counting a source figure twice would distort the result.

## How they fixed it

Operations and strategy specialists defined each metric and its industry exceptions. The agent extracted line items and periods. For EBITDA, code combined net income, interest, taxes, depreciation and amortization. Missing inputs triggered a clearly marked fallback to the reported figure. When line items pointed to exactly the same source information, Ramp excluded the ambiguous metric. Analysts could open the supporting cell or page region and explain corrections for the next review.

## Key takeaways

- Preserve the source location for every extracted line item.
- Distinguish a reported figure from a calculation that reconciles against its inputs.

## Evidence

**T2** Ramp reports that a downstream model automated more than 30% of previously manual account reviews. That figure describes review volume and gives no error rate.

## Source

[Blake Williams, Rohan Goel, Jake Pappo, Avery Geller, Mueed Rehman](https://engineering.ramp.com/post/credit-analysis-using-semantics) · Ramp · 2026-10-22
