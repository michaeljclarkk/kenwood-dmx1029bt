"""Compile a logical layout and raw touch map into a standalone mockup or replay."""

import argparse
import json
from pathlib import Path
import sys


def integers(value, count):
    return (isinstance(value, list) and len(value) == count
            and all(type(x) is int and abs(x) < 2**31 for x in value))


def inside(rect, x, y):
    a, b, w, h = rect
    return a <= x < a + w and b <= y < b + h


def overlaps(a, b):
    return all(a[i] < b[i] + b[i+2] and b[i] < a[i] + a[i+2] for i in (0, 1))


def validate_rect(rect, bounds, name):
    if not integers(rect, 4) or min(rect[2:]) <= 0 or not (
        inside(bounds, *rect[:2]) and inside(bounds, rect[0]+rect[2]-1, rect[1]+rect[3]-1)
    ):
        raise ValueError(f"{name} invalid or outside {bounds}")


def layout(spec):
    if not isinstance(spec, dict) or set(spec) - {"size", "raw_viewport", "tiles"}:
        raise ValueError("expected size, optional raw_viewport and tiles")
    size = spec.get("size")
    if not integers(size, 2) or min(size) <= 0:
        raise ValueError("invalid screen size")
    raw = spec.get("raw_viewport", [0, 0, *size])
    if not integers(raw, 4) or min(raw[2:]) <= 0:
        raise ValueError("invalid raw_viewport")
    if not isinstance(spec.get("tiles"), list) or not spec["tiles"]:
        raise ValueError("expected a non-empty tiles array")
    tiles = []
    for item in spec["tiles"]:
        if not isinstance(item, dict) or set(item) - {"id", "label", "box", "hit", "requires_device"}:
            raise ValueError("invalid tile fields")
        if not all(isinstance(item.get(k), str) and item[k].strip() for k in ("id", "label")):
            raise ValueError("each tile needs an id and label")
        if type(item.get("requires_device", False)) is not bool:
            raise ValueError("requires_device must be boolean")
        name = item["id"]
        box = item.get("box")
        validate_rect(box, [0, 0, *size], name + " box")
        # Round edges up. An integer sample at a shared edge belongs to the next tile.
        def edge(i, pixel):
            return raw[i] + (pixel * raw[i+2] + size[i] - 1) // size[i]
        start = [edge(i, box[i]) for i in (0, 1)]
        end = [edge(i, box[i]+box[i+2]) for i in (0, 1)]
        hit = item.get("hit", [*start, end[0]-start[0], end[1]-start[1]])
        validate_rect(hit, raw, name + " hit")
        for prev in tiles:
            if name == prev["id"]:
                raise ValueError(f"duplicate id {name}")
            if overlaps(hit, prev["hit"]):
                raise ValueError(f"ambiguous raw hit regions for {name} and {prev['id']}")
        tiles.append(dict(item, hit=hit))
    return dict(size=size, raw_viewport=raw, tiles=tiles)


def replay(panel, events):
    if not isinstance(events, list):
        raise ValueError("trace must be an array")
    device = held = None
    busy = False
    actions = []
    checks = 0
    for index, event in enumerate(events, 1):
        if not isinstance(event, list) or not event:
            raise ValueError(f"invalid event {index}")
        op, *args = event
        if op == "attach" and len(args) == 1 and isinstance(args[0], str) and args[0]:
            device, held, busy = args[0], None, False
        elif op in ("detach", "return", "cancel") and not args:
            held = None
            if op == "detach":
                device = None
            if op != "cancel":
                busy = False
        elif op in ("down", "move", "up") and integers(args, 2):
            target = next((t for t in panel["tiles"] if not busy and
                           (device or not t.get("requires_device")) and inside(t["hit"], *args)), None)
            if op == "down":
                held = target
            elif op == "up":
                if held is not None and held is target:
                    actions.append(held["id"])
                    busy = held.get("requires_device", False)
                held = None
            elif held is not target:
                held = None
        elif op == "expect" and len(args) == 1 and isinstance(args[0], list):
            if actions != args[0]:
                raise ValueError(f"event {index} expected {args[0]}, observed {actions}")
            checks += 1
        else:
            raise ValueError(f"invalid event {index} {event!r}")
    if not checks or events[-1][0] != "expect":
        raise ValueError("end the trace with an expect event")
    return {"actions": actions, "checks": checks, "busy": busy}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("layout", type=Path)
    parser.add_argument("--html", type=Path, help="new preview file")
    parser.add_argument("--trace", type=Path, help="JSON input events with expect assertions")
    args = parser.parse_args()
    panel = layout(json.loads(args.layout.read_text(encoding="utf-8-sig")))
    report = {"evidence": "model only", "hits": {t["id"]: t["hit"] for t in panel["tiles"]}}
    if args.trace:
        report.update(replay(panel, json.loads(args.trace.read_text(encoding="utf-8-sig"))))
    if args.html:
        template = Path(__file__).with_name("panel.html.in").read_text(encoding="utf-8")
        payload = json.dumps(panel).replace("<", "\\u003c")
        with args.html.open("x", encoding="utf-8") as stream:
            stream.write(template.replace("__PANEL__", payload))
    print(json.dumps(report))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError) as exc:
        sys.exit(str(exc))
