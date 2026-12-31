---
id: "automotive-manufacturing-defect-detection-ai-sequere-ai"
title: "Lighting variation forced a retrain of an automotive defect detection system"
author: "Sequere AI Engineering"
organization: "Sequere AI"
date: "unknown"
url: "https://sequere.com/manufacturing-defect-detection"
source_type: "case-study"
industries: ["manufacturing"]
problem_types: ["visual-inspection-quality", "data-quality-silos", "user-adoption-change-mgmt", "latency-cost"]
software_types: ["computer-vision-inspection"]
platforms_used: ["docker", "postgres"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "Sequere AI built edge vision inspection for an unnamed Tier 1 automotive supplier. A first model trained under one lighting setup had a false positive rate near 18% on the floor. The team recollected data across full shifts and retrained."
key_takeaways: ["Collect training images in the factory across the full range of shift lighting.", "Test camera coverage on real parts before fixing the station design.", "Set rejection thresholds per part number."]
evidence_tier: "T3"
evidence_note: "Vendor case study with an unnamed client. Escape rate and latency figures are the vendor's own claims."
usage_rights_status: "unknown"
training_eligible: false
---

## Context

The supplier relied on manual visual inspectors for roughly 60,000 units a day across eight lines and reported a defect escape rate of about 2%, with two recall events in eighteen months. It made over 340 part numbers with different geometry and tolerances. Each part allowed under 200 milliseconds to capture, process and reject, so inference had to run at the edge.

## What went wrong

The first model was trained on defect images from a single controlled lighting setup. Ambient light on the floor changed between early, mid-day and late shifts, and the false positive rate rose to around 18%. Spurious rejections overwhelmed the inspection team and damaged trust, so the rollout was paused. A second false start was the original four-camera station design, which had seemed sufficient in lab testing. Oil films, discolouration and surface transitions also produced false positive patterns.

## How they fixed it

The team collected data across a full shift cycle on all eight lines, annotated 40,000 more images and retrained, which added six weeks. The deployed design uses twelve cameras per station fired by the conveyor encoder, OpenCV exposure normalisation and cropping, a part identifier from a QR code that selects thresholds, a custom YOLOv8 model on Jetson Orin, and weighted voting across views. Rejections and images are logged to PostgreSQL and mirrored to S3. The vendor reports a 0.03% escape rate after deployment.

## Key takeaways

- Collect training images in the factory across the full range of shift lighting.
- Test camera coverage on real parts before fixing the station design.
- Set rejection thresholds per part number.

## Evidence

**T3** — Vendor case study with an unnamed client. Escape rate and latency figures are the vendor's own claims.

## Source

[Sequere AI Engineering](https://sequere.com/manufacturing-defect-detection) · Sequere AI · unknown
