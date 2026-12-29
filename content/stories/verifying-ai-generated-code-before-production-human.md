---
id: "verifying-ai-generated-code-before-production-human"
title: "Verifying AI-generated code before production: human review, strict typing, and tests"
author: "HNipps"
organization: "reddit/r/ExperiencedDevs"
date: "2026-03-21"
url: "https://www.reddit.com/r/ExperiencedDevs/comments/1rzq738/what_tools_and_techniques_are_you_using_to_verify/"
source_type: "community-discussion"
industries: ["horizontal-enterprise"]
problem_types: ["hallucination-reliability", "evaluation-measurement", "handoff-maintainability"]
software_types: ["code-engineering-ai"]
platforms_used: ["openai", "anthropic-claude"]
engagement_phases: ["evaluation-hardening", "production-rollout", "handoff-maintenance"]
summary: "A developer reported that mathematical proofs helped only partly because bugs appeared outside and between verified code. Commenters argued that humans should still read production code and review it immediately after AI writes it. Commenters also recommended strict typing, unit tests for core functionality, and compiler checks."
key_takeaways: ["Proofs covered only part of the code; bugs appeared in unverified gaps.", "Human review immediately after AI generation was the most consistent check cited.", "Strict typing and unit tests were presented as baseline practice, not AI-specific additions."]
evidence_tier: "T4"
evidence_note: "Anonymous Reddit comments with one named poster; no independent verification."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The poster expected mathematical proofs to verify AI-generated code. In practice, bugs remained outside and between the verified code."
---

## Context

A developer reported that mathematical proofs helped only partly because bugs appeared outside and between verified code. Commenters argued that humans should still read production code and review it immediately after AI writes it. Commenters also recommended strict typing, unit tests for core functionality, and compiler checks.



- **Other tools mentioned:** Go, Python

## What went wrong

- **Mathematical proofs did not cover all bugs in AI-generated code.** — *Root cause:* Bugs occurred outside and between verified code.
- **Python type annotations were not super effective for verification.** — *Root cause:* The work codebase uses Python rather than a stricter-typed language such as Go.
- **Using another AI for verification raises a hallucination and accountability question.** — *Root cause:* A verifying AI could hallucinate, leaving unclear responsibility.

## How to respond

- **Have humans read every line of code that goes into production and review it right after AI writes it.** — Commenters stated no consistent alternative verification method had been found. Trade-off: Keeps a human bottleneck in the process.
- **Use strict typing and ask AI to use it, especially for complex systems.** — Commenters said compilers should catch type errors. Trade-off: Not fully effective in the poster's Python codebase.
- **Ask for unit tests for core functionality.** — Commenters presented tests as standard professional practice alongside typing. Trade-off: Extensive tests and validation phases can still miss big issues.
- **Keep individual engineers responsible for validating their code, with human-in-the-loop decisions left to the team.** — A commenter reported this as their company's stated stance. Trade-off: Responsibility remains with engineers despite AI assistance.

## Playbook steps

- Review AI-generated code with a human immediately after generation.
- Require strict typing where the language supports it.
- Require unit tests for core functionality.
- Let the compiler catch type errors before production.
- Keep the engineer responsible for validating the final code.
- **Trap / anti-pattern:** Relying only on mathematical proofs for verified sections while ignoring code outside and between them.
- **Trap / anti-pattern:** Using another AI as the sole verifier without human accountability.
- **Trap / anti-pattern:** Assuming extensive tests and validation phases catch all big issues.
- **Ask on scoping call:** Which language and typing system does the core codebase use?
- **Ask on scoping call:** Who remains responsible for validating AI-generated code?
- **Ask on scoping call:** What parts of the code can be formally verified, and what remains unverified?

## Key takeaways

- Proofs covered only part of the code; bugs appeared in unverified gaps.

- Human review immediately after AI generation was the most consistent check cited.

- Strict typing and unit tests were presented as baseline practice, not AI-specific additions.

## Evidence

**T4** — Anonymous Reddit comments with one named poster; no independent verification.

## Source

[HNipps](https://www.reddit.com/r/ExperiencedDevs/comments/1rzq738/what_tools_and_techniques_are_you_using_to_verify/) · reddit/r/ExperiencedDevs · 2026-03-21
