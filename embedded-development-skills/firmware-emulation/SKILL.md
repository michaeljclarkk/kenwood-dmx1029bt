---
name: firmware-emulation
description: Build or review an offline replay for embedded firmware, isolate a peripheral interaction, or compare packaged builds against an independent stimulus. Use for emulated regressions, partial hardware models and tests that pass while a device fails.
---

# Firmware emulation

Choose one claim whose answer would change the next engineering decision. A good first result can be a reproduced failure on the archived package. A full board emulator is rarely a prerequisite.

## Pick the smallest useful experiment

1. Write the symptom, two plausible explanations and the observation that separates them. For a new feature, state the change expected from stock and the behaviour that must survive it.
2. Identify the exact package, module and revision. Reuse any matching REA evidence for the call path, data layout and imports. Verify addresses against the loaded image. File offsets, analysis wrappers and guest addresses can differ. Mark assumptions explicitly.
3. Pick the lowest cost level that crosses the disputed boundary.

| Question | Run | Observe |
| --- | --- | --- |
| Does the proposed state machine handle interrupted input? | Host model with a deterministic clock | Ordered transitions, effects, outstanding work |
| Does the packaged code choose the intended path? | A verified entry point in an isolated emulator with modeled dependencies | Actual dispatch, arguments, writeback and return to caller |
| Does the downstream component act on the request? | Connect the actual producer output to the next component or an independently validated model | Distinguishable signal at its output, ownership on exit |
| Is the effect present on this physical unit? | Specify a focused owner or bench observation | Actual display, sound, timing or device response |

When only a model is available, name its inputs and limitations. A package digest beside a host reimplementation does not establish guest execution.

## Build the replay

- Pin the starting state, clock, event order, payload identities and expected observations **before** changing the candidate. Label recorded and synthetic portions separately. A photographed message ID cannot establish the missing payload.
- Keep the peer independent. Replaying only requests the candidate advertises assumes a real peer accepts that change. Preserve the earlier peer trace and mark any changed negotiation as requiring independent confirmation. For an adaptive peer, freeze its policy and external inputs. Record responses as observations.
- Start from a clean snapshot for each run. Use a bounded instruction or tick budget. Keep a host budget exhaustion separate from a guest timeout. Model only the services required for the question. Stop on unexpected calls or unmapped accesses and record the last completed transition. A stub that always succeeds can hide the entire failure.
- Verify the starting path on stock using a known behaviour. Match the actual calling convention and reset state. Where the ABI leaves a return value unspecified, vary the prior register value and inspect the resulting state. Include failure after partial acquisition and verify the resource can be acquired again.
- Check beyond the last successful call. A write count cannot tell which input the mixer selected. Feed distinct signals, trace the selected output and vary the starting owner independently of the build. Exercise interruption, release and a fresh entry. Check that a delayed completion cannot act on a replacement session.

## Decide what the result supports

Require the old failure or stock behaviour to appear under the same stimulus as the candidate. A mismatch on the baseline leaves the explanation open. Change one assumption at a time and preserve the failed run. Put model changes through both builds.

For a paired test, use [the replay checker](references/replay.md) to compare independently captured run reports, package identities and the frozen case. It consumes reports from your harness. It does not run firmware.

Return the reproduction command, exact package identities, what actually executed, what was modeled, the first divergent observable, cleanup result and remaining hardware question. If a device report contradicts the replay, identify the first unobserved boundary and capture one observation there. Keep unrelated symptoms separate.
