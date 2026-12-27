---
name: firmware-roundtrip
description: Unpack an embedded update, reproduce it without edits, or verify a scoped offline repack. Use for a firmware build pipeline, investigation of unexpected image differences, storage budgets, independent readback or a rollback rehearsal.
---

# Firmware round trip

Match the check to the requested deliverable. For extraction alone, stop with the inventory. For a changed image, make it possible for another engineer to answer exactly which bytes and which user-visible asset changed.

## Recover the package structure

1. Keep an untouched input. Record the source, model suffix, region, revision and SHA-256 for the archive and each companion image. A shared filename or version string can identify several different builds. Mark an unavailable board revision as unknown.
2. Use a format-aware reader. Where available, carry forward matching REA evidence for package identity and member boundaries. Record each path, its parent, relative offset, absolute offset in the **specific file being checked**, stored length, allocated extent, decoded length, encoding and digests. Across compression boundaries start a new coordinate system in the decoded file. Never add decoded offsets to the compressed stream's file offset.
3. Validate bounds, alignment, duplicate names and overlapping extents before extraction. Resolve legitimate aliases explicitly. Reject escaping paths and links. Preserve opaque records, padding and ordering. Keep generated analysis wrappers outside the rebuild inputs.

For a raw update with possible legacy U-Boot images, try `python scripts/legacy_images.py input.bin` (up to 256 MiB). It checks the standard 64-byte big-endian header and body CRCs, lists unconfirmed candidates, and re-encodes verified headers in memory while retaining payloads and unknown gaps. A zero exit indicates at least one verified span and an exact header round trip. Check the opaque byte count before interpreting coverage. A matching header does not identify the CPU of every component. A nonstandard candidate can be valid under a different format. Treat embedded scripts as data.

## Establish what the builder preserves

- Run the real extract and rebuild path without edits into a separate file. Compare it byte for byte. If identity fails, isolate the first difference at each nested layer. Test retaining the original compressed stream separately from decoding and re-encoding it. Identical pixels can produce different compressed lengths. Preserve unchanged stored bytes where possible and report logical equivalence separately from a failed exact rebuild. A copy of stock alone says nothing about the builder.
- Before making the requested change, write down the narrow affected members and metadata. Calculate separate budgets for compressed payload, directory record including padded name, alignment, decoded buffer and runtime allocation where known. Spare payload bytes cannot pay for an exhausted directory. Unknown space stays unknown.
- Use documented build and signing routes when required. If a necessary producer or authorization is missing, deliver the verified work up to that boundary, such as a decoded preview and a reproducible offline fixture. Keep credentials outside reports and fixtures.

## Check the bytes and their meaning

Run [check_roundtrip.py](scripts/check_roundtrip.py) with Python 3 from the skill directory or use its absolute path. This read-only helper compares fixed-length files. It emits JSON and returns zero on success.

```sh
python scripts/check_roundtrip.py stock.bin rebuilt.bin
python scripts/check_roundtrip.py stock.bin candidate.bin --plan plan.json
```

For a minimal example, use the exact ASCII bytes `HEADold!TAIL` in stock and the no-op rebuild, and `HEADnew!TAIL` in the candidate. Save the following as UTF-8 `plan.json`.

```json
{
  "stock_sha256": "ad9841fd38c5155b2a187e605bf5b4482f6858ad87c71058b6176c857781dd36",
  "regions": [
    {"name": "label", "offset": 4, "length": 4, "sha256": "bdd1e524e5c90bee91a4f1ac4a087ca0012e36235ab24b5136d2a6388e7ad58b"}
  ],
  "budgets": [
    {"name": "label slot", "need": 4, "free": 4}
  ]
}
```

Declare nonoverlapping, zero-based byte ranges. Hash the **intended replacement** over each whole range including planned padding, independently of the candidate. Declare each changed length or other metadata field separately. The optional budgets compare supplied integers in matching units. The helper cannot infer real space, parsing correctness or updater acceptance. A planned edit must change at least one byte.

Reopen the final package through a separate reader or decoder. Compare the full member inventory to stock, including unchanged siblings and companion images. For relocated entries, compare logical content by identity and separately check new extents. For a resized container, use a format-aware structural comparison and run the byte checker only on equal-size layers. Verify the decoded result against the intended content, dimensions or behaviour. Test at least one plausible false success, such as a valid archive with an unrelated member changed.

## Record recovery scope

Retain the exact baseline and candidate hashes, change list, capacities, readback result and remaining unknowns. When possible, apply the inverse edit offline and verify the result against the untouched baseline. Identify whether evidence covers file restoration, a simulated updater, or actual recovery on the exact unit. With firmware alone, physical acceptance and recovery remain unverified.
