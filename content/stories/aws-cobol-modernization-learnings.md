---
id: "aws-cobol-modernization-learnings"
title: "Read the COBOL before translating it"
author: "Dr. Asa Kalavade"
organization: "AWS"
date: "2026-02-26"
url: "https://aws.amazon.com/blogs/machine-learning/learnings-from-cobol-modernization-in-the-real-world/"
source_type: "engineering-blog"
industries: ["financial-services", "defense-gov", "manufacturing", "horizontal-enterprise"]
problem_types: ["legacy-code-modernization", "legacy-integration", "evaluation-measurement", "security-compliance-rbac"]
software_types: ["legacy-code-modernization", "code-engineering-ai"]
platforms_used: ["aws-transform"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening", "production-rollout"]
summary: "AWS describes recurring problems in mainframe modernization projects. A translated routine can look right while overlooking dependencies in another program."
key_takeaways: ["Map calls and data flow with deterministic tools. Give the model a complete, bounded section to explain.", "Run both versions on the same boundary cases."]
evidence_tier: "T4"
evidence_note: "The AWS Transform lead draws on work with over 400 customers. The article gives no single conversion rate for COBOL estates."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

AWS Machine Learning Blog (February 26, 2026) argues the question is not 'should we use AI for COBOL modernization?' but how to set AI up: traceability for regulators, platform-specific behavior handled correctly, consistency across a portfolio, and scale to hundreds of interconnected programs. AWS Transform builds a complete deterministic model (dependency graph aligned with actual compiler semantics) before AI extracts business logic, validates every output against deterministic evidence, and maps specs back to original code. Customer claims at the end (BMW Group, Fiserv, Itau) are AWS-reported without methodology.

## What went wrong

- **AI sees one program; the system is a landscape.** A single program can run tens of thousands of lines pulling shared definitions, calling other programs, orchestrated through JCL. Feed AI one program and it misses dependencies it was never shown, producing output that 'looks reasonable for the code it can see'.
- **Platform behavior is invisible in source.** The same COBOL source behaves differently by compiler/runtime (rounding, memory layout, middleware). In financial systems a rounding difference 'isn't a cosmetic issue. It's a material error.'
- **Regulators ask one question: can you prove you didn't miss anything?** AI reading source alone does not produce auditable traceability.
- **Test data planned too late kills projects.** Teams complete conversion then stall because nobody planned for data capture; portfolio one-size-fits-all (convert everything the same way) is why projects blow up.

## How to respond

- **Deterministic reverse engineering, then AI.** Extract implicit dependencies deterministically first, then feed AI bounded, complete units with everything resolved; AI focuses on business logic and specification generation.
- **Validate against deterministic evidence.** Every AI output is validated against the extracted evidence; specs map back to original code so 'did you miss anything?' has a verifiable answer.
- **Portfolio paths, not one path.** Some apps re-imagine from scratch, some convert deterministically to Java, some leave the data center first, some stay on the mainframe.
- **Test planning and on-prem data capture from day one**, not as a cleanup exercise at the end.

## Playbook steps

1. Budget reverse engineering as the project, not a pre-phase: if coding assistants are only good at the second half, the first half decides success.
2. Never feed raw single programs to an LLM; extract copybooks, subroutines, shared files and JCL deterministically into bounded, complete units first.
3. Resolve platform-specific behavior (compiler/runtime semantics, rounding) before generation, and trace every spec line back to source for regulators.
4. Plan test-data capture in week one and assign a portfolio path per application before converting anything.

## Key takeaways

- AWS's core claim, from 400+ enterprise customers: reverse engineering is where mainframe projects live or die, while coding assistants are genuinely good only at forward engineering given a clear, validated spec.
- Bounded, complete context is the fix for dependency blindness: deterministic extraction of copybooks, called subroutines, shared files and JCL first, then AI on sized units with known inputs and expected outputs.
- Platform-aware context matters: compiler/runtime differences (rounding, memory layout, middleware) are not in the source and must be resolved before generation or output 'looks right but behaves differently'.
- AWS-reported customer claims (no methodology published): BMW Group testing time -75% and coverage +60%; Fiserv modernization 29+ months to 17 months; Itau discovery and testing time -90% and 75% faster modernization.

## Evidence

**T4** — The AWS Transform lead draws on work with over 400 customers. The article gives no single conversion rate for COBOL estates.

## Source

[Dr. Asa Kalavade](https://aws.amazon.com/blogs/machine-learning/learnings-from-cobol-modernization-in-the-real-world/) · AWS · 2026-02-26
