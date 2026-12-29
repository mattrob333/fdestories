---
id: "fine-tuned-modernbert-vs-claude-haiku-on-banking77-intent"
title: "Fine-tuned ModernBERT vs Claude Haiku on Banking77 intent classification"
author: "olioli9586"
organization: "Independent Engineering"
date: "unknown"
url: "https://github.com/olioli9586/tunebench"
source_type: "engineering-blog"
industries: ["financial-services"]
problem_types: ["evaluation-measurement", "latency-cost", "model-capability-gaps"]
software_types: ["fine-tuning-mlops", "llm-evaluation-harness"]
platforms_used: ["anthropic-claude", "huggingface", "docker"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The author compared TF-IDF, ModernBERT, Qwen3 LoRA, and Claude Haiku on 3,080 held-out Banking77 messages. Fine-tuned small models reached about 93.4% accuracy. Claude with 10 retrieved examples reached 94.3% but cost far more and ran slower. The int8 ModernBERT model served on CPU at about 3.9 ms per message."
key_takeaways: ["Fine-tuning bought about two points over a strong TF-IDF baseline.", "Retrieved examples mattered more than model size for Claude.", "Quantization accuracy depends on CPU kernels, not only the file.", "Small fine-tuned models can match frontier models on narrow classification at far lower cost."]
evidence_tier: "T2"
evidence_note: "Named author publishes code, per-run results, and paired tests on GitHub."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The author expected a fine-tuned small model to beat Claude on a narrow task. Claude with retrieved examples stayed slightly ahead, while zero-shot Claude fell below a TF-IDF baseline."
---

## Context

The author compared TF-IDF, ModernBERT, Qwen3 LoRA, and Claude Haiku on 3,080 held-out Banking77 messages. Fine-tuned small models reached about 93.4% accuracy. Claude with 10 retrieved examples reached 94.3% but cost far more and ran slower. The int8 ModernBERT model served on CPU at about 3.9 ms per message.



- **Other tools mentioned:** ModernBERT-base, Qwen3-0.6B, ONNX Runtime, FastAPI, Vercel, MLflow, TF-IDF, Banking77

## What went wrong

- **Zero-shot Claude scored below TF-IDF baseline.** — *Root cause:* Intent names alone did not define Banking77 label boundaries.
- **First int8 file scored 93.6% on Apple CPU but 77.4% on deployed demo.** — *Root cause:* ONNX Runtime on x86 CPUs without VNNI clamped overflowing 16-bit sums from signed 8-bit weights.
- **Remaining errors overlapped between fine-tuned model and Claude.** — *Root cause:* Ambiguous intent families and annotator label limits in Banking77.

## How they fixed it

- **Added 10 TF-IDF-retrieved labeled examples to Claude prompts.** — Accuracy rose 12 points, from 81.9% to 94.3%. Trade-off: Prompt grew by about 350 tokens and cost rose 4%.
- **Switched int8 weights to 7-bit weights that cannot overflow.** — Demo accuracy rose from 77.4% to 91.3%, matching a Xeon with VNNI. Trade-off: Plain int8 accuracy depends on CPU kernels.
- **Carved validation from train and touched test once per model.** — Prevented test-set tuning and supported paired significance tests. Trade-off: Required separate validation selection for hyperparameters and seed.

## Measured outcomes and stack

- **ModernBERT full fine-tune test accuracy**: 93.4 ± 0.5% *(first-hand)*
- **Claude Haiku zero-shot test accuracy**: 81.9% *(first-hand)*
- **Claude Haiku 10-shot test accuracy**: 81.9% → 94.3% *(first-hand)*
- **TF-IDF + logistic regression test accuracy**: 91.1% *(first-hand)*
- **int8 ONNX p50 latency**: 13 ms PyTorch CPU → 3.9 ms CPU *(first-hand)*
- **Cost per 1K requests, int8 self-hosted vs Claude 10-shot**: $0.258 → $0.000075 *(first-hand)*
- **Stack:** models=ModernBERT-base, Qwen3-0.6B + LoRA, Claude Haiku 5.5 | orchestration/RAG=TF-IDF retrieval for 10-shot Claude examples, ONNX Runtime int8 serving, FastAPI | enterprise=n/a

## Playbook steps

- Pin and hash-check the dataset, then carve validation from train.
- Run a strong TF-IDF baseline before fine-tuning.
- Fine-tune small models over 3 seeds and report mean and standard deviation.
- Use paired McNemar tests on the same held-out messages.
- Test quantized exports on the exact serving CPU before deployment.
- Use retrieved labeled examples when using a frontier model zero-shot.
- **Trap / anti-pattern:** Do not validate a quantized model only on a laptop CPU.
- **Trap / anti-pattern:** Do not assume intent names define label boundaries for zero-shot models.
- **Trap / anti-pattern:** Do not tune hyperparameters or select seeds on the test set.
- **Trap / anti-pattern:** Do not treat Banking77 ceiling scores as pure model understanding.
- **Ask on scoping call:** What is the serving CPU and does it support VNNI?
- **Ask on scoping call:** How many labeled examples exist per intent?
- **Ask on scoping call:** What accuracy gap justifies API cost and latency?
- **Ask on scoping call:** Does the task need a none-of-these class?

## Key takeaways

- Fine-tuning bought about two points over a strong TF-IDF baseline.

- Retrieved examples mattered more than model size for Claude.

- Quantization accuracy depends on CPU kernels, not only the file.

- Small fine-tuned models can match frontier models on narrow classification at far lower cost.

## Evidence

**T2** — Named author publishes code, per-run results, and paired tests on GitHub.

## Source

[olioli9586](https://github.com/olioli9586/tunebench) · Independent Engineering · unknown
