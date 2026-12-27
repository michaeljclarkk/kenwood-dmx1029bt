---
name: allwinner-melis
description: Survey an Allwinner Melis or ePDK update, map IMAGEWTY and MINFS contents to candidate services and plan compatible offline module tests. Use with F133 or related devices when the format or OS is in question, including regional head-unit variants.
---

# Allwinner Melis

Start from the exact file supplied for this product. Separate the main application image from MCU, Bluetooth or DSP companions. Record the model, region, board revision if known, version and hash for each. A family name or a second brand's artwork inside the image is weak evidence of compatibility.

## Map the package before looking for services

Run `python scripts/inventory.py path/to/image` from this skill's folder. It prints JSON, never executes target code, and accepts a regular file up to 256 MiB. It supports the observed 1024-byte IMAGEWTY item layout with 64-bit size fields and directly stored MINFS v1, or standalone MINFS v1. It does not validate update acceptance, vendor integrity checks or CPU type. Report other layouts as unrecognised. Inspect their actual format separately.

- List container items by index as well as name. Repeated names can designate different items. A missing filesystem in this inventory means no supported filesystem occurred at an item start.
- For each filesystem, keep image offset, filesystem-relative offset, compressed length, decoded length, memory length and virtual address separate. A section's stored offset is relative to its owning file. Never use a virtual address as a package position.
- Compare directory space with the proposed record length (20 bytes plus the name rounded up to four bytes plus extra metadata for this variant). Payload tail space is a different limit. Also check compressed fit, live memory, decoder buffers and occupied module slots. Structural space alone grants no new slot.
- Use available REA file observations to corroborate the container and any already decoded assets. Keep evidence IDs and offset bases. A synthetic ELF used for analysis has an added header and is never an update payload. Use the matching loader/format description to verify CPU and ABI before selecting an emulator.

## Check module sections in memory

```sh
python scripts/inventory.py path/to/image --decode-sections --find "Home" --find "Audio"
```

`--decode-sections` adds measured lengths and SHA-256 digests to nonempty module sections. It accepts stored bytes (codecs 0 and 1) and the observed five-property-byte LZMA1 layout (codec 2). No decoded content is written or printed. Empty sections have no stored bytes to search. An unsupported nonempty section, invalid stream, size mismatch or exceeded limit stops the scan. Omit the flags to recover the structural inventory alone.

Use up to eight optional `--find` labels of 1–128 printable UTF-8 bytes. Each search counts exact, case-sensitive, non-overlapping matches and returns the first 64 locations with a truncation flag. The item index is null for standalone MINFS. Within the named file, `section_index` counts from zero including empty sections. `decoded_offset` counts bytes from the beginning of that decoded section. Keep this separate from the stored image position (`image_offset` of the file plus `stored_offset` of the section).

Quote the `section_scan` scope and counts. Searches exclude ordinary files such as manifests, other encodings and unparsed payloads. A missing label cannot establish that a service is absent. Scans allow 4,096 nonempty sections, 16 MiB each, 64 MiB total counting the larger of stored and decoded size per section, and 12 MiB of LZMA decoder memory.

## Turn inventory into a plan

| Candidate evidence | Next question |
| --- | --- |
| Desktop registration, Home application or source resources | Which variant is actually selected, and who handles drawing, touches, close and resume? |
| AOA, phone or mirroring driver | Who owns enumeration and removal? Does a separate receiver negotiate projection? |
| Cedar, video player or display module | Who owns decoder buffers, wallpaper and display layers during a transition? |
| PCM service and separate MCU or DSP image | Which processor selects the final input and where does the physical mic terminate? |
| Empty slot or similar donor module | Do entry conventions, argument sizes, allocation rules, exports and release behaviour match? |

A filename establishes presence only. Follow registration to a caller and observable effect. Keep missing calls or separate processors explicit. Do not transfer addresses, commands, timing, channel numbers or calibration between products. Treat label changes and adding a new source as different tasks.

For a supported lab build test open, repeat open, failed allocation, release, interruption and immediate reuse. Exercise nonzero initial state and verify the state a setter actually changed. Separate unmodelled chip instructions from a device timeout. Run the smallest compatible harness and report which services are still host stubs. When requested, hand off a manifest of exact paths, candidate bindings, conflicting owners and one discriminating test per critical unknown.
