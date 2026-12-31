---
id: "anzen-building-robust-legal-document-processing"
title: "Anzen restored question and answer pairs lost during OCR"
author: "Cam Featstra"
organization: "Anzen"
date: "unknown"
url: "https://www.zenml.io/llmops-database/building-robust-legal-document-processing-applications-with-llms"
source_type: "case-study"
industries: ["insurance"]
problem_types: ["unstructured-documents", "data-quality-silos"]
software_types: ["document-extraction-idp"]
platforms_used: []
engagement_phases: ["data-integration"]
summary: "Anzen used LayoutLM with optical character recognition to preserve which answers belonged to which questions on insurance forms."
key_takeaways: ["Inspect question and answer pairings after conversion on forms with tables and checkboxes.", "Measure document routing separately from the accuracy of individual extracted fields."]
evidence_tier: "T5"
evidence_note: "ZenML summarizes a presentation by Cam Featstra. The reported 99.9% accuracy concerns classification across document types and provides no field-level extraction rate."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Insurance applications arrive with different layouts. One form may arrange responses in a table while another uses checkboxes alongside individual questions. Anzen needed a text representation that a language model could interpret after the original visual arrangement had been removed. It also needed to separate applications from other documents before paying for extraction.

## What went wrong

Basic optical character recognition lost the relationships between questions and answers. Recognizing the individual words on the page left a separate problem for the next stage. An answer taken out of its row or separated from the question it belonged to could no longer be interpreted reliably from the extracted text alone.

## How they fixed it

Anzen used a dedicated classifier to identify insurance applications and sent only confirmed applications onward for language model processing. LayoutLM identified which parts of the page contained questions and which contained responses. Anzen combined that layout information with recognized text to reconstruct the form’s logical structure before handing it to the language model.

## Key takeaways

- Inspect question and answer pairings after conversion on forms with tables and checkboxes.
- Measure document routing separately from the accuracy of individual extracted fields.

## Evidence

**T5** ZenML summarizes a presentation by Cam Featstra. The reported 99.9% accuracy concerns classification across document types and provides no field-level extraction rate.

## Source

[Cam Featstra](https://www.zenml.io/llmops-database/building-robust-legal-document-processing-applications-with-llms) · Anzen · unknown
