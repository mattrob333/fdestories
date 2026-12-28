---
id: "building-ai-evaluations-you-can-actually-trust"
title: "Building AI Evaluations You Can Actually Trust"
author: "Tejas Kumar"
organization: "DataTalks.Club"
date: "2026-10-23"
url: "https://exa.ai/library/podcast/gmzkzjzsr74/episode/s946fslk4xd"
source_type: "interview-podcast"
industries: ["retail-ecommerce", "horizontal-enterprise"]
problem_types: ["evaluation-measurement", "llm-as-judge-bias", "returns-policy-abuse"]
software_types: ["llm-evaluation-harness", "customer-support-automation"]
platforms_used: ["shopify", "openai", "openai-codex", "anthropic-claude"]
engagement_phases: ["prototype-poc", "evaluation-hardening"]
summary: "Tejas Kumar argues manual vibe checks miss unanticipated agent failures. A good eval suite should catch issues the team does not predict. He describes building a golden dataset with human labels, then testing an LLM judge against those labels."
key_takeaways: ["A good eval suite catches issues the team did not predict.", "Validate the judge against human labels before trusting judge results.", "Target 85% judge agreement with human labels."]
evidence_tier: "T3"
evidence_note: "Named podcast guest, AI engineer at IBM, discussing eval practice first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a manual check, such as testing one refusal, to prove the agent works. In reality, manual checks miss broader and unanticipated failures, so a structured eval suite is needed."
---

## Context

Tejas Kumar argues manual vibe checks miss unanticipated agent failures. A good eval suite should catch issues the team does not predict. He describes building a golden dataset with human labels, then testing an LLM judge against those labels.

## What went wrong

- **Manual vibe checking does not prove an agent is safe or correct.** — *Root cause:* A single manual test only covers the scenario the tester thought of.
- **An LLM judge is also non-deterministic and can make mistakes.** — *Root cause:* Trusting an unvalidated judge repeats the same trust problem as trusting the agent.
- **Agent wrongly issuing a refund after the 14-day return window.** — *Root cause:* Agent may make an exception when a user argues the policy.

## How to respond

- **Build a golden dataset from real human inputs and agent outputs, labeled pass or fail by a trusted human.** — It creates ground truth from the team's own data across varied scenarios. Trade-off: Requires human labeling effort for each sample.
- **Present the same scenarios to the AI judge with human results hidden, then measure agreement.** — Hidden labels test whether the judge independently reaches the human decision. Trade-off: Judge must be retested when agreement is low.
- **Use regular expressions in a test suite for simple checks, such as response must not include refund-approval words.** — It gives a deterministic check for a narrow policy rule. Trade-off: Regex only covers simple, predictable cases.

## Measured outcomes and stack

- **Human-labeled golden dataset sample size**: 30 to 100 samples *(first-hand)*
- **Target AI judge agreement with human labels**: 85% of the time *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=Shopify store example

## Playbook steps

- Lock the eval domain to a specific use case, such as a Shopify customer support agent.
- Collect real human inputs and agent outputs.
- Have a trusted human label each sample pass or fail.
- Build a golden dataset of 30 to 100 samples.
- Run the AI judge on the same scenarios with human results hidden.
- Measure judge agreement and fix missing context or policy if agreement is below 85%.
- **Trap / anti-pattern:** Relying on manual vibe checking after one test.
- **Trap / anti-pattern:** Trusting an LLM judge without validating it against human labels.
- **Trap / anti-pattern:** Assuming an eval set appears without designing scenarios.
- **Ask on scoping call:** What specific policy must the agent enforce, such as a 14-day return window?
- **Ask on scoping call:** What real user inputs and agent outputs can seed the golden dataset?
- **Ask on scoping call:** Who will label pass or fail as trusted human ground truth?

## Key takeaways

- A good eval suite catches issues the team did not predict.

- Validate the judge against human labels before trusting judge results.

- Target 85% judge agreement with human labels.

## Evidence

**T3** — Named podcast guest, AI engineer at IBM, discussing eval practice first-hand.

## Source

[Tejas Kumar](https://exa.ai/library/podcast/gmzkzjzsr74/episode/s946fslk4xd) · DataTalks.Club · 2026-10-23 · Transcript via Exa Podcast Library
