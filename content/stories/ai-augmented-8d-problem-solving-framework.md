---
id: "ai-augmented-8d-problem-solving-framework"
title: "AI-Augmented 8D Problem Solving Framework for Manufacturing Quality"
author: "Siva Ravi; Girish Kumar Gopalakrishnan"
organization: "IEOM Society International"
date: "unknown"
url: "https://ieomsociety.org/proceedings/milwaukee2026/191.pdf"
source_type: "research-paper"
industries: ["manufacturing"]
problem_types: ["data-quality-silos", "unstructured-documents", "workflow-orchestration", "hallucination-reliability", "evaluation-measurement"]
software_types: ["rag-enterprise-search", "agentic-workflow"]
platforms_used: ["anthropic-claude", "langgraph", "stripe"]
engagement_phases: ["discovery-scoping", "prototype-poc", "data-integration", "evaluation-hardening"]
summary: "The study built an AI-augmented 8D framework using LLMs, retrieval-augmented generation, and a manufacturing knowledge graph. The team tested it with 40 engineers, five experts, and 37 live cases over 12 weeks. The framework targeted weak problem scoping, root cause overload, and poor knowledge transfer."
key_takeaways: ["Ground root cause hypotheses in retrieved historical evidence.", "Preserve the 8D structure and add domain overlays instead of replacing the workflow.", "Measure accuracy, cycle time, and cognitive load together."]
evidence_tier: "T2"
evidence_note: "Named authors report a controlled experiment and field deployment."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected conventional 8D execution to fail mainly on process discipline. The study found three persistent failure modes in D2 scoping, D4 root cause analysis, and D7 knowledge transfer."
---

## Context

The study built an AI-augmented 8D framework using LLMs, retrieval-augmented generation, and a manufacturing knowledge graph. The team tested it with 40 engineers, five experts, and 37 live cases over 12 weeks. The framework targeted weak problem scoping, root cause overload, and poor knowledge transfer.

## What went wrong

- **Inconsistent problem scoping in D2** — *Root cause:* Vague and inconsistently structured problem descriptions undermined downstream root cause investigations.
- **Cognitive overload during root cause analysis in D4** — *Root cause:* Analysts navigated large volumes of fragmented historical failure data.
- **Inadequate knowledge transfer undermining D7** — *Root cause:* Knowledge did not transfer across problem-solving cycles.

## How to respond

- **Integrated LLMs, RAG, and a manufacturing knowledge graph into a discipline-preserving, human-supervised pipeline.** — RAG grounded generated hypotheses in verified historical data and reduced hallucination risk. Trade-off: Knowledge graph scope and single-site field deployment limit generalisation.
- **Built a reusable prompt library for all eight disciplines.** — The library preserved 8D fidelity while adding domain overlays for automotive and card manufacturing.

## Measured outcomes and stack

- **Root cause identification accuracy**: +23 pp to +35 pp *(first-hand)*
- **Time-to-corrective action**: -63% to -72% *(first-hand)*
- **Practitioner cognitive load (NASA-TLX)**: -31% to -43% *(first-hand)*
- **Stack:** models=Large language models | orchestration/RAG=Retrieval-augmented generation, Manufacturing knowledge graph, Human-supervised pipeline, Reusable prompt library for all eight disciplines | enterprise=n/a

## Playbook steps

- Define the three failure modes in D2, D4, and D7 before building.
- Build a discipline-preserving pipeline with human supervision at decision points.
- Ground LLM output with RAG retrieval from verified historical failure data.
- Encode failure knowledge in a manufacturing knowledge graph.
- Test with a controlled experiment, expert panel, and live cases.
- **Trap / anti-pattern:** Do not let AI output replace practitioner judgment at consequential decision points.
- **Trap / anti-pattern:** Do not assume automotive 8D practice transfers directly to card manufacturing.
- **Trap / anti-pattern:** Do not rely on functional testing alone for invisible failure modes such as AIP byte misconfiguration.
- **Ask on scoping call:** Which 8D disciplines fail most often in your current process?
- **Ask on scoping call:** What historical failure data exists, and how fragmented is it?
- **Ask on scoping call:** Are defects reversible, or does containment require destruction?
- **Ask on scoping call:** What regulatory gates apply, such as PCI DSS or EMV requirements?

## Key takeaways

- Ground root cause hypotheses in retrieved historical evidence.

- Preserve the 8D structure and add domain overlays instead of replacing the workflow.

- Measure accuracy, cycle time, and cognitive load together.

## Evidence

**T2** — Named authors report a controlled experiment and field deployment.

## Source

[Siva Ravi; Girish Kumar Gopalakrishnan](https://ieomsociety.org/proceedings/milwaukee2026/191.pdf) · IEOM Society International · unknown
