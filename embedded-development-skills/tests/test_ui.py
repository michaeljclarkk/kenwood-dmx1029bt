"""Regression tests for the embedded-ui mockup and raw input model."""
import importlib.util
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest


SCRIPT = Path(__file__).resolve().parents[1] / "embedded-ui" / "scripts" / "panel.py"
SPEC = importlib.util.spec_from_file_location("embedded_panel", SCRIPT)
panel = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(panel)


class InputTests(unittest.TestCase):
    def setUp(self):
        self.doc = {"size": [640, 360], "raw_viewport": [30, 5, 1280, 1080],
                    "tiles": [{"id": "radio", "label": "Radio", "box": [0, 0, 100, 60]},
                              {"id": "data", "label": "Data", "box": [100, 0, 80, 60],
                               "hit": [230, 5, 160, 210], "requires_device": True}]}
        self.model = panel.layout(self.doc)

    def test_edges(self):
        self.assertEqual(self.model["tiles"][0]["hit"], [30, 5, 200, 180])
        events = [["attach", "X"]]
        for x, y in [(29, 5), (229, 184), (229, 185), (390, 5), (230, 215), (230, 214)]:
            events.extend([["down", x, y], ["up", x, y]])
        panel.replay(self.model, events + [["expect", ["radio", "data"]]])

    def test_fractional_scaling(self):
        tiny = panel.layout({"size": [3, 1], "raw_viewport": [-1, 0, 5, 1],
                             "tiles": [{"id": str(i), "label": "A", "box": [i, 0, 1, 1]}
                                       for i in range(3)]})
        self.assertEqual([t["hit"] for t in tiny["tiles"]],
                         [[-1, 0, 2, 1], [1, 0, 2, 1], [3, 0, 1, 1]])

    def test_gesture_and_reentry(self):
        down, up = ["down", 260, 40], ["up", 260, 40]
        panel.replay(self.model, [
            down, up, ["attach", "A"], down, ["attach", "A"], up,
            down, ["detach"], ["attach", "B"], up, down, ["cancel"], up,
            down, ["move", 200, 40], ["move", 260, 40], up, ["expect", []],
            down, up, down, up, ["expect", ["data"]], ["return"],
            down, up, ["expect", ["data", "data"]]])

    def test_reject_ambiguous_or_invalid(self):
        for change in ({"hit": [229, 5, 10, 10]}, {"hit": [0, 0, 1, 1]},
                       {"box": [100, 1, 900, 10]}, {"requires_device": "yes"},
                       {"id": "radio"}, {"rotation": 90}):
            with self.subTest(change=change), self.assertRaises(ValueError):
                panel.layout({**self.doc, "tiles": [self.doc["tiles"][0],
                                                    {**self.doc["tiles"][1], **change}]})

    def test_bad_trace_fails(self):
        for events in ([], [["expect", []], ["down", 32, 12]], [["expect", ["radio"]]],
                       [["down", 12.5, 34], ["expect", []]]):
            with self.assertRaises(ValueError):
                panel.replay(self.model, events)

    def test_cli_and_offline_html(self):
        with tempfile.TemporaryDirectory() as base:
            d = Path(base)
            self.doc["tiles"][1]["label"] = "</script><script>bad()</script>"
            (d / "layout.json").write_text(json.dumps(self.doc), encoding="utf-8")
            (d / "events.json").write_text('[["expect",[]]]', encoding="utf-8")
            cmd = [sys.executable, str(SCRIPT), "layout.json", "--html", "out.html",
                   "--trace", "events.json"]
            run = subprocess.run(cmd, cwd=d, capture_output=True, check=True)
            self.assertEqual(json.loads(run.stdout)["checks"], 1)
            html = (d / "out.html").read_text(encoding="utf-8")
            self.assertEqual(html.count("</script>"), 1)
            self.assertIn("function touch(", html)
            self.assertNotIn("__PANEL__", html)
            self.assertNotEqual(subprocess.run(cmd, cwd=d, capture_output=True).returncode, 0)


if __name__ == "__main__":
    unittest.main()
