---
id: "judging-the-judges-bias-mitigation-in-llm-as-a-judge"
title: "Judging the Judges: Bias Mitigation in LLM-as-a-Judge Pipelines"
author: "Sadman Kabir Soumik"
organization: "arxiv.org"
date: "2026-04-25"
url: "https://arxiv.org/abs/2604.23178"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["llm-as-judge-bias", "evaluation-measurement"]
software_types: ["llm-evaluation-harness"]
platforms_used: ["google-gemini", "anthropic-claude", "openai", "openai-gpt-4"]
engagement_phases: ["evaluation-hardening", "discovery-scoping"]
summary: "The study compared nine debiasing strategies across five judge models. Gemini 2.5 Flash with the Combined Budget strategy reached 71.0% agreement at about $0.001 per evaluation. Style bias dominated position bias across tested models."
key_takeaways: ["Debiasing can make a mid-tier judge outperform frontier judges.", "Style bias is larger than position bias in tested models.", "Verbosity bias direction depends on the judge model."]
evidence_tier: "T1"
evidence_note: "Named independent researcher; published in Transactions on Machine Learning Research with reported experiments."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "Frontier judges were expected to give the best agreement. A mid-tier model with debiasing reached higher agreement at about 15x lower cost."
---

## Context

The study compared nine debiasing strategies across five judge models. Gemini 2.5 Flash with the Combined Budget strategy reached 71.0% agreement at about $0.001 per evaluation. Style bias dominated position bias across tested models.



- **Other tools mentioned:** Gemini 2.5 Flash, Gemini Pro, Claude Sonnet 4, GPT-4o, Llama, MT-Bench, LLMBar

## What went wrong

- **Style bias favored markdown over plain prose.** — *Root cause:* Judges responded to formatting, not only content quality.
- **Verbosity bias varied by model.** — *Root cause:* Some models preferred longer answers and others preferred concise answers.
- **Position bias was negligible in current models.** — *Root cause:* Prior bias claims did not hold for tested current-generation models.

## How to respond

- **Applied the Combined Budget debiasing strategy to Gemini 2.5 Flash.** — It reached the highest tested agreement at 71.0%. Trade-off: Requires strategy selection and validation per judge model.
- **Measured verbosity with length-aware controls and truncation controls.** — It separated length preference from preference for complete responses. Trade-off: Requires controlled paired data.
- **Used position-mirrored STYLE pairs.** — It decoupled formatting effects from slot effects. Trade-off: Requires paired dataset construction.

## Measured outcomes and stack

- **Gemini 2.5 Flash Combined Budget agreement**: 71.0% *(independent)*
- **Gemini 2.5 Flash cost per evaluation**: ~$0.001 *(independent)*
- **Claude Sonnet 4 agreement**: 69.5% *(independent)*
- **Style bias range**: 0.10-0.76 *(independent)*
- **Position bias maximum**: <=0.04 *(independent)*
- **Claude S8 debiasing gain**: +11.5 pp *(independent)*
- **Stack:** models=Gemini 2.5 Flash, Gemini Pro, Claude Sonnet 4, GPT-4o, Llama | orchestration/RAG=LLM-as-a-Judge evaluation framework, nine debiasing strategies | enterprise=n/a

## Playbook steps

- Test multiple judge models on the same benchmarks.
- Measure style, verbosity, position, and self-preference bias separately.
- Use controlled pairs with known ground truth.
- Compare debiasing strategies with statistical correction.
- Select the cheapest judge that passes agreement thresholds.
- **Trap / anti-pattern:** Assume frontier judges always give better agreement.
- **Trap / anti-pattern:** Treat verbosity bias as uniform across models.
- **Trap / anti-pattern:** Ignore formatting bias when ranking models.
- **Trap / anti-pattern:** Rely on position swapping alone for current models.
- **Ask on scoping call:** Which judge models and benchmarks will be tested?
- **Ask on scoping call:** What agreement threshold is required?
- **Ask on scoping call:** What is the acceptable cost per evaluation?
- **Ask on scoping call:** Will response formatting be normalized before judging?

## Key takeaways

- Debiasing can make a mid-tier judge outperform frontier judges.

- Style bias is larger than position bias in tested models.

- Verbosity bias direction depends on the judge model.

## Evidence

**T1** — Named independent researcher; published in Transactions on Machine Learning Research with reported experiments.

## Source

[Sadman Kabir Soumik](https://arxiv.org/abs/2604.23178) · arxiv.org · 2026-04-25
