---
name: hardware-feedback-loop
description: Turn scarce bench time, owner observations, screenshots or logs into one discriminating hardware check and a repeatable offline regression. Use when an embedded device is remote or a simulated success disagrees with the real unit.
---

# Hardware feedback loop

Identify the last independently confirmed event and the first disputed one. Write competing explanations that predict different observations. Example: the receiver stopped before frame delivery, or frames arrived but another surface covered them. The next useful measurement is between those events.

## Spend one observation well

Start with existing evidence. Prefer a passive observation of the exact installed version when it answers the question. Cross starting conditions with builds. If one user started from Radio on one version and Bluetooth on another, first repeat the missing starting condition on the same installed version.

When choices are unclear, use [choose_probe.py](scripts/choose_probe.py) with Python 3. Save a table of short observable outcomes as JSON and run `python scripts/choose_probe.py probes.json`. Within a set of feasible checks of comparable cost it ranks the smallest worst-case number of remaining explanations. `null` is an unknown prediction compatible with every outcome. The tool does not attach probabilities. Skip probes that require unnecessary changes, disclose private data or cannot be performed safely.

```json
{
  "causes": ["no frames", "occluded surface", "missing touch"],
  "checks": {
    "USB light": ["on", "on", "on"],
    "last visible stage": ["setup", "decoded", "visible"],
    "frame count moved": ["no", "yes", "yes"]
  }
}
```

If no observation separates the causes, change where you measure. Avoid adding ten counters for ten upstream steps while the actual disputed output remains unobserved.

## Design for a single photo

Keep the exact build identity, starting source and a short session number. Latch the furthest **completed** stage separately from the operation in progress. Record the first failure, exit reason, current owner and release outcome. Freeze the important fields across pings, retries and cleanup until the next explicit start. Do not show phone identifiers or secrets. Match each display label to the event it actually proves.

A compact owner request could read “With the unit stationary and already running the agreed build, start from Bluetooth music. Open the panel once. If the music stops, photograph the entire status area before trying anything else. Stop if the normal controls become unavailable.” Tailor that example to the device. Keep any update decision separate from the observation request. No owner contact or deployment is implied.

## Close the loop

1. Record the reported sequence, photo or trace, exact package and companions. Keep the owner's statements separate from what a photo shows. A version string alone may name multiple packages.
2. Turn the smallest useful sequence into a frozen replay. Label synthetic field values. A photograph of a message ID supplies no payload. An identical error on both the working and failed builds explains the display yet may leave the cause unresolved.
3. Run the archived failure and proposed fix under the same inputs. Check continued operation, preemption, exit and the next session. Preserve any unexplained symptom separately.
4. Return a small evidence table with the highest confirmed stage, what would falsify the current explanation, the next check and the exact fallback. Distinguish an available archive from proven physical recovery. Promote only the exact tested combination and list any untested paths.
