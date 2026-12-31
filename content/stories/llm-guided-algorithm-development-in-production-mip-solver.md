---
id: "llm-guided-algorithm-development-in-production-mip-solver"
title: "LLM-Guided Algorithm Development in Production MIP Solver HiGHS"
author: "Yuan Chiang, Qianlong Wang, Annan Li, Jianmin Wu, Dawei Yin, Dou Shen, Wenhui Fan"
organization: "Independent Engineering"
date: "2026-12-30"
url: "https://arxiv.org/abs/2612.47670v1"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "model-capability-gaps", "latency-cost"]
software_types: ["code-engineering-ai"]
platforms_used: []
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "The team built a framework that lets LLMs iteratively improve search rules in the HiGHS MIP solver. They exposed eight decisions as replaceable C++ functions that run without model inference at solve time. End-to-end solver performance selected advancing programs, and the LLM received tree size and LP work per node as feedback."
key_takeaways: ["A staged curriculum helped LLMs revise interacting MIP search rules.", "Performance-based selection beat single-rule tuning on held-out instances.", "Replaceable C++ functions kept solve-time execution free of model inference."]
evidence_tier: "T2"
evidence_note: "Named authors report first-hand implementation in HiGHS; source is an arXiv preprint, not peer-reviewed."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected LLM-guided edits to interacting solver rules to be hard to control. A four-stage curriculum that expanded the search space gradually produced rules that beat unmodified HiGHS at all five seeds."
---

## Context

The team built a framework that lets LLMs iteratively improve search rules in the HiGHS MIP solver. They exposed eight decisions as replaceable C++ functions that run without model inference at solve time. End-to-end solver performance selected advancing programs, and the LLM received tree size and LP work per node as feedback.



- **Other tools mentioned:** HiGHS

## What went wrong

- **MIP solver search rules interact with solver state management.** — *Root cause:* Rules for branching, node selection, and cut management are intertwined.

## How they fixed it

- **Exposed eight decisions across branching, node selection and cut management as replaceable C++ functions.** — End-to-end solver performance determined which programs advance. Trade-off: Functions execute without model inference at solve time.
- **Used a four-stage curriculum that progressively expanded the search space.** — The evolved rules outperformed unmodified HiGHS on the benchmark. Trade-off: Introduced new decisions, exposed additional solver state, and revisited interacting rules jointly.

## Measured outcomes and stack

- **Shifted geometric mean of capped solve times on 240-instance MIPLIB 2017 benchmark**: 4.88% reduction *(first-hand)*
- **Instances solved per seed on MIPLIB 2017 benchmark**: 4.6 more instances per seed on average *(first-hand)*
- **Mean reduction on 104 instances outside the fitness set**: 6.30% *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Four-stage curriculum for LLM-guided rule evolution | enterprise=HiGHS

## Playbook steps

- Expose solver decisions as replaceable functions that run without model inference.
- Use end-to-end performance to select advancing programs.
- Give the LLM tree size and LP work per node as feedback.
- Expand the search space in stages and revisit interacting rules jointly.
- Test evolved rules on instances outside the fitness set.
- **Trap / anti-pattern:** Do not rely on model inference at solve time for the exposed decision functions.
- **Ask on scoping call:** Which solver decisions can be isolated as replaceable functions?
- **Ask on scoping call:** What end-to-end performance metric will select advancing programs?
- **Ask on scoping call:** What solver state can be safely exposed as feedback?

## Key takeaways

- A staged curriculum helped LLMs revise interacting MIP search rules.

- Performance-based selection beat single-rule tuning on held-out instances.

- Replaceable C++ functions kept solve-time execution free of model inference.

## Evidence

**T2** — Named authors report first-hand implementation in HiGHS; source is an arXiv preprint, not peer-reviewed.

## Source

[Yuan Chiang, Qianlong Wang, Annan Li, Jianmin Wu, Dawei Yin, Dou Shen, Wenhui Fan](https://arxiv.org/abs/2612.47670v1) · Independent Engineering · 2026-12-30
