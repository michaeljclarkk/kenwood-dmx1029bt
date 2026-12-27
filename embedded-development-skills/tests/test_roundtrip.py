"""Offline exercises for the firmware-roundtrip verifier, no vendor data needed."""

from hashlib import sha256
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest


SKILL = Path(__file__).resolve().parents[1] / "firmware-roundtrip"
SCRIPT = SKILL / "scripts" / "check_roundtrip.py"
SPEC = importlib.util.spec_from_file_location("check_roundtrip", SCRIPT)
checker = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(checker)


class RoundTrip(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder = Path(tmp.name)
        self.stock = self.folder / "stock.bin"
        self.output = self.folder / "rebuilt.bin"
        self.plan = self.folder / "plan.json"
        self.stock.write_bytes(b"HEADold!TAIL")
        self.output.write_bytes(b"HEADnew!TAIL")
        example = (SKILL / "SKILL.md").read_text(encoding="utf-8").split("```json")[1]
        self.spec = json.loads(example.split("```")[0])
        self.plan.write_text(json.dumps(self.spec), encoding="utf-8")

    def check(self):
        self.plan.write_text(json.dumps(self.spec), encoding="utf-8")
        return checker.verify(self.stock, self.output, self.plan)

    def cli(self, code, *extra):
        result = subprocess.run(
            [sys.executable, "-B", str(SCRIPT), self.stock.name, self.output.name, *extra],
            cwd=self.folder, text=True, capture_output=True, check=False)
        self.assertEqual(result.returncode, code, (result.stdout, result.stderr))
        report = json.loads(result.stdout)
        self.assertEqual(report["ok"], code == 0)
        return report

    def test_exact_rebuild(self):
        self.output.write_bytes(self.stock.read_bytes())
        report = self.cli(0)
        self.assertEqual(report["mode"], "identical")
        self.assertEqual(report["changed_bytes"], 0)
        self.assertEqual(report["stock_sha256"], report["rebuilt_sha256"])
        with self.assertRaisesRegex(ValueError, "separate"):
            checker.verify(self.stock, self.stock)

    def test_worked_example(self):
        self.assertIn("byte 4", self.cli(1)["error"])
        report = self.cli(0, "--plan", self.plan.name)
        self.assertEqual(report["changes_by_region"], {"label": 3})
        self.assertEqual(report["remaining_budgets"], {"label slot": 0})
        self.assertEqual(report["plan_sha256"], sha256(self.plan.read_bytes()).hexdigest())
        self.assertEqual(self.output.read_bytes(), b"HEADnew!TAIL")
        self.assertEqual(self.stock.read_bytes(), b"HEADold!TAIL")

    def test_wrong_content_and_collateral_changes(self):
        for bad in [b"HEADnew?TAIL", b"hEADnew!TAIL", b"HEADnew!TAIl", b"HEADnew!TAI"]:
            with self.subTest(image=bad), self.assertRaises(ValueError):
                self.output.write_bytes(bad)
                self.check()

    def test_wrong_baseline_inside_a_permitted_range(self):
        self.stock.write_bytes(b"HEADalt!TAIL")
        with self.assertRaisesRegex(ValueError, "wrong stock"):
            self.check()

    def test_directory_capacity_independent_of_data(self):
        self.spec["budgets"] = [{"name": "data", "free": 18092, "need": 0},
                                {"name": "directory", "free": 12, "need": 20}]
        with self.assertRaisesRegex(ValueError, "directory"):
            self.check()

    def test_invalid_plan(self):
        original = self.spec["regions"][0]
        for bad in [[], [original, original], [original, dict(original, name="overlap")],
                    [dict(original, offset=True)], [dict(original, offset=-1)],
                    [dict(original, length=0)], [dict(original, length=9)],
                    [dict(original, sha256="")], [dict(original, size=4)]]:
            with self.subTest(regions=bad), self.assertRaises(ValueError):
                self.spec["regions"] = bad
                self.check()
        for invalid in ["null", '{"regions":[],"regions":[]}', "{"]:
            with self.subTest(invalid=invalid), self.assertRaises(ValueError):
                self.plan.write_text(invalid, encoding="utf-8")
                checker.verify(self.stock, self.output, self.plan)

    def test_image_identity_rejected_as_edit(self):
        self.output.write_bytes(self.stock.read_bytes())
        self.spec["regions"][0]["sha256"] = sha256(b"old!").hexdigest()
        with self.assertRaisesRegex(ValueError, "no changes"):
            self.check()

    def test_changes_at_extremes_across_chunk_boundary(self):
        stock = b"0" * (1024 * 1024 + 4)
        self.stock.write_bytes(stock)
        self.output.write_bytes(b"x" + stock[1:-1] + b"y")
        self.spec["stock_sha256"] = sha256(stock).hexdigest()
        self.spec["regions"] = [
            {"name": "end", "offset": len(stock) - 1, "length": 1,
             "sha256": sha256(b"y").hexdigest()},
            {"name": "start", "offset": 0, "length": 1, "sha256": sha256(b"x").hexdigest()}]
        self.assertEqual(self.check()["changed_bytes"], 2)
        self.output.write_bytes(b"x" + stock[1:-2] + b"zy")
        with self.assertRaisesRegex(ValueError, f"byte {len(stock) - 2}"):
            self.check()


if __name__ == "__main__":
    unittest.main()
