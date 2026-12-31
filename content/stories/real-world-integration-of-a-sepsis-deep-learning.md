---
id: "real-world-integration-of-a-sepsis-deep-learning"
title: "Integrating the Sepsis Watch deep learning platform into routine clinical care"
author: "Mark P Sendak et al."
organization: "JMIR Medical Informatics"
date: "2020-07-15"
url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7391165/"
source_type: "research-paper"
industries: ["healthcare"]
problem_types: ["user-adoption-change-mgmt", "stakeholder-alignment", "legacy-integration", "workflow-orchestration"]
software_types: ["clinical-workflow-automation", "decision-intelligence-platform"]
platforms_used: []
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "A multidisciplinary team at an academic health system integrated Sepsis Watch, a deep learning sepsis detection and management platform, into routine care. The work required infrastructure, stakeholder alignment, role definition and frontline training."
key_takeaways: ["Budget for alignment, trust building, role definition and training alongside model work.", "Involve frontline clinicians in the design of the workflow, model and application.", "Plan the infrastructure needed to run a complex model against electronic health record data."]
evidence_tier: "T1"
evidence_note: "Peer-reviewed implementation study written by the team that did the work. The available text describes the process and barriers and does not report patient outcome effects."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The paper reports a quality improvement effort at an academic health system. In 2016, leadership assembled statisticians, data scientists, data engineers and clinicians to improve the detection and treatment of sepsis. An innovation group then spent over two years with partners across the organization and launched Sepsis Watch on November 5, 2018. Clinicians use the platform to improve compliance with recommended sepsis treatment guidelines.

## What went wrong

The authors describe several barriers that stand between a model and routine use. Electronic health records often lack native functionality to run complex machine learning models, so significant infrastructure investment is needed. Implemented models can carry substantial ongoing maintenance costs. Ownership of an input signal is frequently separate from ownership of the model that consumes it. Many models also never reach clinical workflows in a form that improves care. For Sepsis Watch specifically, the team needed significant investment to align stakeholders, develop trusting relationships, define roles and responsibilities, and train frontline staff. The authors also note that deep learning systems require new mechanisms of trust and accountability to ensure they are safe and reliable.

## How they fixed it

The team followed a learning health system framework and laid out the integration as a sequence of steps. These began with problem assessment, including observing frontline staff and interviewing stakeholders, followed by scans of existing solutions, clinical workflow design, model and infrastructure design, and application development. Frontline staff were highly engaged in designing the workflow, the machine learning model and the application. The team developed new methods for early sepsis detection, built the infrastructure required to run the model, and integrated the platform into routine care. It also established three partnerships with internal and external research groups to evaluate Sepsis Watch.

## Key takeaways

- Budget for alignment, trust building, role definition and training alongside model work.
- Involve frontline clinicians in the design of the workflow, model and application.
- Plan the infrastructure needed to run a complex model against electronic health record data.

## Evidence

**T1** — Peer-reviewed implementation study written by the team that did the work. The available text describes the process and barriers and does not report patient outcome effects.

## Source

[Mark P Sendak et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC7391165/) · JMIR Medical Informatics · 2020-07-15
