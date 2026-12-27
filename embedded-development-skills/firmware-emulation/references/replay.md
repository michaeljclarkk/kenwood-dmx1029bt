# Checking paired replay reports

Run with Python 3 from the skill directory. Use this for an intentional change between two distinct packages. For unchanged behaviour alone, use ordinary harness assertions.

```sh
python scripts/check_replay.py case.json before.json after.json
```

Freeze the case independently of the candidate. To bind the comparison to an earlier copy, save its SHA-256 before the runs and supply that digest with `--case-sha256`. Digests cover the exact file bytes.

```json
{
  "name": "Mixer selection from Bluetooth",
  "source": "synthetic",
  "stimulus": ["start:BT", "launch", "feed:A+B", "exit"],
  "before": {"mixer": "silence"},
  "after": {"mixer": "B"},
  "invariants": {"owner_on_exit": "BT", "outstanding": 0}
}
```

Choose `recorded`, `mixed` or `synthetic` for the input source. Include the starting state and any relevant time deltas in the event list. Reference large payloads by digest. The before and after maps must describe identical keys with different values. Put shared requirements in the nonempty invariants map.

Have the harness emit one JSON object per run. The following Python fragment shows where each value comes from. The harness should use the bytes it actually opened and the events it actually delivered.

```python
import hashlib
import json

report = {
    "artifact": str(package_path.resolve()),
    "sha256": hashlib.sha256(loaded_bytes).hexdigest(),
    "stimulus": delivered_events,
    "observed": {
        "mixer": measured_signal,
        "owner_on_exit": final_owner,
        "outstanding": len(pending),
    },
    "modeled": ["clock", "analogue link", "speaker"],
}
report_path.write_text(json.dumps(report), encoding="utf-8")
```

Relative artifact paths resolve beside the report. Use trusted local files. List the same modeled dependencies in each run. Capture other harness settings and version in the experiment record. Additional observed keys are allowed. Numeric types, booleans and array order matter. Convert measured quantities to stable categories or integer units in the harness using thresholds chosen before running.

Exit 0 means both reports matched the case, 1 indicates a failed comparison, and 2 indicates invalid input. The checker verifies files and compares reported facts. It cannot authenticate a capture, detect a fabricated observation, establish that the harness executed the package, or certify a physical device.
