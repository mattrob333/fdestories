---
id: "acca-audit-agents-human-led"
title: "What auditors need when an agent checks every transaction"
author: "Christopher Alkan"
organization: "ACCA (AB Magazine)"
date: "unknown"
url: "https://abmagazine.accaglobal.com/content/abmagazine/global/articles/2026/aug/practice/audit-s-not-so-secret-agents.html"
source_type: "war-story"
industries: ["financial-services", "horizontal-enterprise"]
problem_types: ["audit-evidence-governance", "security-compliance-rbac", "evaluation-measurement", "model-governance-mrm"]
software_types: ["audit-agent-assurance", "agentic-workflow"]
platforms_used: []
engagement_phases: ["evaluation-hardening", "security-governance", "production-rollout", "handoff-maintenance"]
summary: "Audit firms describe moving from samples to larger sets of transactions. A flag alone tells a reviewer little about the evidence behind it."
key_takeaways: ["Link each exception to the underlying transaction and record the test that flagged it.", "Ask another auditor to reproduce one finding from the record."]
evidence_tier: "T5"
evidence_note: "ACCA interviewed audit leaders. Transaction volume alone says little about how many material errors the system found."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Audits have rested on sampling: no one can check everything, so auditors sample and judge the rest. The article argues AI is dissolving that constraint. It reports EY's global audit platform processes more than 1.4 trillion lines of journal-entry data each year, and in April 2026 part of that work was handed to AI agents embedded in EY Canvas. KPMG has built agents into Clara, Deloitte's agentic platform Zora launched in 2025, and PwC says an end-to-end, AI-integrated audit process will be in place for calendar 2026 audits.

## What went wrong

- **Whole-population analysis vs. sampling.** Moving from sampling to entire data populations changes the audit method, not just the tooling.
- **Junior-staff skill displacement.** The data-heavy tasks that once trained juniors — reconciliations, document review, population analysis — are where AI lands first, leaving juniors reviewing machine-generated findings rather than performing procedures.
- **Two shifts conflated.** Auditors using AI to deliver audits is distinct from auditors auditing AI their clients deploy; readiness for the second lags.
- **Governance lag.** Grant Thornton's 2026 AI Impact survey of nearly 1,000 senior US business leaders: 78% lack full confidence they could pass an independent AI governance audit within 90 days; only one in five have tested an AI-failure response plan. EY's DNA of the CFO survey (June 2026): 80% of CFOs expect AI-enabled business models to feature significantly or moderately within a year.

## How to respond

- **Human-led, agent-operated.** EY's model: agents help assign tasks, raise review notes, initiate client requests and answer engagement questions with source references; evidence-gathering and workpaper agents were due later in 2026. Capabilities are tested and certified before release and monitored afterwards, including for model drift.
- **Steering, review, critical assessment.** KPMG's Sebastian Stöckle: the auditor's role moves "from execution to steering, review and critical assessment. Professional judgment remains central."
- **Regulatory scaffolding.** Netherlands AFM made AI tooling in audits a 2026 supervision priority, with a December 2025 report "12 building blocks for the controlled use of audit tooling"; Germany's IDW issued PS 861 for auditing AI systems; WPK updated AI-use guidance in June 2026.
- **Pricing shift anticipated.** EY's Paul Goodhew anticipates audit pricing moving from rate-per-hour to risk, complexity, value and technology factors.

## Playbook steps

1. Audit agents must answer with source references and be tested/certified before release and monitored for drift afterwards.
2. Keep decision authority explicit: agents surface, professionals decide whether insights are accurate, relevant and appropriate.
3. Separate the two governance problems — using AI in your audit vs. auditing a client's AI — and scope them separately.
4. Train for the new junior role: challenging and validating machine findings, not performing the original procedures.

## Key takeaways

- The transferable FDE lesson is audit-trail design: every agent action (task assignment, review note, client request) must be evidenced and reconstructable.
- Well-governed AI adopters were nearly four times more likely to report AI-driven revenue growth in the Grant Thornton survey cited — governance as a condition of value, not a brake.
- Survey figures are vendor/association-reported (Grant Thornton, EY); firm capability claims (1.4 trillion lines, 160,000 audits) are firm-reported.

## Evidence

**T5** — ACCA interviewed audit leaders. Transaction volume alone says little about how many material errors the system found.

## Source

[Christopher Alkan](https://abmagazine.accaglobal.com/content/abmagazine/global/articles/2026/aug/practice/audit-s-not-so-secret-agents.html) · ACCA (AB Magazine) · unknown
