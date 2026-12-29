---
id: "mdn-ai-explain-postmortem-launch-feedback-and-rollback"
title: "MDN AI Explain postmortem: launch, feedback, and rollback"
author: "The MDN Team"
organization: "developer.mozilla.org"
date: "2023-07-11"
url: "https://developer.mozilla.org/en-US/blog/ai-explain-postmortem/"
source_type: "postmortem"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "user-adoption-change-mgmt", "stakeholder-alignment"]
software_types: ["rag-enterprise-search", "copilot-assistant"]
platforms_used: ["openai", "openai-gpt-4", "supabase", "github"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "MDN launched AI Explain and AI Help in 2023 to help readers understand code examples. Community feedback showed inaccurate explanations. MDN disabled AI Explain on July 1, 2023 and planned further work for 2024."
key_takeaways: ["Model version changes can break tested behavior.", "Beginners need higher accuracy because they trust explanations more.", "Controlled rollout and clear experimental labeling reduce harm."]
evidence_tier: "T2"
evidence_note: "First-hand postmortem by the MDN Team describing development, launch, and rollback."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected testing on gpt-3.5-turbo-0301 to predict production quality. Production used gpt-3.5-turbo-0613, and model differences caused several inaccurate examples."
---

## Context

MDN launched AI Explain and AI Help in 2023 to help readers understand code examples. Community feedback showed inaccurate explanations. MDN disabled AI Explain on July 1, 2023 and planned further work for 2024.

## What went wrong

- **AI Explain produced inaccurate explanations for code examples.** — *Root cause:* Model behavior differed between tested gpt-3.5-turbo-0301 and deployed gpt-3.5-turbo-0613.
- **Automated testing was hard for non-deterministic LLM output.** — *Root cause:* No deterministic expected output for explanations.
- **Feature launched to all users instead of logged-in users as originally intended.** — *Root cause:* Launch scope error, amplified by a GitHub issue over a long weekend.

## How to respond

- **Disabled AI Explain on July 1, 2023 at 09:40 CEST after a GitHub issue opened June 30 at 22:00 CEST.** — Stopped exposure to inaccurate explanations while the team reviewed feedback. Trade-off: Removed the feature until reliability improved.
- **Ran all 25,820 unique code examples against gpt-3.5-turbo-0301 and validated output against GPT-4.** — Provided automated screening before manual review of common and edge cases. Trade-off: Used another LLM as judge, which can miss errors.
- **Planned future experiments only for logged-in users or voluntary UX cohorts, marked as experimental.** — Limits risk while collecting feedback from controlled groups. Trade-off: Slower exposure to a smaller audience.

## Measured outcomes and stack

- **Share of traffic from search engines**: more than 90% *(first-hand)*
- **Unique code examples tested**: 25,820 *(first-hand)*
- **Inaccurate community examples due to model change**: 4 out of 11 *(first-hand)*
- **Stack:** models=GPT-3.5, gpt-3.5-turbo-0301, gpt-3.5-turbo-0613, GPT-4 | orchestration/RAG=AI Help prototype built in collaboration with Supabase | enterprise=MDN documentation platform, GitHub

## Playbook steps

- Test on the exact model version that will run in production.
- Validate explanations with automated checks and manual review of common and edge cases.
- Limit first exposure to logged-in users or a voluntary cohort.
- Mark features as experimental and state expected failure modes.
- Add a direct report-issue path with answer context for users.
- **Trap / anti-pattern:** Deploy a different model version than the one used in testing.
- **Trap / anti-pattern:** Launch an accuracy-sensitive feature to all users without a cohort gate.
- **Trap / anti-pattern:** Rely only on LLM-as-judge validation for factual explanations.
- **Ask on scoping call:** Which exact model version will run in production?
- **Ask on scoping call:** What accuracy threshold blocks launch for beginners?
- **Ask on scoping call:** Who can access the feature during testing?
- **Ask on scoping call:** How will users report a wrong explanation with full context?

## Key takeaways

- Model version changes can break tested behavior.

- Beginners need higher accuracy because they trust explanations more.

- Controlled rollout and clear experimental labeling reduce harm.

## Evidence

**T2** — First-hand postmortem by the MDN Team describing development, launch, and rollback.

## Source

[The MDN Team](https://developer.mozilla.org/en-US/blog/ai-explain-postmortem/) · developer.mozilla.org · 2023-07-11
