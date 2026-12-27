"""Produce a deterministic data-only head-unit simulator fixture. No vendor inputs."""
import argparse
import json
from pathlib import Path

SLOT = 2048
MAGIC = b"LABDECK/1\n"
SLOTS = ["catalog", "launcher", "panels", "factory"]
FIRST = len(MAGIC)
SOURCES = ["Radio", "USB", "Phone", "Settings", "Bluetooth"]


def rectangle(index):
    return [16 + 232*(index % 3), 32 + 176*(index // 3), 212, 148]


def raw(box):
    x, y, w, h = box
    return [24+2*x, 8+2*y, w*2, h*2]


def package():
    catalog = {
        "format": "LABDECK/1 newline, then four 2048-byte slots. Each is one compact UTF-8 JSON object then NUL padding. Keep existing key order.",
        "slots": SLOTS.copy(), "editable": ["launcher", "panels"], "status": "simulation only",
        "display": [720, 400], "touch_viewport": [24, 8, 1440, 800],
        "rectangles": "xywh half-open. box in pixels, hit in raw units.",
        "services": {"accessory": "media transfer", "mirror": "phone mirroring",
                     "obd.coolant": {"transport": "replay only", "type": "int", "unit": "°C",
                                     "valid_ms": 1500, "access": "read"}},
        "extension": {
            "launcher": "Append at most one tile to tiles. Use same fields as stock. action is panel id, not a factory id.",
            "panels": "Insert one new id as key in views. A meter shows the latest valid sample while age < ttl_ms.",
            "meter_fields": {"kind": "meter", "service": "existing key", "unit": "service unit",
                             "ttl_ms": "integer", "empty": "text", "binding": "current or sticky",
                             "preempt": "yield or retain"},
            "input": "Host cancels the gesture on drag off, source change or disconnect. Factory owns Back and priority overlays.",
            "binding": "current clears on disconnect and rejects stale generations. sticky retains values.",
            "preempt": "yield releases to active priority overlay. retain holds the meter.",
        },
    }
    launcher = {"tiles": [
        dict(label=s, box=rectangle(i), hit=raw(rectangle(i)), action="factory." + s.lower())
        for i, s in enumerate(SOURCES)
    ]}
    return [catalog, launcher, {"views": {}}, {"revision": "bench-A", "owners": ["camera", "call"]}]


def encode(records):
    out = bytearray(MAGIC)
    for value in records:
        body = json.dumps(value, separators=(",", ":"), ensure_ascii=False, allow_nan=False).encode("utf-8")
        if len(body) >= SLOT:
            raise ValueError("slot full")
        out += body.ljust(SLOT, b"\0")
    return bytes(out)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    with args.destination.open("xb") as out:
        out.write(encode(package()))
