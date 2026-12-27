"""Synthetic MINFS and IMAGEWTY section scans. No device files required."""
import hashlib
import importlib.util
import json
import lzma
from pathlib import Path
import struct
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch


SCRIPT = (Path(__file__).resolve().parents[1] / "specialisations" /
          "allwinner-melis" / "scripts" / "inventory.py")
SPEC = importlib.util.spec_from_file_location("melis_inventory", SCRIPT)
inventory = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(inventory)


def compressed(data):
    stream = lzma.compress(data, format=lzma.FORMAT_ALONE)
    return stream[:5] + stream[13:]


def filesystem(*sections):
    records = bytearray()
    body = bytearray()
    for codec, payload, size in sections:
        records.extend(struct.pack("<8I", len(body), len(payload), size, size,
                                   0x120000, 1, 2, codec))
        body.extend(payload)
    step = 28 + len(records)
    header = inventory.MAGIC + struct.pack("<6I", 32, step, 1, step, len(body), 512+len(body))
    entry = struct.pack("<3I4H", 512, len(body), sum(s for _, _, s in sections),
                        step, 6, 8, len(records))
    return (header + entry + b"demo.mod" + records).ljust(512, b"\0") + body


def image(fs):
    header = bytearray(2048)
    header[:8] = b"IMAGEWTY"
    struct.pack_into("<Q", header, 24, len(fs)+2048)
    struct.pack_into("<3I", header, 56, 1024, 1, 1024)
    header[1060:1064] = b"demo"
    struct.pack_into("<3Q", header, 1024+292, len(fs), len(fs), 2048)
    return bytes(header) + fs


def scan(blob, *labels):
    report = inventory.survey(blob)
    inventory.decode_sections(report, blob, labels)
    return report


class MelisTest(unittest.TestCase):
    def test_cli_locations_and_hash(self):
        plain = b"hidden:Home"
        blob = image(filesystem((0, b"", 0), (1, b"raw", 3),
                                (2, compressed(plain), len(plain))))
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "synthetic.img"
            path.write_bytes(blob)
            out = subprocess.check_output([sys.executable, "-B", str(SCRIPT), str(path),
                                           "--decode-sections", "--find", "Home",
                                           "--find", "home"])
            self.assertEqual(path.read_bytes(), blob)
            self.assertEqual(list(Path(folder).iterdir()), [path])
        self.assertNotIn(b"hidden", out)
        report = json.loads(out)
        file = report["items"][0]["filesystem"]["files"][0]
        section = file["sections"][2]
        self.assertEqual(file["image_offset"] + section["stored_offset"], 2563)
        self.assertEqual(section["decoded_length"], len(plain))
        self.assertEqual(section["decoded_sha256"], hashlib.sha256(plain).hexdigest())
        summary = report["section_scan"]
        self.assertEqual((summary["decoded_sections"], summary["empty_sections"]), (2, 1))
        exact, missing = summary["searches"]
        self.assertEqual(exact["matches"], [dict(item_index=0, path="demo.mod",
                                                section_index=2, decoded_offset=7)])
        self.assertEqual(missing["match_count"], 0)

    def test_standalone_bounded_hits(self):
        blob = filesystem((0, b"ab"*80, 160))
        self.assertNotIn("section_scan", inventory.survey(blob))
        result = scan(blob, "ab")["section_scan"]["searches"][0]
        self.assertEqual(result["match_count"], 80)
        self.assertEqual(len(result["matches"]), 64)
        self.assertIsNone(result["matches"][0]["item_index"])
        self.assertTrue(result["truncated"])

    def test_known_size_without_end_marker(self):
        # Six zero range-coder bytes encode a single NUL without an end marker.
        payload = struct.pack("<BI", 0x5d, 32768) + bytes(6)
        report = scan(filesystem((2, payload, 1)))
        section = report["filesystem"]["files"][0]["sections"][0]
        self.assertEqual(section["decoded_sha256"], hashlib.sha256(b"\0").hexdigest())
        oversized_dictionary = struct.pack("<BI", 0x5d, 1 << 28) + bytes(6)
        with self.assertRaises(ValueError):
            scan(filesystem((2, oversized_dictionary, 1)))

    def test_reject_invalid_sections(self):
        stream = compressed(b"Home")
        for entry in [(2, stream[:-3], 4), (2, stream, 3), (2, stream, 5),
                      (2, stream+b"extra", 4), (2, stream, inventory.SECTION_LIMIT+1),
                      (1, b"x", 2), (9, b"x", 1)]:
            with self.subTest(entry=entry), self.assertRaises(ValueError):
                scan(filesystem(entry))

    def test_limits(self):
        blob = filesystem((0, b"abc", 3), (1, b"def", 3))
        for labels in [("",), ("a"*129,), ("a",)*9]:
            with self.assertRaises(ValueError):
                scan(blob, *labels)
        with patch.object(inventory, "SCAN_LIMIT", 5), self.assertRaises(ValueError):
            scan(blob)


if __name__ == "__main__":
    unittest.main()
