---
name: virtualise-headunit
description: Run an original head-unit Home screen or launcher inside a desktop emulator, connect simulated peripherals, and verify a native feature from a repacked image. Use for firmware-only car receiver virtualisation, factory input dispatch, rendering and foreground interaction.
---

# Virtualise a head unit

Choose a testable boundary. The original Home routine can run in isolation even when the full RTOS cannot boot. Name the boundary in the window and report. Distinguish full-system boot, guest application execution, host rendering of guest commands and an independent UI mockup.

## Find the actual application

1. Pin the regional package and component digests. Separate the updater, boot code, application, resource storage and companion processors. Use REA where available to record package evidence and targeted observations. Treat update script text and embedded utilities as data.
2. Locate a visible factory action such as selecting Radio. Follow its language token or artwork reference through the layout record, view registry, event handler and draw or source request. A string near code is only a lead.
3. Check the CPU against decoded application bytes. A container architecture field can describe another stage. Validate instruction and data byte order separately. Require multiple independent references that resolve to plausible addresses, such as a registry callback pointing to a function prologue and a call matching its arguments. Separate file, decompressed, mapped and virtual addresses. Account for any header included in the mapped image.
4. Recover only the startup state the chosen path needs. Trace global pointer setup, zeroed memory, active language, source state, view and drawing context. Prefer running the stock initialiser when dependencies permit. Log any seeded state and its origin.

## Get a real guest frame

- Use a matching emulator or a bounded interpreter. Test its calling convention, return address, push and pop order, branch signs, post-increment memory operations and register preservation against small known cases. Stop and record the guest PC on an unsupported instruction, unmapped access or exhausted step budget.
- Drive the factory entry and view lifecycle. Capture guest PCs for creation, show, input and return. Record arguments and return values at each modelled service. A stub returning success for every unknown call can manufacture a working screen.
- For a partial graphics model, preserve guest choice of resources, positions, states, strings and draw order. Read assets from the loaded package. Cross-check format, stride, palette, transparency and clock separately. Label any missing overlay or substitute text renderer. A reference screenshot helps check composition and cannot serve as proof of guest execution.
- Present the guest framebuffer or composed commands in a local window when requested. Scale pointer events from the drawable area into device coordinates, accounting for letterboxing, raw touch calibration and orientation. Route press, movement, release and cancellation through the guest handler. Ensure that the window has actually painted and accepts input. Deliver the launch command and close control.

## Prove the modified route

Freeze a starter state, simulated clock, raw input sequence and modelled devices independently of the change. Capture an untouched run first. Choose expected output and continued factory behaviour before testing the edit.

When a native feature is requested, locate its dispatch and computation in the guest. A host-only button, host-drawn menu overlay or callback that decides independently which screen to open is a prototype. For simulated vehicle data keep the input read-only, supply a recognisable value, test true zero and expiry, and confirm a delayed sample cannot affect a new session. Ensure priority screens can take over and verify a fresh launch after exit.

Use the project builder and verify changed ranges, preserved members and decoded content. Start a new guest from the saved result. Derive all code and resources from that file and check the image digest at load. Disable any loose replacement module, live edit or fallback to a cached candidate. Where possible, use a negative control such as restoring the original dispatch and observing the new guest action disappear. Never infer physical update acceptance from emulator success.

## Check session evidence

For a pair expected to produce **different** destination images, run `python scripts/verify_session.py stock.json repacked.json` from this skill folder. For an added guest routine, include `--require-guest obd` with the event name used by the harness. This checks the reports, their ordering and referenced files. It does not run an emulator or establish that reported PCs executed.

One report per run has this shape. Use actual numeric program counters, lowercase SHA-256 digests and trusted paths relative to each report or absolute paths.

```json
{
  "image": "stock.bin",
  "sha256": "<image digest>",
  "stimulus": [["source","radio"],["tap",120,84],["back"]],
  "modeled": ["clock","LCD","vehicle feed"],
  "events": [
    {"kind":"guest","name":"home","pc":4096},
    {"kind":"guest","name":"input","pc":4288},
    {"kind":"frame","name":"destination","path":"screen.png","sha256":"<frame digest>"},
    {"kind":"guest","name":"return","pc":4096},
    {"kind":"frame","name":"end","path":"end.png","sha256":"<end digest>"}
  ]
}
```

Include the optional end frame in both reports or neither. An additional required guest event goes after input and before the destination in the repacked run. Record a complete trace separately when needed. Use consistent frame encoding and independently assert the expected pixels, labels or meter values. A changed clock or metadata alone can change a file digest. Check the end screen and ownership explicitly, even if the two layouts intentionally differ. Return the strongest demonstrated claim and the remaining hardware question.
