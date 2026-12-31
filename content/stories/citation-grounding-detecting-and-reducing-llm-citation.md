---
id: "citation-grounding-detecting-and-reducing-llm-citation"
title: "Graph coverage decided reported legal citation hallucination rates"
author: "Volodymyr Ovcharov"
organization: "LEX AI LLC"
date: "2026-08-08"
url: "https://arxiv.org/html/2606.00898"
source_type: "research-paper"
industries: ["legal"]
problem_types: ["evaluation-measurement", "hallucination-reliability", "data-quality-silos"]
software_types: ["llm-evaluation-harness"]
platforms_used: ["aws-bedrock"]
engagement_phases: ["evaluation-hardening"]
summary: "A study scored 400 Ukrainian legal responses against two snapshots of one citation graph. The sparse snapshot implied 15 to 21 percent of citations were hallucinated, while the dense one scored the same text at 0.989 to 0.999. Model rankings did not survive the change."
key_takeaways: ["Validate the reference graph before trusting a hallucination metric built on it.", "Put confidence intervals on model comparisons before ranking systems.", "Treat a missing citation as unverified until a registry confirms it does not exist."]
evidence_tier: "T2"
evidence_note: "Single-author arXiv preprint from LEX AI that releases the dense node set, responses and code. The sparse snapshot was overwritten and cannot be republished."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The paper tests citation grounding, the share of a response's statute citations that appear as nodes in a citation graph harvested from court decisions. The method needs no annotators or reference answers. The author evaluated 100 Ukrainian legal queries across four commercial models served through AWS Bedrock: Claude Haiku 4.5, Mistral Pixtral Large, Amazon Nova Pro and Amazon Nova Lite.

## What went wrong

Holding responses, extractor and metric fixed, only the graph changed. Against a sparse snapshot with 22 thousand statute nodes, scores ranged from 0.791 to 0.855. Against a dense snapshot re-derived ten weeks later, with 320 thousand nodes, the same responses scored 0.989 to 0.999. All 54 citations flagged by the sparse graph named real statute articles, a 100% false positive rate. Bootstrapping over queries showed that no pair of systems separated at 95% confidence at any graph size tested. A dense graph gives trustworthy flags but no discrimination between models.

## Response and open gaps

The author re-derived a dense snapshot, subsampled it to show that coverage explained the effect, bootstrapped over queries and checked flags against an independent legislation registry. Of four citations flagged by the dense graph, two named articles beyond their code's last provision, one was a real article no harvested decision cites, and one could not be classified. The paper keeps existence checking only as a high-precision, low-recall fabrication detector. A gap remains: existence checking cannot separate fabrication from repeal or from a missing index entry.

## Key takeaways

- Validate the reference graph before trusting a hallucination metric built on it.
- Put confidence intervals on model comparisons before ranking systems.
- Treat a missing citation as unverified until a registry confirms it does not exist.

## Evidence

**T2** — Single-author arXiv preprint from LEX AI that releases the dense node set, responses and code. The sparse snapshot was overwritten and cannot be republished.

## Source

[Volodymyr Ovcharov](https://arxiv.org/html/2606.00898) · LEX AI LLC · 2026-08-08
