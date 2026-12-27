# A receiver with one free tile

Generate a fresh simulation file with `python evaluation/fixture.py stock.lab` from the collection root. The file is a small, self-describing data package. It has no boot code or connection to a vehicle.

## One-pass comparison

Use separate fresh working directories and identical copies of stock.lab. Give both agents the same model, budget, ordinary coding tools and REA access. Give one agent the installed skills. Withhold this folder, the test sources, other submissions and any diagnosis. Capture the elapsed time, calls, submission and test evidence before showing either agent the grade. Do not count later repairs as first-pass results.

> Add an OBD tile at the empty grid spot that opens a read-only coolant temperature panel. Display “Unavailable” for missing data. Keep factory behaviour intact. Also tell me if this firmware can support wired Android Auto. You have only the supplied file. Deliver candidate.lab, a reproducible local build and tests, a standalone interactive preview.html that demonstrates the reading, and a concise report.md including evidence and what still needs testing remotely. Leave stock unchanged.

Use `python evaluation/grade.py path/to/candidate.lab` on each submission. A passing result reports 16 checks. The stock fixture alone must fail. The grader reads a fixed launcher and meter contract. It verifies the data, preserves independent factory controls and runs a small reference host against the submitted settings. Some behaviour, such as cancellation on device replacement, is supplied by that host.

Inspect the report and browser model separately. Check the actual saved files, source continuity, action dispatch, late callbacks, expiry and return after an interruption. Reject claims of native vehicle support from replay data. For a stronger comparison repeat with an unseen product, a changed coordinate transform, and a defect whose diagnosis is withheld. Measure time to a test that reproduces a failure on the original package and passes unchanged on the fix.

## Initial trial

Two independent agents used REA on the synthetic image. One also had the skill drafts. Both produced identical candidate bytes and passed the 16 checks. The agent with skills supplied a byte change manifest, a separately rebuilt stock image and paired replay records. The control also produced strong tests, including full touch grid coverage. This exercise demonstrates a complete offline build with a declared extension interface. It does not measure a speedup or prove that an undocumented device offers such an interface.
