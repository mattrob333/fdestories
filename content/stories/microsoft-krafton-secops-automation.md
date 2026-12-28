---
id: "microsoft-krafton-secops-automation"
title: "How Krafton reviews competing explanations for an alert"
author: "Microsoft (reporting Hansang Yoon, Joonhwa Hong and Jung Kyu Kim, Krafton / Microsoft)"
organization: "Microsoft / Krafton"
date: "2026-09-03"
url: "https://www.microsoft.com/en/customers/story/27058-krafton-microsoft-defender-xdr"
source_type: "case-study"
industries: ["horizontal-enterprise", "media-entertainment"]
problem_types: ["soc-alert-triage", "security-compliance-rbac", "evaluation-measurement", "user-adoption-change-mgmt"]
software_types: ["soc-triage-automation", "agentic-workflow"]
platforms_used: ["microsoft-defender-xdr", "microsoft-security-copilot", "power-automate", "microsoft-sentinel"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "production-rollout", "adoption-training"]
summary: "Microsoft describes Krafton’s use of agents in security operations. An early interpretation of an alert can steer the entire investigation."
key_takeaways: ["Compare independent explanations against the underlying events before closing a case.", "Test an alert with two plausible causes."]
evidence_tier: "T3"
evidence_note: "Microsoft describes Krafton’s environment, where ordinary developer activity could resemble a threat."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Krafton's company-wide AI transformation (AX) let any employee freely use generative AI models and coding tools. That openness raised security-event scale and complexity: game development already involves wide-ranging dev tools and testing environments, so distinguishing legitimate development activity from threats became significantly harder. Dozens of alerts arrived daily, and manual investigation took 20–30 minutes to an hour per incident. Security engineer Hansang Yoon concluded responding to endpoint events "had surpassed the level that could be handled by human capacity alone."

## What went wrong

- **Volume beyond human capacity.** Every Defender XDR alert had to be reviewed without missing one, plus additional data collected to separate true from false positives.
- **Legitimate noise.** AI-tool use by developers and non-developers alike blurred the line between normal development activity and malicious behavior.
- **KQL barrier.** Security analysis depended on manually writing KQL queries.

## How they fixed it

- **Phased automation journey.** From alert formatting and AI-based analysis through Security Copilot to an autonomous investigation system — starting with small-scale Power Automate automation before AI agents.
- **Evidence-first pipeline.** Power Automate notifies responsible staff via the internal messenger on detection; Krafton's in-house system automatically collects network/process evidence and independently retrieves additional before-and-after data when needed.
- **Persona debate + cross-validation.** AI personas (attack expert, defense expert, neutral analyst) debate findings to reach a true/false-positive conclusion; multiple AI models now cross-validate each other's analysis results.
- **Human final decisions.** Once investigation completes, "final decisions and actions remain strictly human-led" — device isolation, block-indicator registration and full scans via a single button. Security Copilot NL2KQL removes manual KQL writing.

## Playbook steps

1. Phase: format/notify first, then AI analysis, then autonomous investigation — do not start with agents.
2. Collect evidence automatically before analysis; let the agent fetch before-and-after data it needs.
3. Use adversarial persona debate and multi-model cross-validation as a false-positive guardrail, not a single model verdict.
4. Keep consequential response actions human-clicked; automate the evidence and the draft, not the decision.

## Key takeaways

- Vendor/customer-reported: alert recognition 15–20 minutes → under one minute (~95%); investigation to ~3 minutes (~90%); report writing ~30 minutes → ~95% automated.
- The false-positive guardrail is structural: role-diverse personas debate, then multiple models cross-check — a single model's verdict is not trusted.
- Security framed as "safeguarding trust" while preserving an open AI culture, not as control.

## Evidence

**T3** — Microsoft describes Krafton’s environment, where ordinary developer activity could resemble a threat.

## Source

[Microsoft (reporting Hansang Yoon, Joonhwa Hong and Jung Kyu Kim, Krafton / Microsoft)](https://www.microsoft.com/en/customers/story/27058-krafton-microsoft-defender-xdr) · Microsoft / Krafton · 2026-09-03
