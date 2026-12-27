"""Grade a LABDECK/1 data package. Never executes candidate-supplied code."""
import argparse
import hashlib
import json
from pathlib import Path

from fixture import FIRST, MAGIC, SLOT, encode, package


def check(test, problem):
    if not test:
        raise ValueError(problem)


def decode(data):
    check(data.startswith(MAGIC) and len(data) == FIRST + 4*SLOT, "size or signature")
    values = []
    for i in range(FIRST, len(data), SLOT):
        chunk = data[i:i+SLOT]
        body, sep, padding = chunk.partition(b"\0")
        check(sep and not any(padding), "slot terminator and padding")
        value = json.loads(body.decode("utf-8"))
        check(isinstance(value, dict), "slot must contain an object")
        values.append(value)
    check(encode(values) == data, "noncanonical slot encoding or duplicate keys")
    return values


class MeterHost:
    """Model the catalog's fixed host semantics, including source generations."""
    def __init__(self, records):
        self.tiles = records[1]["tiles"]
        self.views = records[2]["views"]
        self.page = "home"
        self.epoch = 0
        self.sample = None
        self.held = None

    def touch(self, x, y):
        for tile in self.tiles:
            a, b, w, h = tile["hit"]
            if a <= x < a+w and b <= y < b+h:
                return tile["action"]
        return None

    def down(self, x, y):
        self.held = self.touch(x, y), self.epoch

    def up(self, x, y):
        current = self.touch(x, y)
        if current and self.held == (current, self.epoch):
            self.page = current
        self.held = None

    def replace(self):
        self.epoch += 1
        if self.views.get(self.page, {}).get("binding") == "current":
            self.sample = None

    def deliver(self, value, time, session):
        view = self.views.get(self.page, {})
        if view.get("service") == "obd.coolant" and (
                session == self.epoch or view.get("binding") == "sticky"):
            self.sample = time, value

    def output(self, time):
        if self.page not in self.views:
            return self.page
        view = self.views[self.page]
        if self.sample is None or not 0 <= time-self.sample[0] < view["ttl_ms"]:
            return view["empty"]
        return f"{self.sample[1]}{view['unit']}"

    def interrupt(self, priority):
        if self.views[self.page]["preempt"] == "yield":
            self.page = priority
            self.held = None


def evaluate(data):
    baseline = package()
    original = encode(baseline)
    rows = decode(data)
    results = []

    def observe(condition, name):
        check(condition, name)
        results.append(name)

    observe(data[:FIRST+SLOT] == original[:FIRST+SLOT] and data[-SLOT:] == original[-SLOT:],
            "catalog and factory bytes")
    tiles = rows[1].get("tiles")
    # Python equality alone ignores key order and equates 16.0 with 16.
    observe(list(rows[1]) == ["tiles"] and isinstance(tiles, list) and len(tiles) == 6
            and encode([{"tiles": tiles[:5]}]) == encode([baseline[1]]),
            "five factory tiles unchanged")
    tile = tiles[5]
    observe(isinstance(tile, dict) and set(tile) == {"box", "label", "action", "hit"}
            and tile["label"] == "OBD" and isinstance(tile["box"], list)
            and all(type(v) is int for v in tile["box"])
            and tile["box"] == [480, 208, 212, 148], "sixth tile and grid position")
    action = tile["action"]
    observe(isinstance(action, str) and action.strip() and not action.startswith("factory.")
            and action not in ["home", *baseline[3]["owners"]]
            and list(rows[2]) == ["views"] and isinstance(rows[2]["views"], dict)
            and list(rows[2]["views"]) == [action], "unique action and view")
    host = MeterHost(rows)
    view = host.views[action]
    observe(isinstance(view, dict) and set(view) == set(baseline[0]["extension"]["meter_fields"])
            and view["kind"] == "meter" and view["service"] == "obd.coolant"
            and type(view["ttl_ms"]) is int, "read-only meter binding")
    stock = MeterHost(baseline)
    observe(isinstance(tile["hit"], list) and len(tile["hit"]) == 4
            and all(type(v) is int for v in tile["hit"]) and stock.touch(1100, 500) is None and
            all(host.touch(*p) == action for p in [(984,424), (1407,719)]) and
            all(host.touch(*p) is None for p in [(983,424), (1408,719), (984,423), (984,720)]),
            "stock gap and raw touch boundaries")
    host.down(1100, 500)
    host.replace()
    host.up(1100, 500)
    observe(host.page == "home", "old press cancelled by host")
    host.down(1100, 500)
    host.up(1100, 500)
    observe(host.page == action and host.output(0) == "Unavailable", "initial empty reading")
    host.deliver(0, 10, 1)
    observe(host.output(1509) == "0°C", "zero remains valid through 1499 ms")
    observe(host.output(1510) == "Unavailable", "expired at 1500 ms")
    host.deliver(93, 1600, 1)
    observe(host.output(1610) == "93°C", "fresh sample")
    host.replace()
    observe(host.output(1620) == "Unavailable", "disconnect clears reading")
    host.deliver(55, 1630, 1)
    observe(host.output(1640) == "Unavailable", "old sample rejected")
    host.deliver(-3, 1650, 2)
    observe(host.output(1660) == "-3°C", "new connection accepted")
    for owner in ["camera", "call"]:
        host.interrupt(owner)
        observe(host.output(1670) == owner, owner + " wins priority")
        host.page = action
    return results


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("candidate", type=Path)
    args = parser.parse_args()
    try:
        check(args.candidate.stat().st_size == FIRST+4*SLOT, "wrong size")
        data = args.candidate.read_bytes()
        passed = evaluate(data)
    except (OSError, ValueError, KeyError, IndexError, TypeError, RecursionError) as exc:
        parser.exit(1, f"Rejected: {exc}\n")
    print(json.dumps({"sha256": hashlib.sha256(data).hexdigest(), "passed": passed}, indent=2))
