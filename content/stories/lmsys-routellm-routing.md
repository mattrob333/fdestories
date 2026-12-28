---
id: "lmsys-routellm-routing"
title: "RouteLLM tested which requests need a stronger model"
author: "Isaac Ong, Amjad Almahairi, Vincent Wu, Wei-Lin Chiang, Tianhao Wu, Joseph E. Gonzalez, M Waleed Kadous & Ion Stoica"
organization: "LMSYS"
date: "2024-07-01"
url: "https://www.lmsys.org/blog/2024-07-01-routellm/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["model-routing-cost", "latency-cost", "evaluation-measurement"]
software_types: ["model-routing", "llm-evaluation-harness"]
platforms_used: ["lmsys-routellm", "openai-gpt-4"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "LMSYS evaluated routers that choose between language models. Sending every request to the most expensive model leaves little room to control cost."
key_takeaways: ["Compare routing strategies against one strong model on the same questions.", "Measure cost and quality on the team’s own mix of requests."]
evidence_tier: "T1"
evidence_note: "The LMSYS team reports benchmark performance. Cost savings differed substantially between datasets."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

More capable models tend to be more expensive, so routing all queries to the largest model maximizes quality at maximum cost, while smaller models save money at lower quality. RouteLLM formalizes routing as: route every query a weaker model can handle to the weak model, everything else to the strong model, minimizing cost at high quality. The router must infer both the query's characteristics and each model's capabilities — a prediction problem trained on preference data (prompt + which of two models' responses humans preferred), starting from public Chatbot Arena data.

## What went wrong

- **Preference data is distribution-limited.** Routers trained only on Arena data performed well on MT-Bench but near-random on MMLU, attributed to most MMLU questions being out-of-distribution.
- **Random baseline is strong.** A random router between GPT-4 and Mixtral 8x7B already gets partway; routers must beat it on the performance-vs-GPT-4-calls curve.
- **Model-pair specificity.** A router tuned for one pair might not transfer to another.

## How they fixed it

- **Four router types.** Similarity-weighted ranking router, matrix factorization scoring function, BERT classifier, and causal LLM classifier, all trained on the Arena preference mix.
- **Data augmentation.** LLM-judge augmentation improved all routers on MT-Bench: matrix factorization reached 95% of GPT-4 performance at 14% GPT-4 calls (vs. 26% Arena-only, ~75% cheaper than random). Golden-label augmentation from the MMLU validation split (~1,500 samples, <2% of training data) fixed MMLU: the best causal LLM router needed only 54% GPT-4 calls for 95% of GPT-4 performance.
- **Open release.** Code, datasets and routers released (GitHub, HuggingFace) for serving and evaluating LLM routers.
- **Generalization test.** The same routers, without retraining, routed Claude 3 Opus vs. Llama 3 8B on MT-Bench with performance comparable to the original pair.

## Playbook steps

1. Frame routing as a preference-prediction problem; plot performance against strong-model call fraction, not just cost.
2. Augment preference data where the target distribution differs — a small golden-label set (~1,500) fixed an out-of-distribution failure.
3. Evaluate transfer to unseen model pairs before assuming a router survives a model swap.
4. Compare against commercial routers on your own benchmarks (the post found its routers matched Martian and Unify AI at over 40% cheaper on MT-Bench methodology).

## Key takeaways

- Benchmark results, not production deployments: MT-Bench/MMLU/GSM8K with GPT-4 Turbo vs. Mixtral 8x7B. Headline savings (85%/45%/35%) are vs. GPT-4-only at 95% of GPT-4 performance — the quality target matters.
- Router quality is data-distribution quality: Arena-only training failed on MMLU until golden-label augmentation.
- Routing is a cost lever with an eval dependency: you need preference or golden labels for your workload, and a router must be re-evaluated when either model changes.

## Evidence

**T1** — The LMSYS team reports benchmark performance. Cost savings differed substantially between datasets.

## Source

[Isaac Ong, Amjad Almahairi, Vincent Wu, Wei-Lin Chiang, Tianhao Wu, Joseph E. Gonzalez, M Waleed Kadous & Ion Stoica](https://www.lmsys.org/blog/2024-07-01-routellm/) · LMSYS · 2024-07-01
