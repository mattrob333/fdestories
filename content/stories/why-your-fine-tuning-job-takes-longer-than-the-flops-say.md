---
id: "why-your-fine-tuning-job-takes-longer-than-the-flops-say"
title: "FLOP estimates missed real fine-tuning job durations on a shared GPU cluster"
author: "Gabriel Pimenta de Freitas Cardoso et al."
organization: "Dharma-AI"
date: "2026-11-18"
url: "https://huggingface.co/blog/Dharma-AI/predicting-fine-tuning-time"
source_type: "engineering-blog"
industries: ["horizontal-enterprise"]
problem_types: ["forecast-accuracy", "latency-cost", "evaluation-measurement"]
software_types: ["fine-tuning-mlops"]
platforms_used: ["huggingface"]
engagement_phases: ["evaluation-hardening", "production-rollout"]
summary: "Dharma-AI compared fine-tuning time estimates on 272 production jobs run on NVIDIA H200 GPUs. A FLOP-based formula explained little of the observed duration. A CatBoost regressor using only pre-dispatch inputs was far closer in cross-validation."
key_takeaways: ["Schedule shared GPUs from measured wall-clock history rather than compute math alone.", "Include evaluation cadence and checkpoint policy in duration estimates.", "Use only inputs known before dispatch when the estimate drives scheduling."]
evidence_tier: "T2"
evidence_note: "First-party post from the team with 272 logged production runs and stated cross-validation metrics. Results come from one cluster and no live scheduling outcome is reported in the available text."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

Anyone running a shared GPU cluster has to decide which jobs run where and in what order, and that plan depends on how long each job will take. Dharma-AI studied 272 real supervised fine-tuning runs, about 7,382 GPU-hours, on H200 GPUs shared with other training and inference workloads. Durations ranged from 1.6 to 172.4 hours.

## What went wrong

The common estimate divides training floating-point operations by achievable GPU throughput. With model FLOPs utilization at 30%, the best of the reported settings, it reached an R squared of 0.31 and a mean absolute error of 12.41 hours. It misses environment setup, model download, tokenization, periodic evaluation, checkpoint uploads and contention for network and storage. A more detailed analytical model, Calculon, did worse on end-to-end time, with estimates corresponding to a median of only 11% of the observed wall-clock time.

## How they fixed it

The team treated end-to-end duration as supervised regression over features known before dispatch, including hyperparameters, dataset sizes, model identifiers and GPU allocation, plus derived values such as total evaluation samples and checkpoint volume. The FLOP estimate was kept as one feature. In five-fold cross-validation, CatBoost reached an R squared of 0.98, a mean absolute error of 1.71 hours and a median error of 0.51 hours, with 90% of predictions within 4.31 hours. Total evaluation samples ranked first in feature importance, which the authors note is not a causal claim.

## Key takeaways

- Schedule shared GPUs from measured wall-clock history rather than compute math alone.
- Include evaluation cadence and checkpoint policy in duration estimates.
- Use only inputs known before dispatch when the estimate drives scheduling.

## Evidence

**T2** — First-party post from the team with 272 logged production runs and stated cross-validation metrics. Results come from one cluster and no live scheduling outcome is reported in the available text.

## Source

[Gabriel Pimenta de Freitas Cardoso et al.](https://huggingface.co/blog/Dharma-AI/predicting-fine-tuning-time) · Dharma-AI · 2026-11-18
