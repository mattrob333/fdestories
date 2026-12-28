---
id: "greenhouse-ai-recruiting-governance"
title: "Before a recruiting tool sees its first applicant"
author: "Micah Gebreyes"
organization: "Greenhouse"
date: "2026-10-30"
url: "https://greenhouse.com/blog/ai-recruiting-governance-checklist"
source_type: "playbook"
industries: ["horizontal-enterprise"]
problem_types: ["recruiting-bias-governance", "security-compliance-rbac", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["recruiting-conversational-ai", "copilot-assistant"]
platforms_used: ["greenhouse"]
engagement_phases: ["discovery-scoping", "security-governance", "evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "Greenhouse describes oversight for AI in hiring. A team can introduce automated scoring without deciding who may challenge an error."
key_takeaways: ["List each decision the tool influences and assign a person to review disputes.", "Walk a disputed score through the appeal process."]
evidence_tier: "T2"
evidence_note: "Greenhouse publishes this checklist for recruiting teams. Completing it alone cannot establish how a hiring system treats applicants."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Greenhouse argues governance must be designed from the start, before AI touches a candidate, because candidate expectations, regulatory scrutiny and litigation are converging. The article cites the EU AI Act's high-risk classification for many recruitment and candidate-selection systems, NYC Local Law 144 bias-audit and notice requirements, Illinois notice/consent rules for AI video interviews, Colorado's updated automated-decision law effective January 1, 2027, ISO/IEC 42001, and Mobley v. Workday, which it says has continued through 2026 with discrimination claims tied to automated applicant screening. Greenhouse's 2026 AI in Hiring Report figures cited: 46% of candidates do not trust the hiring process; 87% say companies should disclose AI use in hiring.

## What went wrong

- **Invisible AI in the stack.** Greenhouse research cited: only 21% of US recruiters are very confident their AI screening systems are well tuned; 25% aren't confident qualified candidates stay in consideration; 8% don't know what the AI prioritizes.
- **Consequential decisions.** Screening, ranking and rejection affect candidates directly; vendor claims about bias and fairness are often ungrounded.
- **Regulatory fragmentation.** Requirements vary by jurisdiction and are moving; a one-time approval decays.

## How to respond

- **Five-area governance model.** Policy (what AI may do, where human judgment is required), people (owners and sign-off), process (evaluate, launch, adjust, retire), documentation (approvals, testing, controls, disclosures), monitoring (accuracy, consistency, outcomes over time).
- **Human oversight rules.** Keep selection, evaluation, interview scoring and final hiring decisions with people; use AI to inform, summarize and surface. Human review before AI-supported screening, ranking or rejection communications affect a candidate; offer an opt-out or manual-review path where appropriate.
- **Vendor evaluation discipline.** Document every use case (data, outputs, candidate encounter points), check structured-hiring grounding, whether candidate data trains vendor models, explainability, bias-audit frequency and protected classes, certifications, and on/off admin controls — and apply the same review to AI already in the stack.
- **Ongoing monitoring.** Monthly bias reviews for higher-risk features (candidate matching, screening, AI interviewing), at least quarterly for lower-risk, every active feature at least annually, and annual policy refresh.
- **Greenhouse's own claims.** ISO 27001, ISO 27701 and ISO/IEC 42001 certification (Schellman audit); Talent Matching and Voice AI undergo independent monthly bias audits from Warden AI across 10 protected classes; customer personal data is not used to train internal or third-party models.

## Playbook steps

1. Inventory every AI use case in hiring — including pre-existing tools — before expanding any of them.
2. Write decision boundaries per use case: variables considered, where human review begins, draft vs. automatic action.
3. Disclose AI use in plain language at the point candidates encounter it, and explain who stays involved.
4. Set a risk-based review cadence and keep bias audits, impact assessments and approvals retrievable.

## Key takeaways

- Governance is an operating model, not a policy document: policy, people, process, documentation and monitoring must all exist before launch.
- "Meaningful human oversight" means the reviewer has enough information and authority to review, question and change an AI-supported outcome.
- Vendor governance claims (certifications, monthly independent bias audits) are Greenhouse's own account — verify audit scope and publication before repeating them in client material.

## Evidence

**T2** — Greenhouse publishes this checklist for recruiting teams. Completing it alone cannot establish how a hiring system treats applicants.

## Source

[Micah Gebreyes](https://greenhouse.com/blog/ai-recruiting-governance-checklist) · Greenhouse · 2026-10-30
