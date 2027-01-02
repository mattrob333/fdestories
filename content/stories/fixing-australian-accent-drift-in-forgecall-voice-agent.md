---
id: "fixing-australian-accent-drift-in-forgecall-voice-agent"
title: "Fixing Australian Accent Drift in ForgeCall Voice Agent"
author: "Abdelmoula Bilel"
organization: "ForgeCall"
date: "2027-01-02"
url: "https://dev.to/abdelmoula_bilel/how-do-you-make-an-ai-voice-agent-sound-human-44o1"
source_type: "engineering-blog"
industries: ["life-sciences"]
problem_types: ["model-capability-gaps", "evaluation-measurement", "user-adoption-change-mgmt"]
software_types: ["voice-ai", "recruiting-conversational-ai"]
platforms_used: ["elevenlabs", "anthropic-claude"]
engagement_phases: ["prototype-poc", "evaluation-hardening", "production-rollout"]
summary: "ForgeCall recruiters practise cold calls on AI candidates. Australian voices lost their accent on real calls. The team changed models and stability per voice and fixed greeting and accent-tag prompts. Ten of 13 voices then held their accent."
key_takeaways: ["Accent drift appears on live calls even when samples sound correct.", "Per-voice model and stability settings beat one global setting.", "Exact quoted instructions work better than described instructions.", "Verify evaluation tools before spending credits on tests."]
evidence_tier: "T2"
evidence_note: "Named first-hand account by the builder who tested the voices."
usage_rights_status: "unknown"
training_eligible: false
assumption_vs_reality: "The team expected sample voices and a single model setting to hold an accent on live calls. In reality, 11 of 13 voices lost the accent, and the first word often set the wrong accent."
---

## Context

ForgeCall recruiters practise cold calls on AI candidates. Australian voices lost their accent on real calls. The team changed models and stability per voice and fixed greeting and accent-tag prompts. Ten of 13 voices then held their accent.



- **Other tools mentioned:** SpeechBrain, eleven_v3_conversational, eleven_v4_turbo

## What went wrong

- **Voices lost Australian accent during calls and switched to American, English, or Canadian.** — *Root cause:* Same model and stability setting for all voices did not hold accent on real calls.
- **First greeting sounded American, then corrected itself.** — *Root cause:* First word has no prior audio, so the model guessed an accent.
- **Accent tag appeared on hello but not on later replies.** — *Root cause:* Prompt described the tag instead of quoting the exact words.
- **Accent classifier gave wrong pass and fail results for Arabic voices.** — *Root cause:* Classifier had no Arabic class.

## How they fixed it

- **Tested all 13 voices on the same call, then gave each voice its own model and stability value.** — 10 of the 13 held their accent on the same call. Trade-off: Retired 3 voices that still failed.
- **Stopped candidates from answering with a bare Hello? and used a fuller greeting.** — Fuller greeting tested as Australian far more often than Hello? alone.
- **Put the exact tag text in the prompt: Begin every reply with [Arabic accent] exactly like that.** — Australian tag appeared on 58 of 59 replies.
- **Listened to voices manually after classifier failed for Arabic.** — Author completed manual check in 2 minutes. Trade-off: Manual listening replaced automated measurement.
- **Added a flag button after every call for voice problems.**

## Measured outcomes and stack

- **Australian voices losing accent on replay**: 11 of 13 → n/a *(first-hand)*
- **Voices holding accent after per-voice settings**: 10 of 13 *(first-hand)*
- **Hello? classified as Australian**: 1 out of 24 *(first-hand)*
- **Fuller greeting classified as Australian**: 13 out of 24 *(first-hand)*
- **Accent tag present on replies**: 0 of next 14 replies → 58 of 59 replies *(first-hand)*
- **ElevenLabs credits spent on accent measurement**: About 42,000 *(first-hand)*
- **Stack:** models=eleven_v3_conversational, eleven_v4_turbo, LLM (unspecified, swapped) | orchestration/RAG=n/a | enterprise=n/a

## Playbook steps

- Replay each voice on the same real call. Do not trust samples.
- Set model and stability per voice. Test stability changes before retiring voices.
- Test greetings separately. Avoid a bare first word.
- Quote exact accent tags in the prompt. Do not describe them.
- Check classifier classes before spending credits on measurement.
- Add a post-call flag button for accent slips.
- **Trap / anti-pattern:** Use one model and stability value for all voices.
- **Trap / anti-pattern:** Judge accent from vendor samples only.
- **Trap / anti-pattern:** Describe a required tag in the prompt instead of quoting it.
- **Trap / anti-pattern:** Trust an accent classifier without checking its language classes.
- **Ask on scoping call:** Which accents must hold for a full call, not just a sample?
- **Ask on scoping call:** How will you test the first greeting separately?
- **Ask on scoping call:** Does your evaluation tool support every accent you need?

## Key takeaways

- Accent drift appears on live calls even when samples sound correct.

- Per-voice model and stability settings beat one global setting.

- Exact quoted instructions work better than described instructions.

- Verify evaluation tools before spending credits on tests.

## Evidence

**T2** — Named first-hand account by the builder who tested the voices.

## Source

[Abdelmoula Bilel](https://dev.to/abdelmoula_bilel/how-do-you-make-an-ai-voice-agent-sound-human-44o1) · ForgeCall · 2027-01-02
