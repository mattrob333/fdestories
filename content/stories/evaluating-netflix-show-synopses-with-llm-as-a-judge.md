---
id: "evaluating-netflix-show-synopses-with-llm-as-a-judge"
title: "Evaluating Netflix Show Synopses with LLM-as-a-Judge"
author: "Gabriela Alessio, Cameron Taylor, and Cameron R. Wolfe"
organization: "Netflix"
date: "2026-04-10"
url: "https://netflixtechblog.com/evaluating-netflix-show-synopses-with-llm-as-a-judge-6269251e6f28"
source_type: "engineering-blog"
industries: ["media-entertainment"]
problem_types: ["evaluation-measurement", "llm-as-judge-bias", "hallucination-reliability"]
software_types: ["llm-evaluation-harness"]
platforms_used: []
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout"]
summary: "Netflix built an LLM-as-a-Judge system to score show synopses at scale. The system uses separate judges per quality criterion and factuality agents for narrow checks. It reached 85%+ agreement with creative writers on a golden set."
key_takeaways: ["Per-criterion judges beat a single all-criteria prompt.", "Binary scores and calibration improve human agreement.", "Narrow factuality agents improve reliability over broad checks.", "Judge scores correlated with streaming metrics such as take fraction and abandonment."]
evidence_tier: "T2"
evidence_note: "Named Netflix authors report first-hand evaluation work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a single prompt could score all criteria. A single prompt overloaded the model and performed poorly, so dedicated per-criterion judges worked better."
---

## Context

Netflix built an LLM-as-a-Judge system to score show synopses at scale. The system uses separate judges per quality criterion and factuality agents for narrow checks. It reached 85%+ agreement with creative writers on a golden set.

## What went wrong

- **Early human instance-level agreement was low due to subjectivity.** — *Root cause:* Uncalibrated scoring guidelines and 1-4 Likert scores.
- **Single prompt for all criteria yielded poor performance.** — *Root cause:* Prompt overload across unique criteria.
- **Initial judges failed on subjective examples and factuality checks.** — *Root cause:* Inaccurate reasoning and missing ground-truth context per facet.

## How they fixed it

- **Ran eight calibration rounds with binary scores, past examples, and an error taxonomy.** — Writer agreement reached about 80%. Trade-off: Required repeated expert review time.
- **Built a golden set with model-in-the-loop consensus and writer review of disagreements.** — Produced stable binary criteria-level labels for judge alignment. Trade-off: Added LLM aggregation step before final labels.
- **Used dedicated judges per criterion with explanation before binary score.** — Avoided overload and improved accuracy. Trade-off: More prompts to maintain per criterion.
- **Used factuality agents, each checking one narrow aspect with tailored context, and took the minimum score.** — Simplicity and narrow scope improved reliability. Trade-off: Any single agent failure fails the synopsis.
- **Applied Automatic Prompt Optimization on a dev set, then manual refinement.** — Improved initial prompt accuracy for some criteria. Trade-off: Criterion-specific prompts needed separate tuning.

## Measured outcomes and stack

- **LLM judge agreement with creative writers**: 85%+ *(first-hand)*
- **Writer agreement after calibration**: low → ~80% *(first-hand)*
- **Golden evaluation set size**: ~600 synopses *(first-hand)*
- **Initial diverse synopses labeled**: ~1,000 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=Per-criterion LLM judges, Factuality agents, LLM aggregator | enterprise=n/a

## Playbook steps

- Define quality criteria with creative experts and write guidelines with examples.
- Calibrate human raters with binary scores and disagreement review.
- Build a golden set using model-in-the-loop consensus.
- Create one judge prompt per criterion with metadata and guidelines.
- Optimize prompts on a dev set, then refine manually.
- Add longer rationales or consensus scoring where reasoning fails.
- **Trap / anti-pattern:** Do not use one prompt to evaluate all quality criteria.
- **Trap / anti-pattern:** Do not give factuality agents too much context or too many criteria.
- **Trap / anti-pattern:** Do not rely on Likert scores when binary scores improve agreement.
- **Trap / anti-pattern:** Do not use long rationales only for accuracy if experts need readable evidence.
- **Ask on scoping call:** Which quality criteria matter, and who owns the rubric?
- **Ask on scoping call:** Can experts label a calibration set with explanations?
- **Ask on scoping call:** What ground-truth context exists for each factuality check?
- **Ask on scoping call:** What member metrics should judge scores predict?

## Key takeaways

- Per-criterion judges beat a single all-criteria prompt.

- Binary scores and calibration improve human agreement.

- Narrow factuality agents improve reliability over broad checks.

- Judge scores correlated with streaming metrics such as take fraction and abandonment.

## Evidence

**T2** — Named Netflix authors report first-hand evaluation work.

## Source

[Gabriela Alessio, Cameron Taylor, and Cameron R. Wolfe](https://netflixtechblog.com/evaluating-netflix-show-synopses-with-llm-as-a-judge-6269251e6f28) · Netflix · 2026-04-10
