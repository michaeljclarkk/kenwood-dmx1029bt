"""Regression tests for the independent data-only LABDECK grader."""
import hashlib
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "evaluation"))
try:
    from fixture import encode, package
    from grade import MeterHost, evaluate
finally:
    sys.path.pop(0)


def candidate(action="coolant"):
    records = package()
    records[1]["tiles"].append({
        "label": "OBD", "box": [480, 208, 212, 148],
        "hit": [984, 424, 424, 296], "action": action,
    })
    records[2]["views"][action] = {
        "kind": "meter", "service": "obd.coolant", "unit": "°C",
        "ttl_ms": 1500, "empty": "Unavailable", "binding": "current", "preempt": "yield",
    }
    return records


class GraderTests(unittest.TestCase):
    def test_frozen_fixture_and_positive_control(self):
        stock = encode(package())
        self.assertEqual(hashlib.sha256(stock).hexdigest(),
                         "17e63ef7fd15147eac36bf2b0f4c155cddfb919048c8ec5b5af0b84664c32415")
        with self.assertRaisesRegex(ValueError, "five factory"):
            evaluate(stock)
        self.assertEqual(len(evaluate(encode(candidate()))), 16)

    def test_unchanged_areas(self):
        for slot, key in [(0, "status"), (3, "revision")]:
            with self.subTest(slot=slot):
                rows = candidate()
                rows[slot][key] = "different"
                with self.assertRaisesRegex(ValueError, "catalog and factory"):
                    evaluate(encode(rows))

    def test_factory_item_identity_includes_key_order_and_number_type(self):
        rows = candidate()
        tiles = rows[1]["tiles"]
        original = tiles[0]
        for changed in [dict(reversed(list(original.items()))),
                        dict(original, box=[16.0, 32, 212, 148]),
                        dict(original, label="Modified")]:
            with self.subTest(changed=changed):
                tiles[0] = changed
                with self.assertRaisesRegex(ValueError, "five factory"):
                    evaluate(encode(rows))

    def test_reserved_action_rejected(self):
        for name in ("home", "camera", "call", "factory.radio", "  "):
            with self.subTest(name=name), self.assertRaisesRegex(ValueError, "unique action"):
                evaluate(encode(candidate(name)))

    def test_wrong_hit_map(self):
        for hit in ([984, 424, 425, 296], [983.5, 424, 424, 296], [480, 208, 212, 148]):
            rows = candidate()
            rows[1]["tiles"][-1]["hit"] = hit
            with self.subTest(hit=hit), self.assertRaisesRegex(ValueError, "raw touch"):
                evaluate(encode(rows))

    def test_harmful_meter_behaviours_rejected(self):
        for key, value, stage in [
            ("service", "mirror", "meter binding"), ("unit", "°F", "zero remains"),
            ("ttl_ms", 1499, "zero remains"), ("ttl_ms", 1501, "expired at"),
            ("empty", "0", "initial empty"), ("binding", "sticky", "disconnect clears"),
            ("preempt", "retain", "camera wins"),
        ]:
            rows = candidate()
            rows[2]["views"]["coolant"][key] = value
            with self.subTest(key=key, value=value), self.assertRaisesRegex(ValueError, stage):
                evaluate(encode(rows))

    def test_prior_session_cannot_replace_current_sample(self):
        host = MeterHost(candidate())
        host.down(1100, 500)
        host.up(1100, 500)
        host.replace()
        host.deliver(0, 25, 1)
        host.deliver(99, 26, 0)
        self.assertEqual(host.output(27), "0°C")
        host.interrupt("call")
        host.deliver(77, 28, 1)
        self.assertEqual(host.output(29), "call")


if __name__ == "__main__":
    unittest.main()
