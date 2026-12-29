---
id: "small-fine-tuned-qwen3-4b-vs-claude-opus-on-banking77"
title: "Small fine-tuned Qwen3-4B vs Claude Opus on Banking77 intent routing"
author: "Vishal Jadhav"
organization: "Independent Engineering"
date: "unknown"
url: "https://github.com/Vc555s/small-vs-frontier"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "latency-cost"]
software_types: ["llm-evaluation-harness", "model-routing"]
platforms_used: ["anthropic-claude", "github", "claude-code"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The author fine-tuned Qwen3-4B with LoRA on Banking77 intent data. With 9,993 labels it reached 94.3% accuracy on 500 test messages. Claude Opus 5.5 with five retrieved examples reached 94.2% on the same set."
key_takeaways: ["A fine-tuned 4B model can match a frontier model on one narrow intent task.", "Retrieved examples help the frontier model more at low label counts.", "Most top-system errors traced to wrong or ambiguous gold labels.", "Self-hosting pays off only above roughly 40–260 requests per hour."]
evidence_tier: "T2"
evidence_note: "Named author published code, predictions, and reports for a controlled comparison."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a frontier model to lead on a narrow routing task. The fine-tuned 4B model matched it with full data, but needed about five times more labels at equal performance."
---

## Context

The author fine-tuned Qwen3-4B with LoRA on Banking77 intent data. With 9,993 labels it reached 94.3% accuracy on 500 test messages. Claude Opus 5.5 with five retrieved examples reached 94.2% on the same set.



- **Other tools mentioned:** Qwen3-4B, LoRA, ModernBERT-base, bge-small-en-v1.5, Quadro RTX 6000

## What went wrong

- **Remaining errors were mostly dataset issues, not model errors.** — *Root cause:* Manual review of 22 shared errors found 7 wrong gold labels and 14 ambiguous messages.
- **Claude Haiku 5.5 returned the wrong number of labels for batches of 25.** — *Root cause:* Batch format handling, not necessarily model capability.
- **Full-data fine-tuned model always picked one of 77 intents.** — *Root cause:* It was not trained to reject out-of-scope messages.

## How they fixed it

- **Used the same 500 test messages, fixed seed, and exact-match scoring for every system.** — It allowed paired statistical tests across systems. Trade-off: Claude was run only on 500 messages, not the full 3,076.
- **Added 200 out-of-scope training examples for the router model.** — Out-of-scope recall reached 99.0%. Trade-off: Required separate training from the full-data closed-set model.
- **Shuffled message order before sending batches to Claude.** — It prevented label order in the sorted test file from leaking. Trade-off: Changed one protocol detail after seeing a result.

## Measured outcomes and stack

- **Qwen3-4B + LoRA accuracy, 9,993 labels, 500 test**: 94.3% *(first-hand)*
- **Claude Opus 5.5 with 5 retrieved examples, 500 test**: 94.2% *(first-hand)*
- **Accuracy at 2,000 labels: Claude with examples vs fine-tuned Qwen3-4B**: 94.2% vs 90.5% *(first-hand)*
- **Qwen3-4B accuracy with 100 labels**: 76% *(first-hand)*
- **Inference cost per 1,000 requests: Qwen3-4B vs Claude with examples**: €0.002–0.012 vs ≈ $1.91 *(first-hand)*
- **Out-of-scope recall with 200 out-of-scope examples**: 99.0% *(first-hand)*
- **Stack:** models=Qwen3-4B, Claude Opus 5.5, ModernBERT-base, bge-small-en-v1.5 | orchestration/RAG=Retrieved examples by cosine similarity, LoRA fine-tuning | enterprise=n/a

## Playbook steps

- Fix the test set, seed, prompts, and scoring before training.
- Compare fine-tuning against retrieved-example prompting at equal label counts.
- Use paired tests and correction for multiple comparisons.
- Publish every prediction and generate reports from result files.
- Add out-of-scope examples before using a router in production.
- **Trap / anti-pattern:** Do not send sorted test batches to a frontier model; label order can leak.
- **Trap / anti-pattern:** Do not treat batch-format failures as pure model capability failures.
- **Trap / anti-pattern:** Do not deploy a closed-set router without abstention and human review.
- **Trap / anti-pattern:** Do not compare inference cost alone with total cost of ownership.
- **Ask on scoping call:** How many labelled examples are available per intent?
- **Ask on scoping call:** Can the task stay closed-set, or must the system reject out-of-scope messages?
- **Ask on scoping call:** What request volume justifies running a model on owned infrastructure?
- **Ask on scoping call:** Is the dataset ceiling close enough that small accuracy gaps do not matter?

## Key takeaways

- A fine-tuned 4B model can match a frontier model on one narrow intent task.

- Retrieved examples help the frontier model more at low label counts.

- Most top-system errors traced to wrong or ambiguous gold labels.

- Self-hosting pays off only above roughly 40–260 requests per hour.

## Evidence

**T2** — Named author published code, predictions, and reports for a controlled comparison.

## Source

[Vishal Jadhav](https://github.com/Vc555s/small-vs-frontier) · Independent Engineering · unknown
