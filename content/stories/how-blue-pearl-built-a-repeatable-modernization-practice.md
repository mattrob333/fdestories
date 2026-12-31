---
id: "how-blue-pearl-built-a-repeatable-modernization-practice"
title: "Blue Pearl replaced fragile spreadsheet reporting with a reviewed migration"
author: "IBM Product Blog"
organization: "IBM"
date: "2026-10-02"
url: "https://www.ibm.com/new/product-blog/how-blue-pearl-built-a-repeatable-modernization-practice-with-ibm-bob"
source_type: "case-study"
industries: ["financial-services"]
problem_types: ["legacy-code-modernization", "legacy-integration"]
software_types: ["legacy-code-modernization"]
platforms_used: ["aws-lambda"]
engagement_phases: ["data-integration", "evaluation-hardening"]
summary: "Blue Pearl used IBM Bob to map undocumented VBA rules and moved an investment firm's reporting into a cloud workflow. Engineers ran both processes in parallel to check parity before cutover."
key_takeaways: ["Normalize workbook formats before applying reporting rules.", "Use results from both workflows to check parity before cutover."]
evidence_tier: "T3"
evidence_note: "IBM's unbylined vendor case study attributes the processing-time improvement to Blue Pearl. Its other migration example is still under evaluation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

An Australian investment firm's operations team used eight workbooks and two linked macros for daily portfolio reporting and reconciliation. One macro prepared the daily worksheets and distribution emails. The other used those outputs for intraday processing. Blue Pearl's migration had to preserve the calculations and classifications accumulated inside the macros.

## What went wrong

The workflow depended on file formats and spreadsheet layout. Formatting changes or Excel failures could interrupt downstream work. The process had no centralized logging, automated recovery, or durable audit trail. Blue Pearl had to uncover undocumented behavior before its engineers could tell whether a conversion preserved it.

## How they fixed it

Blue Pearl used IBM Bob to map dependencies, document business rules, and establish a test baseline. A configuration-driven ingestion layer normalized the workbooks before Python services ran validation and reconciliation. Engineers ran the old and new workflows together to check parity before cutover. IBM reports that Blue Pearl reduced daily processing time by more than 90%.

## Key takeaways

- Normalize workbook formats before applying reporting rules.
- Use results from both workflows to check parity before cutover.

## Evidence

**T3**. IBM's unbylined vendor case study attributes the processing-time improvement to Blue Pearl. Its other migration example is still under evaluation.

## Source

[IBM Product Blog](https://www.ibm.com/new/product-blog/how-blue-pearl-built-a-repeatable-modernization-practice-with-ibm-bob) · IBM · 2026-10-02
