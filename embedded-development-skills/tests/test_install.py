import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class Installer(unittest.TestCase):
    def run_cli(self, output):
        return subprocess.run([sys.executable, "-B", ROOT/"install.py", "--dest", output],
                              capture_output=True, text=True)

    def test_installs_flat_and_repeats(self):
        with tempfile.TemporaryDirectory() as temp:
            dest = Path(temp)/"spaces in path"
            self.assertEqual(self.run_cli(dest).returncode, 0)
            self.assertEqual(len(list(dest.glob("*/SKILL.md"))), 8)
            self.assertTrue((dest/"allwinner-melis/scripts/inventory.py").is_file())
            self.assertTrue((dest/"virtualise-headunit/scripts/verify_session.py").is_file())
            self.assertEqual(len(list(dest.glob("*/agents/openai.yaml"))), 8)
            self.assertIn("$virtualise-headunit",
                          (dest/"virtualise-headunit/agents/openai.yaml").read_text("utf-8"))
            self.assertEqual(self.run_cli(dest).returncode, 0)

    def test_no_overwrite_or_partial_copy_on_conflict(self):
        with tempfile.TemporaryDirectory() as temp:
            dest = Path(temp)
            existing = dest/"allwinner-melis/SKILL.md"
            existing.parent.mkdir()
            existing.write_bytes(b"my own notes")
            self.assertNotEqual(self.run_cli(dest).returncode, 0)
            self.assertEqual(existing.read_bytes(), b"my own notes")
            self.assertEqual(list(dest.iterdir()), [existing.parent])


if __name__ == "__main__":
    unittest.main()
