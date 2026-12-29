---
id: "datadog-llm-system-reviews-every-pull-request"
title: "Datadog LLM system reviews every pull request for malicious activity"
author: "Callan Lamb, Christoph Hamsen, Julien Doutre, Jason Foral, Kassen Qian"
organization: "datadoghq.com"
date: "2025-10-21"
url: "https://www.datadoghq.com/blog/engineering/malicious-pull-requests/"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["security-compliance-rbac", "evaluation-measurement", "latency-cost"]
software_types: ["code-engineering-ai", "llm-evaluation-harness", "prompt-regression-testing"]
platforms_used: ["datadog", "github", "haystack", "slack"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Datadog built an LLM system to review every pull request in real time for malicious activity. Static analysis catches known patterns but does not judge intent. The team curated malicious and benign PR data and tested the system in shadow mode before production use."
key_takeaways: ["LLMs can judge intent where static tools match patterns.", "A curated malicious PR dataset is required for evaluation.", "Shadow mode and adversarial testing precede production use.", "Balanced accuracy fits rare malicious PR detection."]
evidence_tier: "T2"
evidence_note: "Named Datadog security engineers describe a first-hand production system."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected static analysis and human review to catch injected code. Attackers used obfuscation and disguised commits to bypass those controls."
---

## Context

Datadog built an LLM system to review every pull request in real time for malicious activity. Static analysis catches known patterns but does not judge intent. The team curated malicious and benign PR data and tested the system in shadow mode before production use.



- **Other tools mentioned:** BewAIre

## What went wrong

- **Malicious PRs hid in encoded payloads, dependency updates, and workflow changes.** — *Root cause:* Static tools match known patterns and do not reason about intent.
- **Reviewer fatigue grew as AI-assisted development increased PR volume.** — *Root cause:* Manual review capacity did not scale with PR volume.
- **No ready-made dataset of malicious PRs existed.** — *Root cause:* Unlike classic vulnerabilities, malicious PR examples were not collected in a benchmark.
- **Model degradation occurred near context limits.** — *Root cause:* Large PRs exceeded effective context handling.

## How to respond

- **Built a hand-labeled dataset of real exploits, simulated attacks, and benign PRs.** — The data grounded detection in actual attacker behavior. Trade-off: Required months of manual labeling and ongoing updates.
- **Ran the tool in shadow mode for several months across internal and public repositories.** — Shadow mode provided realistic feedback before production rollout. Trade-off: Delayed enforcement while security teams triaged alerts.
- **Used balanced accuracy because benign PRs vastly outnumber malicious ones.** — The metric avoided bias toward the majority benign class. Trade-off: Required a different metric than raw accuracy.
- **Added new attack variations and false positives to the dataset each month.** — Fresh data refined the model against new attacker behavior. Trade-off: Ongoing curation work is required.

## Measured outcomes and stack

- **Pull requests reviewed per week**: nearly 10,000 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=n/a | enterprise=GitHub, Datadog Static Code Analysis (SAST), Datadog Software Composition Analysis (SCA)

## Playbook steps

- Build a labeled dataset from real exploits, simulated attacks, and benign PRs.
- Test the LLM against real-world exploits such as tj-actions and Nx.
- Measure balanced accuracy because benign PRs dominate.
- Run in shadow mode and triage alerts before enforcement.
- Add new attack variations and false positives monthly.
- Test new models regularly for accuracy and exploit resistance.
- **Trap / anti-pattern:** Relying only on static analysis for intent-based attacks.
- **Trap / anti-pattern:** Using raw accuracy when malicious PRs are rare.
- **Trap / anti-pattern:** Scaling manual review as AI-assisted PR volume grows.
- **Trap / anti-pattern:** Treating a disguised bot-authored commit as trustworthy.
- **Ask on scoping call:** What PR volume must the system review in real time?
- **Ask on scoping call:** What false positive rate can developers tolerate?
- **Ask on scoping call:** Which real exploits should the test set include?
- **Ask on scoping call:** How will the team label benign PRs that look risky?

## Key takeaways

- LLMs can judge intent where static tools match patterns.

- A curated malicious PR dataset is required for evaluation.

- Shadow mode and adversarial testing precede production use.

- Balanced accuracy fits rare malicious PR detection.

## Evidence

**T2** — Named Datadog security engineers describe a first-hand production system.

## Source

[Callan Lamb, Christoph Hamsen, Julien Doutre, Jason Foral, Kassen Qian](https://www.datadoghq.com/blog/engineering/malicious-pull-requests/) · datadoghq.com · 2025-10-21
