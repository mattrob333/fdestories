---
id: "on-device-receipt-matching-with-apple-intelligence-at-ramp"
title: "On-Device Receipt Matching with Apple Intelligence at Ramp"
author: "Kabir Oberai"
organization: "Ramp"
date: "2026-04-13"
url: "https://engineering.ramp.com/post/apple-intelligence-receipt-matching"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "unstructured-documents"]
software_types: ["document-extraction-idp", "llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Ramp built on-device receipt detection for its iOS app to keep photos private. String matching failed on messy real receipts. A single Apple Intelligence prompt also failed evals. Split prompts with chain-of-thought improved precision and recall."
key_takeaways: ["Real receipt data breaks exact string assumptions.", "Evals exposed failures that manual testing missed.", "Split prompts and chain-of-thought improved both precision and recall.", "Production precision lagged eval precision, so monitor both."]
evidence_tier: "T2"
evidence_note: "Named first-hand engineering account from Ramp iOS team."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected exact string checks for merchant, date, and amount to match receipts. Real receipts used abbreviations, alternate formats, and imperfect OCR, causing many false negatives."
---

## Context

Ramp built on-device receipt detection for its iOS app to keep photos private. String matching failed on messy real receipts. A single Apple Intelligence prompt also failed evals. Split prompts with chain-of-thought improved precision and recall.



- **Other tools mentioned:** Apple Intelligence, FoundationModels API, Vision.RecognizeTextRequest, PhotoKit, BGProcessingTask, Hex, AWS S3

## What went wrong

- **String matching missed many valid receipts.** — *Root cause:* Amounts, merchant names, and OCR text varied in format and spelling.
- **Single LLM prompt hallucinated matches.** — *Root cause:* Small on-device model with limited context took shortcuts and imagined text.
- **Initial tests looked perfect without evals.** — *Root cause:* Testing used only a couple of receipts from the author's photo library.

## How they fixed it

- **Built an eval harness with hundreds of employee transactions and receipt images.** — It tested correct and unrelated transaction pairs and exposed low precision and recall. Trade-off: Required access-controlled download of S3 images and a separate iOS eval target.
- **Split matching into separate merchant, date, and amount prompts.** — Each prompt forced attention on one check instead of one combined decision. Trade-off: More model calls per receipt.
- **Added chain-of-thought freeform reasoning before each answer.** — The model reasoned step by step before returning a structured result. Trade-off: More output tokens and latency.

## Measured outcomes and stack

- **Version 2.0 eval recall**: 7% *(first-hand)*
- **Version 2.0 eval precision**: 35% *(first-hand)*
- **Version 2.1 eval recall**: 7% → 24% *(first-hand)*
- **Version 2.1 eval precision**: 35% → 83% *(first-hand)*
- **Version 2.1 production precision**: 66% *(first-hand)*
- **Version 2.1 production recall**: 18% *(first-hand)*
- **Stack:** models=Apple Intelligence on-device model | orchestration/RAG=BGProcessingTask, PhotoKit, Vision OCR, FoundationModels LanguageModelSession | enterprise=Ramp iOS app, AWS S3

## Playbook steps

- Run OCR on-device and keep photos and OCR text on device.
- Build evals from real transactions before trusting manual tests.
- Test each receipt against correct and unrelated transactions.
- Split combined match questions into separate merchant, date, and amount checks.
- Require freeform reasoning before structured yes or no answers.
- Measure precision and recall in evals and in production separately.
- **Trap / anti-pattern:** Do not rely on exact string matching for merchant names and amounts.
- **Trap / anti-pattern:** Do not ship a small on-device model after testing only a few examples.
- **Trap / anti-pattern:** Do not ask one prompt to verify merchant, date, and amount at once.
- **Trap / anti-pattern:** Do not ignore hallucinated claims that text is present when it is absent.
- **Ask on scoping call:** Can matching run entirely on device for privacy?
- **Ask on scoping call:** What share of receipts use abbreviations or alternate merchant names?
- **Ask on scoping call:** What precision level keeps user trust when suggestions are declined?
- **Ask on scoping call:** How many real transaction and receipt pairs are available for evals?

## Key takeaways

- Real receipt data breaks exact string assumptions.

- Evals exposed failures that manual testing missed.

- Split prompts and chain-of-thought improved both precision and recall.

- Production precision lagged eval precision, so monitor both.

## Evidence

**T2** — Named first-hand engineering account from Ramp iOS team.

## Source

[Kabir Oberai](https://engineering.ramp.com/post/apple-intelligence-receipt-matching) · Ramp · 2026-04-13
