---
id: "abhinav-bhatia-fde-discovery"
title: "Get the sponsor’s signature before the first build"
author: "Abhinav Bhatia"
organization: "Abhinav Bhatia"
date: "2026-10-20"
url: "https://abhinavbhatia.co.uk/blogs/forward-deployed-engineering-part-2-discovery/"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["pilot-scoping-pricing", "stakeholder-alignment", "evaluation-measurement", "data-quality-silos", "scope-creep"]
software_types: ["agentic-workflow"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration"]
summary: "In this discovery guide using a fictional consumer brand example (Acme Consumer Brands) and made-up figures, Bhatia outlines how to scope an FDE engagement before writing code when a sponsor asks for an agent without naming the decision or baseline cost."
key_takeaways: ["Ask a user to replay the last case. Put the decision, baseline, access requirements and exclusions on one page.", "Get a named owner and a review date before writing code."]
evidence_tier: "T4"
evidence_note: "Practitioner discovery guide whose example company and figures are explicitly fictional. The one-to-three-week discovery process is the author's recommendation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Bhatia opens from partner work: projects struggle rarely because of the model, but because the team started building before anyone agreed what problem they were solving, for whom, and how they would know it worked. "A good prototype of the wrong thing is still the wrong thing." Discovery is defined as the work before building to find out which problem is worth solving and whether you can solve it — time-boxed (usually one to three weeks) and producing five things the customer agrees to in writing, compiled into an engagement brief the sponsor signs before the build starts. The worked example, Acme Consumer Brands, is fictional throughout, with illustrative figures.

## What went wrong

- **Asks name solutions.** "We want an AI agent that joins up marketing and supply" names a tool, not a person, cost or target.
- **Missing stakeholder groups.** Data owners rarely attend kick-offs but hold the access needed in week two; five groups are needed: sponsor, users, data owners, security/risk, platform/IT.
- **Metrics without baselines.** Without a pre-build baseline you can show the agent is fast but not that anything improved.
- **Impressive first use cases.** Automatic replanning and new forecasting models look valuable but need approvals, months of data work, or no owner — the first use case should be high on both value and feasibility.

## How to respond

- **Problem-statement questions.** "Tell me about the last time you needed this," "Show me" (sit with the user), "What would you do differently with the answer?", "How often, and how long?" — the last two convert complaints into costs and kill tool-shaped asks with no decision behind them.
- **Metric tree.** Technical metrics (correct figures on golden questions, routing, p95 latency, cost per question) feed adoption metrics (weekly users, questions answered without an analyst, time to decision), which feed the business outcome (fewer lost sales). Every metric needs a baseline measured first.
- **Four feasibility checks.** Data (see twenty real rows; one agreed definition per figure), access (who approves, user vs. agent identity, grant lead time), technical (models read/write language, code makes decisions — "Don't be afraid to launch a product without machine learning"), organisation (named owner after handover, users with test time, sponsor decision date). The weakest check sets the pace.
- **Say no with an alternative.** No owner after handover, data that does not exist or cannot be read, no decision that changes, unmeasurable success, or a model asked to make a rule-based decision (permissions, approvals, calculations belong in code).

## Playbook steps

1. Time-box discovery and set the decision date on day one.
2. Meet all five stakeholder groups in week one; any blank is a risk.
3. Run the eight data-and-access questions per source (where, owner/approver, one definition, freshness, personal/confidential data, user vs. agent identity, grant lead time, twenty real rows).
4. Score candidates by value × weakest feasibility check, with owner/measurability as blockers; pick read-only first.
5. Write the one-page brief — out-of-scope is its most useful line — and get the sponsor's signature before code.

## Key takeaways

- Practitioner playbook; the method and templates are the evidence, the Acme numbers are explicitly made up and must not be cited as results.
- "An ask names a solution, while a problem statement names who has the problem, what happens today, what it costs and what better looks like."
- Interviewing only the sponsor yields the process as it should work; users show how it actually works.

## Evidence

**T4** — Practitioner discovery guide whose example company and figures are explicitly fictional. The one-to-three-week discovery process is the author's recommendation.

## Source

[Abhinav Bhatia](https://abhinavbhatia.co.uk/blogs/forward-deployed-engineering-part-2-discovery/) · Abhinav Bhatia · 2026-10-20
