---
id: "occ-model-risk-management-revised"
title: "Which models need independent review at a bank?"
author: "James M. Gallagher (Senior Deputy Comptroller and Chief National Bank Examiner), OCC"
organization: "OCC / Federal Reserve / FDIC"
date: "2026-04-17"
url: "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html"
source_type: "playbook"
industries: ["financial-services"]
problem_types: ["model-governance-mrm", "security-compliance-rbac", "evaluation-measurement", "stakeholder-alignment"]
software_types: ["fine-tuning-mlops", "agentic-workflow"]
platforms_used: []
engagement_phases: ["discovery-scoping", "evaluation-hardening", "security-governance", "production-rollout", "handoff-maintenance"]
summary: "US banking agencies published revised model risk guidance. A uniform review process can miss differences in how much a model influences a decision."
key_takeaways: ["Record each model’s purpose, exposure and limitations before assigning review depth.", "Identify who can challenge the model owner’s assumptions."]
evidence_tier: "T1"
evidence_note: "The original OCC bulletin sets out the scope of the revised guidance. Consult it for the agencies’ wording."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

OCC Bulletin 2026-13 (April 17, 2026), signed by James M. Gallagher, announces interagency guidance replacing the 2011 model risk framework. The bulletin summary is the primary source here: it states what is rescinded, the three pillars, the $30B relevance threshold, the GenAI/agentic exclusion, and the planned AI request for information. The bulletin links to the full guidance.

## What went wrong

- **Uniform expectations did not fit.** The 2011 guidance applied similar expectations to nearly every model regardless of materiality; the 2026 revision ties oversight intensity to a model's materiality.
- **Vendor opacity.** Third-party models historically received less rigorous validation than internal models; the revision explicitly addresses vendor/third-party validation.
- **AI is moving faster than the framework.** GenAI and agentic models are excluded from scope until a dedicated RFI, leaving banks to map MRM principles onto LLM systems without direct supervisory text.

## How to respond

- **Risk-based MRM.** Practices appropriate for one organization may be inappropriate for another with a different risk profile or model purpose; tailor development, validation and governance to materiality and complexity.
- **Independent validation and ongoing monitoring**, including conceptual soundness and outcomes analysis — not a one-time pre-production check.
- **Governance with clear policies, roles and responsibilities**, and explicit vendor-product validation.
- **AI-specific follow-up.** A planned request for information addresses model risk management generally and banks' use of AI, including generative and agentic AI.

## Playbook steps

1. On any bank AI scoping call, ask: what is the model's tier/materiality, who validates independently, and how is monitoring run between validations?
2. Treat vendor models as in-scope for validation — the bank owns the validation pack, the model version and the monitoring, even if it cannot see training data.
3. Version-pin models and treat a vendor model swap as a validation event, not a silent update.
4. Do not promise 'SR 11-7 compliant GenAI' — the 2026 guidance explicitly excludes GenAI/agentic AI from scope; map principles, flag the gap, and track the forthcoming RFI.

## Key takeaways

- The revised guidance rescinds OCC Bulletin 2011-12 (SR 11-7), OCC 2021-19 (BSA/AML model risk), the Comptroller's Handbook MRM booklet and OCC 1997-24 — replacing uniform expectations with a risk-based approach tailored to model risk profile, size and complexity.
- Three pillars carry forward: (1) model development and use including testing; (2) model validation and monitoring, including conceptual soundness and outcomes analysis; (3) governance and controls, including clear policies and roles/responsibilities.
- 'Generative AI and agentic AI models are novel and rapidly evolving. As such, they are not within the scope of this guidance' — and the guidance is 'expected to be most relevant to banking organizations with over $30 billion in total assets.' The agencies plan a future request for information on AI, including generative and agentic AI.
- Vendor and third-party products get explicit treatment: validation of these products is part of the guidance — a bank cannot outsource validation to the vendor.
- The guidance 'does not set forth enforceable standards or prescriptive requirements; accordingly, non-compliance... will not result in supervisory criticism' — but it frames what examiners will ask about.

## Evidence

**T1** — The original OCC bulletin sets out the scope of the revised guidance. Consult it for the agencies’ wording.

## Source

[James M. Gallagher (Senior Deputy Comptroller and Chief National Bank Examiner), OCC](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html) · OCC / Federal Reserve / FDIC · 2026-04-17
