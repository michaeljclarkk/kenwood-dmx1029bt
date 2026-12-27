"""End-to-end tests of the portable replay report checker."""

import hashlib
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


SCRIPT = Path(__file__).resolve().parents[1] / "firmware-emulation/scripts/check_replay.py"


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


class ReplayChecks(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)
        self.case = {
            "name": "panel after reconnect", "source": "mixed",
            "stimulus": ["press", "unplug", {"attach": 1}, "release"],
            "before": {"launches": 1}, "after": {"launches": 0},
            "invariants": {"stock_labels": True, "pending": 0},
        }
        self.before = self.report("old", 1)
        self.after = self.report("new", 0)

    def report(self, name, launches):
        package = self.base / (name + ".bin")
        package.write_bytes(name.encode())
        return {
            "artifact": package.name, "sha256": sha(package.read_bytes()),
            "stimulus": list(self.case["stimulus"]),
            "observed": {"launches": launches, "stock_labels": True, "pending": 0},
            "modeled": ["touch", "clock"],
        }

    def check(self, code, *flags):
        files = []
        for name in ("case", "before", "after"):
            path = self.base / (name + ".json")
            data = getattr(self, name)
            path.write_bytes(data if isinstance(data, bytes) else json.dumps(data).encode())
            files.append(path)
        result = subprocess.run([sys.executable, "-B", str(SCRIPT), *files, *flags],
                                text=True, capture_output=True, timeout=10)
        self.assertEqual(result.returncode, code, (result.stdout, result.stderr))
        output = json.loads(result.stdout)
        self.assertEqual(output["status"], ("matched", "mismatch", "invalid")[code])
        return output

    def test_pair_and_scope(self):
        self.after["modeled"].reverse()
        self.after["observed"]["extra"] = "diagnostic"
        result = self.check(0, "--case-sha256", sha(json.dumps(self.case).encode()))
        self.assertEqual(result["after"]["sha256"], sha(b"new"))
        self.assertEqual(result["scope"], "offline report comparison only")
        self.assertEqual(result["source"], "mixed")

    def test_candidate_following_peer(self):
        self.after["stimulus"].pop(1)
        self.assertIn("after stimulus differs from frozen case", self.check(1)["issues"])

    def test_wrong_baseline_and_cleanup(self):
        self.before["observed"]["launches"] = 0
        self.after["observed"]["pending"] = 1
        self.assertEqual(self.check(1)["issues"], ["before launches mismatch", "after pending mismatch"])

    def test_distinguish_missing_null_and_types(self):
        self.case["invariants"]["err"] = None
        self.after["observed"]["stock_labels"] = 1
        self.before["stimulus"][2] = {"attach": True}
        self.assertEqual(len(self.check(1)["issues"]), 4)

    def test_model_drift(self):
        self.after["modeled"].append("decoder")
        self.assertEqual(self.check(1)["issues"], ["modeled dependencies differ"])

    def test_modified_case(self):
        self.assertEqual(self.check(1, "--case-sha256", sha(b"earlier"))["issues"],
                         ["case digest mismatch"])

    def test_tampered_or_same_artifact(self):
        (self.base / "new.bin").write_bytes(b"old")
        self.assertEqual(self.check(1)["issues"], ["after package digest mismatch", "identical package bytes"])
        self.after["sha256"] = sha(b"old")
        self.assertEqual(self.check(1)["issues"], ["identical package bytes"])

    def test_missing_artifact(self):
        self.before["artifact"] = "absent.bin"
        self.check(2)

    def test_invalid_cases(self):
        for changes in ({"invariants": {}}, {"before": {"launches": 0}},
                        {"source": "guess"}, {"stimulus": []}, {"before": {"other": 1}},
                        {"invariants": {"launches": 1}}):
            with self.subTest(changes=changes):
                saved = self.case.copy()
                self.case.update(changes)
                self.check(2)
                self.case = saved

    def test_bad_json(self):
        self.after = b'{"example": 1, "example": 2}'
        self.assertIn("duplicate", self.check(2)["error"])
        self.after = self.report("new", float("nan"))
        self.check(2)


if __name__ == "__main__":
    unittest.main()
