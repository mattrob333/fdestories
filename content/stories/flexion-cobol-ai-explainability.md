---
id: "flexion-cobol-ai-explainability"
title: "Flexion tested ten models on COBOL explanations"
author: "Flexion"
organization: "Flexion"
date: "2026-01-26"
url: "https://flexion.us/case-study/cobol-ai-modernization/"
source_type: "case-study"
industries: ["healthcare", "defense-gov"]
problem_types: ["legacy-code-modernization", "evaluation-measurement", "data-quality-silos"]
software_types: ["legacy-code-modernization", "code-engineering-ai"]
platforms_used: ["anthropic-claude"]
engagement_phases: ["discovery-scoping", "prototype-poc", "evaluation-hardening"]
summary: "Flexion ran a two-week experiment on a legacy healthcare system. A similar-looking description can still miss a business rule that a rewrite must preserve."
key_takeaways: ["Require structured explanations and check them against the original program.", "Ask a maintainer to identify the inputs that trigger each rule."]
evidence_tier: "T4"
evidence_note: "Flexion reports a two-week experiment for an unnamed federal healthcare agency. It tested explanations before translation."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Flexion's case study describes a multi-year payment systems modernization program for a federal healthcare agency whose claims system embeds decades of payment rules and policy decisions in millions of lines of COBOL and JCL, with the code itself as the primary source of truth. Engineers who understood both the language and the policy intent were retiring. Flexion's hypothesis was deliberately narrow: if LLMs could reliably explain COBOL programs, teams could reduce modernization risk before touching production code. Supporting PoC code was generated with Claude Code and reviewed/refined by engineers.

## What went wrong

- **The code is the source of truth, and few can read it.** Payment rules and policy decisions are embedded in millions of lines of COBOL/JCL; engineers who understood both language and policy intent were retiring, and stakeholders could not confirm behavior still matched intent.
- **Translation alone does not restore understanding.** The challenge 'could not be solved through code translation alone'; modernization required restoring understanding before any code changed.
- **LLM output is probabilistic.** Prompt-only approaches produced inconsistent results, and model choice mattered: some models excelled at code assistance while others performed better at reasoning and translation.

## How they fixed it

- **Constrain the task to explanation.** Structured explanations covering what a program does, what data it reads and updates, what outputs it produces, and how it depends on other components; success defined by clarity and consistency, not automation.
- **Measure model selection objectively.** A Python pipeline scored ten candidate models against an existing Hugging Face COBOL-to-natural-language dataset using ROUGE, rather than building a client-specific dataset within the two-week window.
- **Schema-constrain output.** A defined JSON schema significantly improved consistency, structure and usefulness, making explanations easier for engineers and stakeholders to review and validate.
- **Keep it out of production.** The PoC operated safely outside production systems with daily alignment on goals, acceptance criteria and results.

## Playbook steps

1. Prove explainability before translation: a two-week PoC on 'can the system explain itself?' de-risks the whole modernization.
2. Score models on an objective, repeatable metric (ROUGE here) and pick for explanation quality, not general reputation — then accept that a client-specific dataset is still needed for production.
3. Use a JSON schema to constrain output; prompt-only generation is inconsistent by default.
4. Define success as clarity and consistency that business and policy stakeholders can validate — not as code generated.

## Key takeaways

- The PoC validated a narrow hypothesis in two weeks: LLMs can reliably turn complex COBOL programs into clear, structured explanations of behavior, data usage, outputs and dependencies that engineers and business stakeholders can trust and act on — without touching production code.
- Ten models were evaluated with a Python/ROUGE pipeline against an existing Hugging Face dataset; IBM Granite Code and Wizard Coder were the strongest candidates, with Wizard Coder selected for performance, output quality and execution efficiency.
- Prompt-only approaches produced inconsistent results; introducing a defined JSON schema significantly improved consistency, structure and usefulness.
- The client context is a large federal healthcare agency's claims adjudication modernization, with millions of lines of COBOL and JCL embedding decades of payment rules — the highest-stakes setting for 'explain before you translate'.

## Evidence

**T4** — Flexion reports a two-week experiment for an unnamed federal healthcare agency. It tested explanations before translation.

## Source

[Flexion](https://flexion.us/case-study/cobol-ai-modernization/) · Flexion · 2026-01-26
