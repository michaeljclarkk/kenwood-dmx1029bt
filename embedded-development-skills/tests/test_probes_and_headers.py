"""All examples are synthetic, including the legacy image records."""
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
import zlib

ROOT = Path(__file__).resolve().parents[1]


def load(skill, script):
    spec = importlib.util.spec_from_file_location(script, ROOT/skill/"scripts"/(script+".py"))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


probe = load("hardware-feedback-loop", "choose_probe")
legacy = load("firmware-roundtrip", "legacy_images")


class Probes(unittest.TestCase):
    def test_worst_case(self):
        ranked = probe.rank({"causes": ["host", "phone", "screen"], "checks": {
            "poor": ["on"]*3, "unknown": [None, "up", "down"],
            "best": ["idle", "setup", "ready"], "none": [None]*3}})
        self.assertEqual([item["worst_remaining"] for item in ranked], [1, 2, 3, 3])
        self.assertEqual(ranked[1]["predictions"]["up"], ["host", "phone"])
        self.assertEqual(ranked[1]["predictions"]["down"], ["host", "screen"])

    def test_shape(self):
        for answers in ([], ["short"], [True, False], [None, ""], "ok"):
            with self.assertRaises(ValueError):
                probe.rank({"causes": ["A", "B"], "checks": {"trial": answers}})

    def test_documented_example(self):
        doc = (ROOT/"hardware-feedback-loop"/"SKILL.md").read_text(encoding="utf8")
        with tempfile.TemporaryDirectory() as d:
            example = Path(d) / "table.json"
            example.write_text(doc.split("```json\n")[1].split("```")[0], encoding="utf8")
            data = subprocess.check_output([sys.executable, "-B", probe.__file__, example])
        self.assertEqual(json.loads(data)[0]["check"], "last visible stage")


def sample(body=b"DEMO", name=b"bench"):
    fields = [0x27051956,0,0,len(body),0,0,zlib.crc32(body),0,2,1,0,name]
    fields[1] = zlib.crc32(legacy.HEADER.pack(*fields))
    return legacy.HEADER.pack(*fields) + body


class Legacy(unittest.TestCase):
    def test_preserves_gaps(self):
        data = b"gap"+sample()+b"x"+sample(b"X", b"abc\0trash")+b"end"
        result = legacy.survey(data)
        self.assertEqual(result["opaque_bytes"], 7)
        self.assertEqual(result["verified_span_bytes"], 133)
        self.assertTrue(result["header_roundtrip_equal"])
        self.assertEqual(result["candidates"][1]["name"], "abc")

    def test_unrecognized_or_damaged(self):
        for blob in [b"other", legacy.MAGIC, sample()[:-1], sample()[:-1]+b"Q",
                     sample()[:6]+b"\x00"*6+sample()[12:]]:
            result = legacy.survey(blob)
            self.assertFalse(result["header_roundtrip_equal"])
            self.assertEqual(result["opaque_bytes"], len(blob))

    def test_no_double_counting(self):
        nested = sample(sample())
        result = legacy.survey(nested)
        self.assertEqual(result["opaque_bytes"], 0)
        self.assertEqual(result["verified_span_bytes"], len(nested))
        self.assertIn("nested", result["candidates"][1]["status"])


if __name__ == "__main__":
    unittest.main()
