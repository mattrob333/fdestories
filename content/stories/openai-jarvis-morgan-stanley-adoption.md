---
id: "openai-jarvis-morgan-stanley-adoption"
title: "Morgan Stanley spent longer testing than building"
author: "Lee Chong Ming (reporting Colin Jarvis, Head of Forward Deployed Engineering, OpenAI)"
organization: "Business Insider / OpenAI"
date: "2025-11-28"
url: "https://www.businessinsider.com/openai-forward-deployed-engineer-ai-adoption-colin-jarvis-2025-11"
source_type: "interview-podcast"
industries: ["financial-services"]
problem_types: ["user-adoption-change-mgmt", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["rag-enterprise-search", "copilot-assistant", "code-engineering-ai"]
platforms_used: ["openai", "openai-gpt-4"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "An OpenAI executive describes a six-to-eight-week build followed by months of user testing. A working prototype still needed advisors to check answers against their daily work."
key_takeaways: ["Run repeated pilots and bring disputed answers back to the people who use them.", "Reserve expert time beyond the planned build date."]
evidence_tier: "T5"
evidence_note: "Business Insider quotes OpenAI’s Colin Jarvis. His timeline distinguishes the technical build from the subsequent advisor pilots."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Business Insider reports on an Altimeter Capital podcast episode in which Colin Jarvis, head of OpenAI's forward-deployed engineering team (39 engineers, planning to grow to 52), explains how the team embeds inside large companies to turn models into deployments. Jarvis says the only consistently successful approach after ChatGPT's hype was to embed directly with clients, learn their workflows, and work alongside their staff. The team avoids "services revenue" and focuses on creating product playbooks.

## What went wrong

- **Trust, not capability, was the long pole at Morgan Stanley.** Morgan Stanley was one of OpenAI's first enterprise customers to deploy GPT-4. The technical scaffolding took six to eight weeks, but convincing financial advisors to trust the technology took far longer.
- **The workflow bottleneck was hidden until embedded.** At a European semiconductor company, the team looked across the value chain before building and realized engineers were spending 70% to 80% of their time debugging chips — the actual leverage point for a debug investigation and triage agent.
- **Hype does not convert to value.** Jarvis notes that after ChatGPT arrived in 2022, people were excited but it was hard to get value from the models; early enterprise customers struggled to translate excitement into usable systems.

## How they fixed it

- **Run pilots, collect evaluations, iterate with the users — for months.** After the 6–8 week build, the Morgan Stanley team spent another four months running pilots, collecting evaluations, and iterating with wealth advisors. Jarvis reports that in the end about 98% adopted it.
- **Start from the value chain, not the feature list.** At the semiconductor customer, mapping where time actually went (70–80% debugging) defined the agent's scope: examine failures and fix bugs, rather than a generic assistant.
- **Define the team's purpose as playbooks, not billable services.** The FDE function's output is reusable product playbooks that the next customer can start from, not one-off services revenue.

## Playbook steps

1. Embed with the users; learn the workflow before proposing a solution.
2. Budget the trust-building phase explicitly — in the Morgan Stanley case it was roughly twice the build time.
3. Use pilots + evals + iteration with front-line users as the adoption mechanism, not a launch event.
4. Find the workflow bottleneck by measuring where time goes (e.g., 70–80% on debugging) and aim the agent at that.
5. Convert engagement learnings into product playbooks so the next deployment starts ahead.

## Key takeaways

- Technical readiness and user trust operate on different timelines; plan for both.
- Adoption is earned through evals and iteration with the people who will use the system daily.
- The highest-value use case is usually found by walking the value chain, not by asking executives what AI feature they want.
- An FDE team that optimizes for services revenue will not generalize; measure it on reusable playbooks and production outcomes.

## Evidence

**T5** — Business Insider quotes OpenAI’s Colin Jarvis. His timeline distinguishes the technical build from the subsequent advisor pilots.

## Source

[Lee Chong Ming (reporting Colin Jarvis, Head of Forward Deployed Engineering, OpenAI)](https://www.businessinsider.com/openai-forward-deployed-engineer-ai-adoption-colin-jarvis-2025-11) · Business Insider / OpenAI · 2025-11-28
