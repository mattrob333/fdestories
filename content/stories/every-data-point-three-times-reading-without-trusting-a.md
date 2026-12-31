---
id: "every-data-point-three-times-reading-without-trusting-a"
title: "Ardora AI cross-checks customs document readings"
author: "Ardora AI Engineering"
organization: "Ardora AI"
date: "unknown"
url: "https://ardoratech.ai/en/blog/cada-dato-tres-veces.html"
source_type: "engineering-blog"
industries: ["logistics-supply-chain"]
problem_types: ["unstructured-documents", "hallucination-reliability"]
software_types: ["customs-document-processing", "document-extraction-idp"]
platforms_used: ["airflow", "postgres", "ollama", "google-gemini"]
engagement_phases: ["data-integration"]
summary: "Ardora AI replaced single-pass customs extraction with staged reading, deterministic checks, and escalation of unresolved values."
key_takeaways: ["Use objective checks for objectively verifiable fields.", "Preserve candidate values and evidence when a field requires review."]
evidence_tier: "T2"
evidence_note: "Ardora AI describes misreads found in real files and the pipeline that entered production after pre-production testing."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

An import clearance begins with emails containing invoices, packing lists, bills of lading, and certificates. Ardora AI built a workflow with a customs agency to ingest those documents, extract fields, check regulations, and prepare submissions. A single PDF can contain multiple distinct documents, and a page that appears digital can have a raster image precisely where a required value appears.

## What went wrong

Initially a vision model read a page directly into structured output while another model handled procedure rules. On real low-resolution scans, some apparent contradictions across documents turned out to be misread or transposed characters. The model supplied values without marking its doubt. In audited validations, it also missed required-document absences and overlooked signatures dated after departure.

## How they fixed it

Ardora AI moved to a resumable pipeline covering document format, rendering, transcription, splitting, extraction, consistency review, and validation. It uses three blind readings and numeric decision logic, checks container digits, and passes verified facts into the model's validation context. An unresolved field stays empty with candidates and a reason for human review. The decision log records evidence and rejected alternatives, allowing the team to rerun consistency checks without repeating recognition.

## Key takeaways

- Use objective checks for objectively verifiable fields.
- Preserve candidate values and evidence when a field requires review.

## Evidence

**T2**

Ardora AI describes misreads found in real files and the pipeline that entered production after pre-production testing.

## Source

[Ardora AI Engineering](https://ardoratech.ai/en/blog/cada-dato-tres-veces.html) · Ardora AI · unknown
