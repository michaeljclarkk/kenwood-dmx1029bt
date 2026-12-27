---
name: embedded-feature-integration
description: Add or scope a feature inside an existing embedded product while keeping factory behaviours intact. Use for firmware-only ports, shared hardware coordination, missing SDKs, and designing an offline implementation another owner can verify.
---

# Integrate a feature into an existing product

For a feasibility question, give a decision per capability and the smallest test that could change it. For implementation, aim for one demonstrable feature from input to output. First state the user's success event and the factory behaviour that must survive. For a remote project, record the exact supplied package and separate observations about this unit from similar products.

## Choose a route

1. Look for a supported configuration or component registry, a native extension API or an existing host. Prefer the smallest route that implements the behaviour. An unused rectangle supplies neither a new action nor a data source.
2. For an unknown package, use installed REA tools for bounded artefact evidence when available. Preserve the file digest, relevant evidence IDs, offset basis, scope and unknowns. Search inside the relevant unpacked components. An absent string, emulated stub or similar part number is insufficient to decide that a service exists or is missing.
3. Make a short table per required service with the provider, consumer, required interface, current owner, evidence and next check. Include companion processors and the physical input or output. Classify each claim as observed in a file, inferred, simulated, observed on a real peer or witnessed on this hardware.
4. When building and an on-target dependency is missing, keep the adapter explicit and deliver the useful runnable part with synthetic data. Preserve the unknown in the report. Do not silently replace the requested product with a mock.

## First hour with a vendor update

- Check the guide's applicability table against the complete model suffix and hardware ID. Example screenshots can be from another unit. Version numbers can match across regions. Verify member checksums with a local reader without invoking utilities bundled with the update.
- For a raw file, REA's `inspect_firmware_architecture_candidates` takes an explicit path. Record file length, scanned span and which header or section supports each CPU candidate. A multi-processor package can contain code for several machines. Use a matching parser before selecting an emulator.
- Corroborate specific offsets with `inspect_file_strings` using path, byte offset, length and encodings. A useful window includes neighbouring labels. An abbreviation inside a longer unrelated word is a common false lead. Cite the original parent evidence ID when paging results, and preserve a small local table of file hash, offset, operation and observation for later sessions.
- Group source labels, page events, action IDs, dispatch and renderer evidence separately. An enumeration alone is insufficient to claim a registered action. Decode image candidates to verify their dimensions, then confirm the visible panel and touch coordinates independently.

Use the installed specialists when relevant. `firmware-roundtrip` checks package changes, `embedded-ui` handles input and layout, `firmware-emulation` validates a replay and `hardware-feedback-loop` designs a bounded field check. `allwinner-melis` and `android-auto-retrofit` apply only to their respective target or feature. Each step can also use the project's equivalent workflow.

## Make ownership testable

Separate the feature's state machine from device adapters. Model inactive, acquiring, active, interrupted and returning as needed. Give every asynchronous operation a context tied to its source and session. An event from the previous connection cannot complete an operation on the next one, even with the same label or device ID.

| Force this transition | Observe independently |
| --- | --- |
| Start with each conflicting factory source | Which changes really took effect and whether the intended output reached the final consumer |
| Interrupt halfway through acquisition or fail the last allocation | Only completed acquisitions are undone, and the original feature can still start |
| Change source while a request or press is pending | A late callback or release cannot act on the replacement source |
| A priority screen takes over, then the feature exits | No delayed restoration overwrites the new owner's state |
| Normal exit and immediate second launch | No stale data, duplicate worker, retained handle or missing factory function |

Freeze the same stimulus across both packages. Give competing sources distinguishable signals. Vary the starting owner independently of the package. An upstream success such as a write or acknowledgement proves only that step. Observe the last available consumer and name what lies beyond the model.

### Example of a read-only telemetry panel

Use an existing authorised read-only feed or replay. Specify signal identity, units, validity, monotonic timestamp, expiry and connection generation. Show unavailable until a valid sample arrives. Expire old samples, discard late events and clear on disconnect. Verify that a genuine zero remains visible. Keep factory priority independent of telemetry availability. A generic USB or Bluetooth service alone supplies no evidence of an OBD data path.

## Finish with evidence

If asked to build, provide the actual local output, reproducible command, package identity and the before/after result. Test the artefact that will be handed off. Separate hardware-only claims, untested recovery and compatibility gaps. Include the smallest next check that would change the decision. Keep deployment and contact with third parties within the requested scope.
