# Embedded Development Skills

Eight agent skills for developing features on existing embedded products. Use REA for evidence from a supplied artefact, then use these skills to decide what can be built and how to check it. The skills also work with a project's own parsers and observations. They contain no vendor images, phone identities or flashing utilities.

## Install and try

Use Python 3.10 or newer. From this directory run `python install.py`. The installer places eight independent folders in `$CODEX_HOME/skills` or `~/.codex/skills`, retaining the specialisations as directly discoverable skills. It leaves existing, different skills alone and reports conflicts. Use `python install.py --dest path/to/sandbox` for a separate installation. The helpers use the Python standard library. Host tools for native emulation and REA are separate.

Use a fresh session for discovery. Start with one concrete request, such as the following.

> Use $embedded-feature-integration and $android-auto-retrofit with REA on this supplied receiver update. Assess a wired projection tile using only package evidence. Identify the exact variant, service ownership and unresolved native interfaces. Build a local UI model with established and proposed controls clearly distinguished. Give one owner observation that could change the assessment. Do not contact or update the device.

To test a factory launcher without hardware, try this request.

> Use $virtualise-headunit with REA to run the factory Home screen from this receiver update in a desktop window. Replay the same touch on stock and repacked images. Show which guest routines handled it, save both frames and identify every host substitute.

| Entry point | Use it when | Included helper |
| --- | --- | --- |
| [firmware-roundtrip](firmware-roundtrip/SKILL.md) | Reproducing a package, comparing an edit, checking separate budgets | Exact and planned byte verifier, legacy uImage survey |
| [firmware-emulation](firmware-emulation/SKILL.md) | Designing a partial emulator or replaying a regression | Frozen scenario and paired report checker |
| [virtualise-headunit](virtualise-headunit/SKILL.md) | Running a receiver's own launcher and comparing a repacked guest | Session evidence checker for guest events, images and frames |
| [embedded-feature-integration](embedded-feature-integration/SKILL.md) | Mapping services, adding a feature or handling an interruption | Ownership tests and a telemetry worked example |
| [embedded-ui](embedded-ui/SKILL.md) | Reconstructing or adapting a native launcher | Standalone HTML layout and raw touch replay |
| [hardware-feedback-loop](hardware-feedback-loop/SKILL.md) | Deciding what to ask a remote owner to observe | Rank checks against competing explanations |
| [android-auto-retrofit](specialisations/android-auto-retrofit/SKILL.md) | Scoping wired projection, phone acceptance and media paths | Capability table and independent peer tests |
| [allwinner-melis](specialisations/allwinner-melis/SKILL.md) | Surveying a recognised IMAGEWTY or MINFS variant | Read-only inventory, bounded section decoding and label search |

Each helper's paths in its SKILL.md are relative to that skill's directory. Keep product-specific evidence in the project using the skills. None of the helpers certifies deployment, provides a receiver implementation, signs updates or contacts hardware.

## Evaluate a new agent

Run `python -B -m unittest discover -s tests -v` for the tool tests. For a separate behavioural trial, use [the independent receiver exercise](evaluation/EXERCISE.md). Its synthetic input is small enough to reproduce without a vendor package. The grader reads the submitted data without executing agent-authored code.

Success means a requested action has an observed outcome, an exact artefact identity, intact factory behaviour and a clear boundary between tested and inferred behaviour. A model pass alone gives no evidence of physical recovery or compatibility with another model.
