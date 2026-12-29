---
id: "recast-pre-registered-test-of-agent-built-cobol"
title: "RECAST: Pre-registered test of agent-built COBOL migrations against legacy program"
author: "Bogdan Raduta"
organization: "Zenodo"
date: "2026-11-03"
url: "https://doi.org/10.5281/zenodo.24223974"
source_type: "research-paper"
industries: ["financial-services"]
problem_types: ["legacy-integration", "legacy-code-modernization", "evaluation-measurement", "hallucination-reliability"]
software_types: ["legacy-code-modernization", "llm-evaluation-harness"]
platforms_used: ["mcp", "oracle"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The study rebuilt AWS CardDemo COBOL programs from AI-generated documentation. It compared old and new outputs record by record on the same data. Two of three confirmatory builds passed every condition. The third differed on two units of one screen."
key_takeaways: ["Record-level comparison exposed failures that reading could not.", "A frozen screen specification improved whole-application rebuilds.", "Documentation edits propagated rule changes in most builds.", "Public sample code can inflate results through model recall."]
evidence_tier: "T2"
evidence_note: "Named author reports a first-hand pre-registered study, but FlowX.AI tested its own platform."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected documentation-only rebuilds to match legacy behavior. Wiki-only builds matched money files but failed screens and end-to-end flows. A frozen screen specification improved results, but full equivalence still required three of three builds."
---

## Context

The study rebuilt AWS CardDemo COBOL programs from AI-generated documentation. It compared old and new outputs record by record on the same data. Two of three confirmatory builds passed every condition. The third differed on two units of one screen.



- **Other tools mentioned:** FlowX.AI, FlowX Platform MCP, GnuCOBOL, AWS CardDemo

## What went wrong

- **Wiki-only rebuilds failed screens, list paging, browser, end-to-end, export, and import.** — *Root cause:* Documentation alone did not capture screen behavior and legacy defects.
- **Thin-wiki matches came largely from model memory of public CardDemo source.** — *Root cause:* Public codebase allowed recall instead of documentation-driven rebuild.
- **One confirmatory build differed on two units of one screen.** — *Root cause:* Build reproduced a catalogued legacy PF8 behavior on the last page.

## How they fixed it

- **Created a screen specification with 17 program pages, batch pages, and a catalogue of 150 legacy defects.** — Two fresh builds passed every condition on frozen inputs. Trade-off: Required development builds to develop and freeze the inputs.
- **Changed business rules by editing documentation, then rebuilt.** — CR2 matched the edited legacy program on every record in 3 of 3 builds. Trade-off: Rule changes depended on documentation completeness.
- **Pre-registered and timestamped the protocol before builds were scored.** — Scoring used frozen answer keys and independent record comparison. Trade-off: Later amendments had to be dated separately.

## Measured outcomes and stack

- **Confirmatory builds passing every condition**: 2 of 3 *(first-hand)*
- **Scored units equal to legacy in passing builds**: 38,298 of 38,298 *(first-hand)*
- **CR2 rule-change builds matching edited legacy**: 3 of 3 *(first-hand)*
- **Further rule-change builds following the change**: 16 of 18 *(first-hand)*
- **Browser check steps passed**: 60 of 60 *(first-hand)*
- **Stack:** models=n/a | orchestration/RAG=FlowX Platform MCP | enterprise=AWS CardDemo, GnuCOBOL

## Playbook steps

- Run legacy and rebuilt systems on the same data.
- Compare every output record with a scorer.
- Pre-register the protocol before scoring any build.
- Freeze documentation and screen inputs before confirmatory builds.
- Catalog legacy defects before judging equivalence.
- Test rule changes by editing documentation first.
- **Trap / anti-pattern:** Do not judge rebuilds by reading documentation alone.
- **Trap / anti-pattern:** Do not trust public-code results without a disguise control for model recall.
- **Trap / anti-pattern:** Do not claim full equivalence from two of three builds.
- **Trap / anti-pattern:** Do not treat behavior match as proof that either system is correct.
- **Ask on scoping call:** Can the legacy system run off-mainframe with frozen golden outputs?
- **Ask on scoping call:** Which legacy defects must the rebuild reproduce?
- **Ask on scoping call:** Are screen behaviors specified separately from batch logic?
- **Ask on scoping call:** Will confirmatory cases differ from development cases?

## Key takeaways

- Record-level comparison exposed failures that reading could not.

- A frozen screen specification improved whole-application rebuilds.

- Documentation edits propagated rule changes in most builds.

- Public sample code can inflate results through model recall.

## Evidence

**T2** — Named author reports a first-hand pre-registered study, but FlowX.AI tested its own platform.

## Source

[Bogdan Raduta](https://doi.org/10.5281/zenodo.24223974) · Zenodo · 2026-11-03
