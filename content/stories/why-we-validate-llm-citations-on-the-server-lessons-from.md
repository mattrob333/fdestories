---
id: "why-we-validate-llm-citations-on-the-server-lessons-from"
title: "How LexVault checks citations against contract lines"
author: "Subham Mahapatra"
organization: "Brixloop"
date: "2026-09-29"
url: "https://www.devxsubh.com/blogs/validating-llm-citations-server-side-contract-ai"
source_type: "engineering-blog"
industries: ["legal"]
problem_types: ["hallucination-reliability", "unstructured-documents"]
software_types: ["clm-contract-intelligence", "rag-enterprise-search"]
platforms_used: ["postgres"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "Brixloop checks whether each cited passage exists, was available to the model and contains the quoted text."
key_takeaways: ["Test a genuine quotation attributed to the wrong lines.", "Keep interpretation under review even when the text matches exactly."]
evidence_tier: "T2"
evidence_note: "Subham Mahapatra describes the production design and illustrates the validator. A damaged scan or table can still leave the system checking inaccurate source text."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

LexVault answers contract questions using passages from numbered documents. A reader reviewing an answer needs to find the clause behind each claim. Brixloop’s first prototype built a tree from the document outline and let the model choose sections to open. Production retrieval combines that structure with vector search in PostgreSQL.

## What went wrong

A passage boundary can separate an exception from the rule it qualifies. A free-form reference to a section also leaves the server without a precise way to verify which words support the answer. Even a real line range could point to material the model never saw. The account describes these design problems without identifying a particular contract dispute.

## How they fixed it

Brixloop required structured claims with line ranges and quotations. The server rejects missing citations and reversed or nonexistent ranges. It checks every referenced line against the retrieved set, then normalizes punctuation, spacing and case before looking for the quote inside those lines. Readers can open the source, and human reviewers retain approval steps in the contract workflow.

## Key takeaways

- Test a genuine quotation attributed to the wrong lines.
- Keep interpretation under review even when the text matches exactly.

## Evidence

**T2** Subham Mahapatra describes the production design and illustrates the validator. A damaged scan or table can still leave the system checking inaccurate source text.

## Source

[Subham Mahapatra](https://www.devxsubh.com/blogs/validating-llm-citations-server-side-contract-ai) · Brixloop · 2026-09-29
