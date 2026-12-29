---
id: "field-experiment-on-github-copilot-productivity"
title: "Field Experiment on GitHub Copilot Productivity at Microsoft and Accenture"
author: "Kevin Zheyuan Cui, Mert Demirer, Sonia Jaffe, Leon Musolff, Sida Peng, Tobias Salz"
organization: "MIT"
date: "2024-03-27"
url: "https://doi.org/10.21428/e4baedd9.3ad85f1c"
source_type: "research-paper"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "user-adoption-change-mgmt"]
software_types: ["code-engineering-ai"]
platforms_used: ["github", "openai-gpt-4", "openai", "glean", "replit"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Researchers ran two randomized field experiments with 1,974 software developers. A random subset received access to GitHub Copilot. Treated developers completed more pull requests per week than controls."
key_takeaways: ["Copilot access was associated with more pull requests per week in both experiments.", "Low compliance and early control access weakened the Microsoft estimate.", "Preliminary results were suggestive, not precise."]
evidence_tier: "T2"
evidence_note: "Named authors report first-hand randomized field experiments at Microsoft and Accenture."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected large productivity gains from a GPT-4-class coding assistant. Results were positive but imprecise, with low compliance at Microsoft and organizational changes at Accenture."
---

## Context

Researchers ran two randomized field experiments with 1,974 software developers. A random subset received access to GitHub Copilot. Treated developers completed more pull requests per week than controls.



- **Other tools mentioned:** GitHub Copilot

## What went wrong

- **Low initial uptake of Copilot at Microsoft reduced treatment contrast.** — *Root cause:* Low compliance in the Microsoft experiment.
- **Control group gained access shortly after treatment uptake rose.** — *Root cause:* Experimental access expanded beyond the treatment period.
- **Accenture analysis used only a random subset of experimental data.** — *Root cause:* Internal organizational changes at Accenture.
- **Estimates were not very precise and reached significance only under certain weighting.** — *Root cause:* Both experiments were poorly powered.

## How they fixed it

- **Used randomized assignment of Copilot access across developers.** — Random assignment supported comparison of treated and control developers. Trade-off: Randomization did not prevent later control-group access or low uptake.
- **Measured pull requests per week as the primary productivity outcome.** — Pull requests provided a measurable output for software developers. Trade-off: Pull request count does not capture code quality or task difficulty.

## Measured outcomes and stack

- **Pull requests per week at Microsoft**: 12.92% to 21.83% more *(first-hand)*
- **Pull requests per week at Accenture**: 7.51% to 8.69% more *(first-hand)*
- **Microsoft experiment sample size**: 1,663 developers *(first-hand)*
- **Accenture experiment sample size**: 311 developers *(first-hand)*
- **Stack:** models=GPT-4 | orchestration/RAG=n/a | enterprise=GitHub

## Playbook steps

- Randomly assign tool access to a treatment group and hold a control group.
- Track adoption separately from assignment.
- Measure a concrete output such as pull requests per week.
- Protect the control group from early access during the measurement window.
- Report results by specification and note power limits.
- **Trap / anti-pattern:** Allow control users to adopt the tool before the experiment ends.
- **Trap / anti-pattern:** Assume assignment equals adoption.
- **Trap / anti-pattern:** Report a single productivity estimate without compliance and power caveats.
- **Ask on scoping call:** What output metric will prove productivity change for this developer population?
- **Ask on scoping call:** How will the team prevent control-group access during the trial?
- **Ask on scoping call:** What adoption rate is required for a powered comparison?
- **Ask on scoping call:** How will organizational changes affect the sample?

## Key takeaways

- Copilot access was associated with more pull requests per week in both experiments.

- Low compliance and early control access weakened the Microsoft estimate.

- Preliminary results were suggestive, not precise.

## Evidence

**T2** — Named authors report first-hand randomized field experiments at Microsoft and Accenture.

## Source

[Kevin Zheyuan Cui, Mert Demirer, Sonia Jaffe, Leon Musolff, Sida Peng, Tobias Salz](https://doi.org/10.21428/e4baedd9.3ad85f1c) · MIT · 2024-03-27
