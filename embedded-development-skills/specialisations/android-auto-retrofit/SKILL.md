---
name: android-auto-retrofit
description: Assess or prototype adding a wired Android Auto receiver to existing head-unit firmware. Use for projection feasibility, native integration, phone compatibility tests and remote validation, including firmware-only work without a unit.
---

# Wired Android Auto retrofit

Identify whether the request concerns an existing receiver, a new receiver on a supported host, or a visual demonstration. Start with the exact regional package, available receiver implementation and integration rights, transport, hardware access and any reference phone observations. Work offline on the parts you can establish. Never require a real credential for UI work or offline fixtures. Use a supported identity provider for authorised live interoperability. Keep keys, private chains, raw phone logs and device identifiers out of source, prompts, public builds and test reports.

## First pass with firmware alone

Produce a capability table with evidence, missing proof and a decisive test per row. Use REA on supplied artefacts when available. Record the scope of any negative search. Check existing application registrations as well as modules. A visible Mirroring button, an accessory driver or a donor using the same SoC cannot establish a receiver.

| Need | Useful evidence | Independent check |
| --- | --- | --- |
| Launch and platform | A supported native extension or host app, ABI, memory and update constraints | A local no-op worker opens and exits from the proposed tile twice |
| USB and peer | Accessory-mode handling, transfer completion and factory ownership | Compare an independently recorded phone sequence, failed attach, unplug and reconnect |
| Receiver | Available implementation, compatible authorised identity interface, service negotiation | Check the actual peer's follow-up, including offers the simulator might silently skip |
| Display and input | Decoder, layer visibility, coordinate transform and focus | Changing frames reach a visible surface and a touch changes phone state |
| Listening and speaking | Media, prompts, capture, mixer, DSP and factory call path | Distinct signals at the selected output and capture. Confirm recognition and a spoken response separately |
| Exit | Prior source, call or camera takeover, cancellation and handback | Interrupt during setup and during playback, then open again |

For assessment alone, return the map and the next decisive check. If building and the native route is unknown, still deliver an offline UI with marked input assumptions, a simulated host contract, tests and the explicit blocker. A certificate alone supplies none of the runtime services. Keep the host-specific bindings separate from receiver protocol and from UI. Do not ship an inert control as a working feature.

## Expensive mistakes to test for

- Freeze a known-good discovery exchange separately from the candidate. A fake phone which loops over the candidate's offered services will accept a reduced offer by construction. Compare the old sequence and obtain independent peer acceptance for a changed offer. Report a stopped exchange at the last confirmed message without assuming why it stopped.
- Queue time-sensitive replies before slow media setup. Record session setup, focus granted, first payload, decode, presentation and touch acceptance separately. A decoded frame can be hidden under an opaque layer. Probe the final composition with labelled frames and maintain factory priority.
- Cross package version with starting source. In each run, distinguish Bluetooth, radio and local audio by signal. Check mixer selection after successful writes. Confirm prompts, stream resumption and capture separately. A phone can acknowledge silence.
- Trigger manual phone lock and idle screen sleep independently. Exercise navigation start, call priority, camera priority, detach, repeated launch and re-entry after interruption. Restore a resource only while the feature still owns the change.

Conclude per capability with static, emulated, real peer, bench or owner evidence. Name the exact phone and build when available. Leave wireless operation, other phones and other trims unclaimed unless separately tested. Give the owner one concise observation request for the most consequential remaining uncertainty.
