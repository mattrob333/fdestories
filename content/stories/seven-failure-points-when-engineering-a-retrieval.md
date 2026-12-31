---
id: "seven-failure-points-when-engineering-a-retrieval"
title: "Where retrieval-augmented generation fails in practice"
author: "Scott Barnett, Stefanus Kurniawan, Srikanth Thudumu, Zach Brannelly, Mohamed Abdelrazek"
organization: "Deakin University"
date: "2024-04-14"
url: "https://acm-stag.literatumonline.com/doi/10.1145/3644815.3644945"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "hallucination-reliability"]
software_types: ["rag-enterprise-search", "llm-evaluation-harness"]
platforms_used: ["openai-gpt-4"]
engagement_phases: ["evaluation-hardening"]
summary: "Deakin University researchers studied failure points in retrieval-augmented generation across research, education and biomedical applications."
key_takeaways: ["Inspect retrieved evidence alongside the generated answer.", "Sample correct labels as well as grading disagreements."]
evidence_tier: "T1"
evidence_note: "The IEEE/ACM experience report combines an empirical BioASQ experiment with implementation lessons across three domains."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Deakin University researchers studied failure points in retrieval-augmented generation across research, education and biomedical applications. The architecture retrieves relevant documents and passes them to a model to produce an answer. Its output therefore depends on retrieval, ranking and how the model uses the selected evidence.

## What went wrong

The case studies identify failure points that can remain invisible when teams assess only final answer quality. Retrieval can fail to supply the right information, and generation still depends on how well the model extracts facts from the supplied context. For the BioASQ experiment, the researchers indexed 15,000 documents and ran 1,000 question and answer pairs with GPT-4.

## Response and open gaps

The team validated generated answers with OpenAI evals and manually inspected discrepancies, items marked incorrect and a sample marked correct. This helped distinguish patterns across the responses. The authors argue that robustness evolves as operational cases reveal failures and that an initial architecture alone cannot establish how it will perform in use.

## Key takeaways

- Inspect retrieved evidence alongside the generated answer.
- Sample correct labels as well as grading disagreements.

## Evidence

**T1**. The IEEE/ACM experience report combines an empirical BioASQ experiment with implementation lessons across three domains.

## Source

[Scott Barnett, Stefanus Kurniawan, Srikanth Thudumu, Zach Brannelly, Mohamed Abdelrazek](https://acm-stag.literatumonline.com/doi/10.1145/3644815.3644945) · Deakin University · 2024-04-14
