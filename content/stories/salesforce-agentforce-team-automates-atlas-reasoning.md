---
id: "salesforce-agentforce-team-automates-atlas-reasoning"
title: "Salesforce Agentforce Team Automates Atlas Reasoning Engine Engineering With Layered AI Evaluation"
author: "Fereydoon Vafaei"
organization: "engineering.salesforce.com"
date: "2026-11-09"
url: "https://engineering.salesforce.com/using-ai-to-build-ai-how-agentforce-engineers-scale-automation-without-sacrificing-reliability/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "data-quality-silos", "handoff-maintainability", "production-monitoring-drift"]
software_types: ["code-engineering-ai", "llm-evaluation-harness", "rag-enterprise-search"]
platforms_used: ["salesforce-agentforce", "slack", "salesforce"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "Salesforce engineers used AI to help build and maintain the Atlas Reasoning Engine. They connected fragmented incident knowledge with semantic retrieval. They used layered AI evaluation and human sign-off to control self-preference bias."
key_takeaways: ["Semantic retrieval helps engineers rediscover prior fixes across differently worded incidents.", "Trajectory evaluation detects flawed reasoning that final-answer checks miss.", "Separate judge models reduce self-preference bias.", "Risk-based autonomy scales automation without removing human accountability."]
evidence_tier: "T2"
evidence_note: "Named Principal Software Engineer on the Agentforce team describes first-hand work."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected AI could diagnose, fix, test, and review its own work. In reality, models could be confidently wrong and favor their own output, so human oversight remained required."
---

## Context

Salesforce engineers used AI to help build and maintain the Atlas Reasoning Engine. They connected fragmented incident knowledge with semantic retrieval. They used layered AI evaluation and human sign-off to control self-preference bias.

## What went wrong

- **AI could diagnose, modify, test, and review its own work while being confidently wrong.** — *Root cause:* Models generate unreliable findings and favor their own output without validated ground truth.
- **Engineering knowledge was fragmented across disconnected incidents and modules.** — *Root cause:* No reliable systematic way to preserve and share incident learnings; related incidents used different titles and terminology.
- **AI evaluation had no single correct output for a nondeterministic reasoning engine.** — *Root cause:* Final-answer comparison could pass by chance and miss flawed reasoning, tool calls, and decisions.

## How to respond

- **Built an integrated engineering knowledge base linking incidents, previous fixes, code, Slack discussion, and incident bridge notes.** — Semantic retrieval connected incidents by similarity when keywords and titles differed. Trade-off: Required pruning outdated and superseded information to prevent context bloat.
- **Evaluated the full agent trajectory, including intermediate reasoning, tool calls, and decisions, not only the final response.** — Showed the system reasoned to a correct fix instead of passing by chance. Trade-off: Required scenario tests, replay, and mutation testing against a reusable regression dataset.
- **Used different models and specialized agents as judges so no model graded its own work, with engineers signing off.** — Diverse judges and multiple layers held self-preference bias in check. Trade-off: Human oversight limited full autonomy but preserved accountability.
- **Applied a risk-based autonomy model based on verifiability, bounded or reversible actions, and production impact.** — Matched autonomy level to risk instead of treating all tasks as equally safe. Trade-off: Aggressive automation only for strongly verifiable tasks; architectural decisions retained human control.

## Measured outcomes and stack

- **Typical bug-resolution time**: two to four weeks → one or two days *(first-hand)*
- **System availability in weekly reports**: not previously achieved → 100% *(first-hand)*
- **Automated code reviews at once**: approximately 10 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=semantic retrieval over incident knowledge base, agent-as-a-judge evaluation, trajectory evaluation | enterprise=Atlas Reasoning Engine, Slack, incident bridges

## Playbook steps

- Connect incidents, fixes, code, Slack discussion, and incident bridge notes into one knowledge base.
- Use semantic retrieval to find related history when titles and keywords differ.
- Prune outdated and superseded information as the codebase evolves.
- Evaluate full agent trajectories, not only final answers.
- Run scenario tests, replay, and mutation testing locally and against the deployed service.
- Use different models as judges so no model grades its own work.
- **Trap / anti-pattern:** Letting AI generate and evaluate its own engineering work.
- **Trap / anti-pattern:** Judging nondeterministic agents only by final answer.
- **Trap / anti-pattern:** Treating every software engineering task as equally safe to automate.
- **Trap / anti-pattern:** Keeping obsolete knowledge in retrieval and causing context bloat.
- **Trap / anti-pattern:** Measuring only faster code generation instead of lifecycle reliability.
- **Ask on scoping call:** Which engineering tasks have verifiable outcomes and reversible actions?
- **Ask on scoping call:** What ground truth or regression dataset exists for evaluation?
- **Ask on scoping call:** Where does incident knowledge currently live and who owns it?
- **Ask on scoping call:** Which decisions affect the whole organization and need human sign-off?
- **Ask on scoping call:** How will retrieval precision and recall be measured?

## Key takeaways

- Semantic retrieval helps engineers rediscover prior fixes across differently worded incidents.

- Trajectory evaluation detects flawed reasoning that final-answer checks miss.

- Separate judge models reduce self-preference bias.

- Risk-based autonomy scales automation without removing human accountability.

## Evidence

**T2** — Named Principal Software Engineer on the Agentforce team describes first-hand work.

## Source

[Fereydoon Vafaei](https://engineering.salesforce.com/using-ai-to-build-ai-how-agentforce-engineers-scale-automation-without-sacrificing-reliability/) · engineering.salesforce.com · 2026-11-09
