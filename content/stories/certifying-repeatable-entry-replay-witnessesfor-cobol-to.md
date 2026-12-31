---
id: "certifying-repeatable-entry-replay-witnessesfor-cobol-to"
title: "How entry replay exposed COBOL-to-Java translation defects"
author: "Andras L. Ferenczi"
organization: "American Express"
date: "2026-10-19"
url: "https://arxiv.org/html/2610.27272"
source_type: "research-paper"
industries: ["financial-services"]
problem_types: ["legacy-code-modernization", "evaluation-measurement"]
software_types: ["legacy-code-modernization"]
platforms_used: []
engagement_phases: ["evaluation-hardening"]
summary: "American Express used repeatable source replay to detect 61 defects in a COBOL-to-Java migration. A separate defect-seeding exercise showed that its checks missed altered rounding and precision."
key_takeaways: ["Separate source replay certification from target agreement.", "Use mutation results to identify which classes of defects the comparison can see."]
evidence_tier: "T2"
evidence_note: "The American Express preprint reports test coverage, observed migration defects, and a separate seeded-defect study. The results apply to the surrogate and the selected observations."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The team applied its method to a 33,429-line COBOL application. Its goal was to make like-for-like comparisons between the original program and the generated Java code when suitable tests from program entry were hard to obtain. Local exploration could propose cases, but coverage was counted only when a case replayed from entry.

## What went wrong

The validation campaign found 61 translation defects. A separate defect-seeding experiment exposed a limit in the comparison itself. The gate detected 47.6% of 450 seeded mutations and caught all deleted writes and paragraph calls in executed code. It missed the seeded rounding and precision defects, leaving those behaviors outside the demonstrated assurance.

## How they fixed it

The team froze a harness that reset state and mocked external interactions through a chronological operation tape. It certified 849 synthetic end-to-end cases against the COBOL surrogate, compared the specified observations with Java through the Locksmith Loop, and repaired the Java generator. The generated code matched the surrogate on those observations across the certified set.

## Key takeaways

- Separate source replay certification from target agreement.
- Use mutation results to identify which classes of defects the comparison can see.

## Evidence

**T2**. The American Express preprint reports test coverage, observed migration defects, and a separate seeded-defect study. The results apply to the surrogate and the selected observations.

## Source

[Andras L. Ferenczi](https://arxiv.org/html/2610.27272) · American Express · 2026-10-19
