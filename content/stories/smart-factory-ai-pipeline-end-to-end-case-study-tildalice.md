---
id: "smart-factory-ai-pipeline-end-to-end-case-study-tildalice"
title: "Thermal throttling slowed edge vision inference on an automotive parts line"
author: "TildAlice Engineering"
organization: "TildAlice"
date: "2026-01-10"
url: "https://tildalice.io/smart-factory-ai-pipeline-case-study/"
source_type: "engineering-blog"
industries: ["manufacturing"]
problem_types: ["latency-cost", "data-quality-silos", "visual-inspection-quality", "legacy-integration"]
software_types: ["computer-vision-inspection", "fine-tuning-mlops"]
platforms_used: []
engagement_phases: ["data-integration", "prototype-poc", "production-rollout"]
summary: "A pipeline for a mid-sized automotive parts manufacturer ran YOLOv8 on Jetson Xavier NX edge devices. Above 32 degrees Celsius ambient, thermal throttling raised inference time from 28ms to 85ms. The work moved to a split design with a small edge model and a nearby server."
key_takeaways: ["Load test edge hardware at factory floor temperatures.", "Include device temperature in inference telemetry.", "Audit timestamps and defect code meanings before modeling on historical sensor data."]
evidence_tier: "T3"
evidence_note: "A blog account with an unnamed client and no named individual author. It was rated below T2 because the published code sample references an undefined variable and states that hex encoding is smaller than base64."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The post describes an end-to-end pipeline for a mid-sized automotive parts manufacturer covering computer vision quality inspection, predictive maintenance on time series and production scheduling with reinforcement learning. The first design used edge inference for vision, cloud training, MQTT for transport and an MLOps stack with MLflow and Kubeflow.

## What went wrong

The NVIDIA Jetson Xavier NX devices could not run the full YOLOv8 model at the required 30 frames per second when ambient temperature exceeded 32 degrees Celsius. Thermal throttling raised inference time from 28ms to 85ms and the production line had to slow down. The team spent two days debugging slowdowns that looked random and turned out to follow afternoon shifts when the factory air conditioning struggled. Historical data was also in poor shape. Half the sensors had incorrect timestamps, the database had gaps after SCADA restarts, and nobody currently employed remembered what the defect category codes meant.

## How they fixed it

The team split the vision work. YOLOv8-Nano on the edge device made real-time pass or fail decisions, and YOLOv8-Medium on a nearby edge server, connected by 10GbE instead of WiFi, classified defects 2 to 3 seconds later. Edge devices sent metadata and cropped defect regions over MQTT instead of full images, and included device temperature in each message. For the data problems, 40% of the project timeline went to reconstructing history, helped by a retired quality engineer who still had a 2008 printed manual explaining the defect codes. Custom alignment logic resampled vibration, temperature and motor current streams to a common frequency.

## Key takeaways

- Load test edge hardware at factory floor temperatures.
- Include device temperature in inference telemetry.
- Audit timestamps and defect code meanings before modeling on historical sensor data.

## Evidence

**T3** — A blog account with an unnamed client and no named individual author. It was rated below T2 because the published code sample references an undefined variable and states that hex encoding is smaller than base64.

## Source

[TildAlice Engineering](https://tildalice.io/smart-factory-ai-pipeline-case-study/) · TildAlice · 2026-01-10
