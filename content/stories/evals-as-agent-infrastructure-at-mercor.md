---
id: "evals-as-agent-infrastructure-at-mercor"
title: "Evals as agent infrastructure at Mercor"
author: "Adarsh Hiremath"
organization: "exa.ai"
date: "2026-07-14"
url: "https://exa.ai/library/podcast/pwbvkxhbnd6/episode/2tk2glc2ypj"
source_type: "interview-podcast"
industries: ["horizontal-enterprise"]
problem_types: ["evaluation-measurement", "semantic-business-logic", "user-adoption-change-mgmt"]
software_types: ["llm-evaluation-harness", "recruiting-conversational-ai"]
platforms_used: ["slack", "jira", "anthropic-claude", "google-gemini"]
engagement_phases: ["discovery-scoping", "evaluation-hardening", "production-rollout", "adoption-training"]
summary: "Mercor supports AI labs with training, deployment, and evaluation of agents. The guest defines an eval as a task, the agent trajectory, and an outcome graded against a rubric. He states that general model intelligence alone fails without calibration to what a specific team considers good work."
key_takeaways: ["Evals are infrastructure, not a one-time test.", "Calibration to enterprise criteria matters more than raw model strength for subjective work.", "Every failure found should become a permanent eval case."]
evidence_tier: "T3"
evidence_note: "Named podcast guest describes Mercor work first-hand."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected a strong model to judge work such as resume review on its own. In practice, the model failed without calibration to the recruiting team's talent criteria."
---

## Context

Mercor supports AI labs with training, deployment, and evaluation of agents. The guest defines an eval as a task, the agent trajectory, and an outcome graded against a rubric. He states that general model intelligence alone fails without calibration to what a specific team considers good work.

## What went wrong

- **Model output did not match what a specific team considered good work.** — *Root cause:* The model lacked calibration to the team's criteria and domain knowledge.
- **Agent failures were hard to detect and prevent on redeployment.** — *Root cause:* Failure modes needed an eval set that captured each failure and ran on redeployment.
- **Companies use different names and fields for similar concepts.** — *Root cause:* Semantic meaning and ontology vary across company data sets.

## How to respond

- **Extract enterprise knowledge from SaaS tools, uploaded documents, and AI-moderated interviews with job holders.** — It supplied the calibration the model lacked for role-specific judgments.
- **Define evals as task, trajectory or reasoning steps, and outcome graded against a rubric.** — It made failure modes visible and measurable.
- **Add each found failure to the eval set and run the set on every redeployment.** — It aimed to prevent the same failure from recurring.
- **Invoke agents in platforms where work already happens, such as Slack.** — It placed the agent inside existing workflows instead of a separate tool.

## Measured outcomes and stack

- **Stack:** models=n/a | orchestration/RAG=Embeddings and retrieval over company data | enterprise=Slack, Jira, SaaS tools

## Playbook steps

- Extract what good work means from SaaS tools, documents, and interviews with people doing the job.
- Build evals from task, agent trajectory, and rubric-graded outcome.
- Deploy the agent where work already happens, such as Slack.
- Record each failure in the eval set.
- Run the full eval set on every redeployment.
- **Trap / anti-pattern:** Assume general model intelligence is sufficient for role-specific judgment.
- **Trap / anti-pattern:** Judge agents only on narrow tests instead of real work performance.
- **Trap / anti-pattern:** Deploy agents outside the platforms where teams already work.
- **Ask on scoping call:** What does good work look like for this specific role or task set?
- **Ask on scoping call:** Which SaaS tools, documents, and job holders hold that knowledge?
- **Ask on scoping call:** What rubric criteria define success and failure?
- **Ask on scoping call:** Where do users already do this workflow?

## Key takeaways

- Evals are infrastructure, not a one-time test.

- Calibration to enterprise criteria matters more than raw model strength for subjective work.

- Every failure found should become a permanent eval case.

## Evidence

**T3** — Named podcast guest describes Mercor work first-hand.

## Source

[Adarsh Hiremath](https://exa.ai/library/podcast/pwbvkxhbnd6/episode/2tk2glc2ypj) · exa.ai · 2026-07-14
