---
id: "dlthub-debugging-docs-rag"
title: "Only three of fourteen support questions passed at dltHub"
author: "Aashish Nair"
organization: "dltHub"
date: "2026-01-13"
url: "https://dlthub.com/blog/evaluating-production-rag"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "production-monitoring-drift", "unstructured-documents"]
software_types: ["rag-enterprise-search", "copilot-assistant"]
platforms_used: ["openai", "anthropic-claude", "aws-bedrock"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "The dltHub team tested its documentation assistant on questions from support conversations. The first run exposed failures that casual testing had missed."
key_takeaways: ["Keep the original questions and inspect the retrieved passages before changing the answer prompt.", "Rerun all fourteen questions after each change."]
evidence_tier: "T2"
evidence_note: "The engineers tested fourteen questions from support conversations. The three passes describe this small set."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

dhelp is an internal chatbot built by the dlt team to answer questions about running dlt pipelines. Built in 2023 against the assumptions and model capabilities of that time, it degraded noticeably as usage and expectations grew — around the same time the broader community questioned whether GPT-4 quality was degrading. The tempting response was to upgrade the model. The team instead asked: "What exactly is broken, and why?" This post covers Part 1: building a small but representative evaluation dataset, measuring the production system against it, and what the baseline revealed.

## What went wrong

- **Silent degradation.** Performance declined without any explicit change on their side, making "just upgrade the model" a guess, not a fix.
- **Hallucinations as the dominant failure mode.** Many responses contained made-up functions or classes, nonexistent configuration parameters, and confident but false statements — convincing enough to lead users into fruitless debugging loops.
- **Retrieval vs. generation ambiguity.** For vague or partially relevant answers, the team could not tell whether the retriever failed to surface the correct chunks or the generator failed to locate relevant information inside retrieved context.
- **"Technically correct, but unhelpful."** A smaller category of answers was technically accurate but missed required constraints, environment details, or caveats — indistinguishable from being wrong to the user.
- **No trustworthy baseline.** RAG quality is notoriously hard to measure; there is no unit test for "helpfulness," and synthetic datasets often optimize for the wrong things.

## How they fixed it

- **Build the eval set from real user questions.** Drawing from historical support conversations, the team selected 14 representative queries reflecting common, high-impact pain points: baseline sanity checks (simple definitional questions), needle-in-a-haystack retrieval (answer exists as a single sentence buried deep in a large page), and out-of-domain queries (correct behavior is "I don't know," not hallucination). Contrived edge cases were intentionally avoided for this first iteration.
- **Manual human ground truth first.** Evaluation was done manually by the dlt team using their own support experience as ground truth; LLM-as-a-judge automation was planned later, after a trusted reference point existed.
- **Measure before touching anything.** Production resolved 3/14 cases to the team's satisfaction. The baseline made the system's limitations explicit and gave a measurement harness: any change can be tested against the same 14 questions.
- **Sequence the fixes: generation first, then retrieval/ingestion.** Part 2 isolates the generation layer (testing newer models from OpenAI, Google, and Anthropic against the same set) before moving to deeper retrieval and ingestion changes.

## Playbook steps

1. When a probabilistic system degrades, build a small, representative, real-user eval set before changing models, prompts, or chunking.
2. Design eval cases to probe specific failure modes (sanity, needle-in-a-haystack retrieval, out-of-domain abstention) rather than chasing coverage.
3. Establish human ground truth for the first baseline; automate (LLM-as-a-judge) only after you trust the reference.
4. Isolate layers: test generation before retrieval/ingestion, so improvements are attributable.
5. Keep the eval set frozen for comparison; a score change should reflect agent performance, not eval-set drift.

## Key takeaways

- The team could finally measure how often the system failed and test each repair.
- Swapping components in a probabilistic system without understanding failure modes is rarely good engineering.
- The system was not failing for a single reason; meaningful improvement was likely from RAG configuration alone (generative model choice, embedding model choice, chunking strategy, system prompt) — but only measurement could say which lever mattered.

## Evidence

**T2** — The engineers tested fourteen questions from support conversations. The three passes describe this small set.

## Source

[Aashish Nair](https://dlthub.com/blog/evaluating-production-rag) · dltHub · 2026-01-13
