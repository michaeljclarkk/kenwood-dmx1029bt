"""Synthetic trace checks, independent of a specific receiver and CPU."""
from hashlib import sha256
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


TOOL = Path(__file__).resolve().parents[1] / "virtualise-headunit/scripts/verify_session.py"


class SessionEvidence(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.before = self.fixture("stock")
        self.after = self.fixture("changed")
        self.after["events"].insert(2, {"kind": "guest", "name": "obd", "pc": 9216})

    def fixture(self, tag):
        def file(name, data, key="path"):
            (self.root / name).write_bytes(data)
            return {key: name, "sha256": sha256(data).hexdigest()}

        return {
            **file(tag + ".bin", tag.encode(), "image"),
            "stimulus": [["tap", 0, 20], ["back"]],
            "modeled": ["display", "clock"],
            "events": [
                {"kind": "guest", "name": "home", "pc": 4096},
                {"kind": "guest", "name": "input", "pc": 4224},
                {"kind": "frame", "name": "destination",
                 **file(tag + ".raw", tag.encode() + b" pixels")},
                {"kind": "guest", "name": "return", "pc": 4096},
                {"kind": "frame", "name": "end", **file(tag + "-end.raw", b"home pixels")},
            ],
        }

    def execute(self, accepted=False):
        paths = [self.root / f"{i}.json" for i in (1, 2)]
        for name, data in zip(paths, (self.before, self.after)):
            name.write_text(json.dumps(data), encoding="utf-8")
        result = subprocess.run([sys.executable, "-B", TOOL, *paths, "--require-guest", "obd"],
                                capture_output=True, text=True)
        self.assertEqual(result.returncode, 0 if accepted else 1, result.stderr)
        if accepted:
            self.assertEqual(json.loads(result.stdout)["repacked"]["guest_pcs"]["obd"], "0x2400")
        else:
            self.assertIn("Session evidence failed", result.stderr)

    def test_recorded_pair(self):
        self.after["modeled"].reverse()
        self.execute(True)
        self.before["events"].pop()
        self.after["events"].pop()
        self.execute(True)

    def test_no_custom_guest_execution(self):
        self.after["events"][2]["kind"] = "host"
        self.execute()

    def test_stale_frame_and_bad_image(self):
        (self.root / "changed.raw").write_bytes(b"other")
        self.execute()
        (self.root / "changed.raw").write_bytes(b"changed pixels")
        (self.root / "stock.bin").write_bytes(b"new")
        self.execute()

    def test_mismatched_stimulus_or_model(self):
        self.after["stimulus"][0][1] = False
        self.execute()
        self.after["stimulus"][0][1] = 0
        self.after["modeled"].append("touch")
        self.execute()

    def test_return_and_end(self):
        self.after["events"].pop()
        self.execute()
        self.before["events"].pop()
        self.after["events"].pop()
        self.execute()

    def test_reused_destination(self):
        self.after["events"][3] = self.before["events"][2]
        self.execute()


if __name__ == "__main__":
    unittest.main()
